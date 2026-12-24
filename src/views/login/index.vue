<script setup lang="ts">
import { computed, ref, watch, onBeforeUnmount, onMounted } from "vue";
import { usePreferredDark } from "@vueuse/core";
import { useLayout } from "@/layout/hooks/useLayout";
import { useRouter } from "vue-router";
import { useTranslationLang } from "@/layout/hooks/useTranslationLang";
import { useDataThemeChange } from "@/layout/hooks/useDataThemeChange";
import { gatewayReady, getAdminGateway } from "@/platform/gateway";
import {
  readLoginAccount,
  rememberLoginAccount,
  offerBrowserPasswordSave,
  secureLoginOrigin
} from "@/platform/login-preferences";
import type { LoginDays, TenantHint } from "@/platform/contracts";
import { readTenantCode, writeTenantCode } from "@/platform/tenant-code";
import { useUserStoreHook } from "@/store/modules/user";
import SocialScan from "./SocialScan.vue";
import type { ScanResult } from "@/platform/social-scan";
import Verification from "./verification.vue";
import { RequestFailure } from "@/utils/http";
import { failureView } from "@/platform/failure-view.mjs";
import bg from "@/assets/login/bg.png";
import logoUrl from "@/assets/jim-logo.svg?url";
import Illustration from "@/assets/login/illustration.svg?component";
import User from "~icons/ri/user-3-fill";
import Lock from "~icons/ri/lock-fill";
import Building from "~icons/ri/building-line";
import DayIcon from "@/assets/svg/day.svg?component";
import DarkIcon from "@/assets/svg/dark.svg?component";
import Info from "~icons/ri/information-line";
import WeCom from "~icons/ant-design/wechat-work-filled";
import DingTalk from "~icons/ri/dingding-fill";
import Feishu from "~icons/icon-park-solid/lark-one";
import Check from "~icons/ep/check";
import Globalization from "@/assets/svg/globalization.svg?component";
import { getConfig } from "@/config";
import { message } from "@/utils/message";
import {
  followSocialAuthorization,
  takeSocialCallback,
  type SocialPlatform
} from "@/platform/social-login";
const TITLE = getConfig("Title");
const secure = secureLoginOrigin(window.location);
const keepSignedIn = ref(false);
const loginDay = ref<LoginDays>(7);
const platformIcons = { wecom: WeCom, dingtalk: DingTalk, feishu: Feishu };
useLayout().initStorage();
const {
  t,
  locale,
  translationCh,
  translationEn,
  getDropdownItemStyle,
  getDropdownItemClass
} = useTranslationLang();
const languages = [
  { code: "zh", label: "简体中文", select: translationCh },
  { code: "en", label: "English", select: translationEn }
] as const;
const { dataTheme, overallStyle, dataThemeChange } = useDataThemeChange();
// 沿用后台的跟随系统设置。手动切换后，明确保存新的整体风格。
const preferredDark = usePreferredDark();
watch(preferredDark, dark => {
  if (overallStyle.value !== "system") return;
  dataTheme.value = dark;
  dataThemeChange("system");
});
if (overallStyle.value === "system") dataTheme.value = preferredDark.value;
dataThemeChange(overallStyle.value);
const router = useRouter();
const account = ref("");
const remember = ref(false);
const password = ref("");
const proof = ref("");
const secondCode = ref("");
const showOptionalCode = ref(false);
function toggleOptionalCode() {
  showOptionalCode.value = !showOptionalCode.value;
  secondCode.value = "";
}
const captchaId = ref("");
const revision = ref(0);
const busy = ref(false);
const submitting = ref(false);
const retry = ref(0);
const timer = setInterval(() => {
  if (retry.value > 0) retry.value--;
}, 1000);
onBeforeUnmount(() => clearInterval(timer));
/** 租户：域名绑定了租户就不用填；否则填租户编码（不填为默认租户），验证码绑定租户，改了要重新出题 */
const hint = ref<TenantHint | null>(null);
const hintError = ref(false);
const lifetime = new AbortController();
onBeforeUnmount(() => lifetime.abort());
const socialAllowed = computed(() => !!hint.value && !hint.value.secondFactor);
const tenantCode = ref(readTenantCode());
const loginTenant = computed(() =>
  hint.value?.mode === "domain"
    ? hint.value.tenant.code
    : tenantCode.value.trim().toLowerCase() || "default"
);
function restoreAccount() {
  account.value = readLoginAccount(loginTenant.value);
  remember.value = !!account.value;
}
function forgetIfUnchecked(checked: unknown) {
  if (!checked) rememberLoginAccount(loginTenant.value, "");
}
const options = ref<{ platforms: SocialPlatform[]; legacyWecom: boolean }>();
const scanLabel = (platform: SocialPlatform) =>
  platform === "wecom" && loginTenant.value === "platform" && !embedded;
const returnKey = "jna-social-login-return";
const embedded = /wxwork/i.test(navigator.userAgent);
const scan = ref<{ platform: SocialPlatform; url: string; legacy: boolean }>();
watch(loginTenant, () => {
  scan.value = undefined;
});
function saveReturnPath() {
  const next = safeReturnPath(router.currentRoute.value.query.next);
  if (next) sessionStorage.setItem(returnKey, next);
  else sessionStorage.removeItem(returnKey);
}
async function completeScan(result: ScanResult) {
  if (!scan.value || busy.value || !socialAllowed.value) return;
  busy.value = true;
  try {
    if (scan.value.legacy)
      await useUserStoreHook().loginByWecom({
        state: result.state,
        code: result.code
      });
    else await useUserStoreHook().loginBySocial(result);
    await router.replace(
      safeReturnPath(router.currentRoute.value.query.next) ?? "/welcome"
    );
  } catch (reason) {
    message(reason instanceof Error ? reason.message : t("social.failed"), {
      type: "error"
    });
  } finally {
    scan.value = undefined;
    busy.value = false;
  }
}
let startEmbedded = false;
watch(
  [tenantCode, socialAllowed],
  (_code, _old, cleanup) => {
    options.value = undefined;
    if (!gatewayReady() || !socialAllowed.value) return;
    // 仅首次加载时自动进入企微，切换租户后由用户选择。
    const autoLogin = startEmbedded;
    startEmbedded = false;
    const request = new AbortController();
    const delay = setTimeout(async () => {
      try {
        const load = getAdminGateway().socialLoginOptions;
        if (!load) return;
        const response = await load(request.signal);
        if (request.signal.aborted) return;
        options.value = response;
        if (autoLogin) {
          if (response.platforms.includes("wecom")) void socialLogin("wecom");
          else if (response.legacyWecom) void wecomLogin();
        }
      } catch {
        if (!request.signal.aborted) options.value = undefined;
      }
    }, 280);
    cleanup(() => {
      clearTimeout(delay);
      request.abort();
    });
  },
  { immediate: true }
);
async function loadLoginSettings() {
  if (!gatewayReady()) return;
  hintError.value = false;
  try {
    const settings = await getAdminGateway().tenantHint(lifetime.signal);
    if (lifetime.signal.aborted) return;
    hint.value = settings;
  } catch {
    if (!lifetime.signal.aborted) hintError.value = true;
    return;
  }
  const days = hint.value.rememberDays;
  if (days?.length) loginDay.value = days.includes(7) ? 7 : days[0];
  if (hint.value.mode === "domain") {
    tenantCode.value = "";
    writeTenantCode("");
  }
  if (!account.value && !password.value) restoreAccount();
  const social = takeSocialCallback("login");
  if (social !== undefined) {
    const next = safeReturnPath(sessionStorage.getItem(returnKey));
    sessionStorage.removeItem(returnKey);
    if (!socialAllowed.value) {
      message(t("admin.factorLoginRequired"), { type: "warning" });
      return;
    }
    if (!social) {
      message(t("social.failed"), { type: "warning" });
      return;
    }
    busy.value = true;
    try {
      await useUserStoreHook().loginBySocial(social);
      await router.replace(next ?? "/welcome");
    } catch (reason) {
      message(reason instanceof Error ? reason.message : t("social.failed"), {
        type: "error"
      });
    } finally {
      busy.value = false;
    }
    return;
  }
  const url = new URL(window.location.href);
  const next = safeReturnPath(url.searchParams.get("next"));
  const code = url.searchParams.get("code"),
    state = url.searchParams.get("state");
  if (code && state) {
    url.searchParams.delete("code");
    url.searchParams.delete("state");
    url.searchParams.delete("wecom");
    url.searchParams.delete("next");
    history.replaceState(history.state, "", url);
    if (!socialAllowed.value) {
      message(t("admin.factorLoginRequired"), { type: "warning" });
      return;
    }
    busy.value = true;
    try {
      await useUserStoreHook().loginByWecom({ code, state });
      await router.replace(next ?? "/welcome");
    } catch (reason) {
      message(
        reason instanceof Error
          ? reason.message
          : t("admin.serviceUnavailable"),
        { type: "error" }
      );
    } finally {
      busy.value = false;
    }
  } else {
    startEmbedded = embedded && socialAllowed.value;
  }
}
onMounted(loadLoginSettings);
async function socialLogin(platform: SocialPlatform) {
  if (busy.value || !socialAllowed.value) return;
  busy.value = true;
  try {
    const start = getAdminGateway().socialLoginStart;
    if (!start) throw new Error(t("admin.serviceUnavailable"));
    const tenant = loginTenant.value;
    const result = await start({
      platform,
      embedded: platform === "wecom" && embedded
    });
    if (lifetime.signal.aborted || tenant !== loginTenant.value) return;
    if (platform !== "wecom" || !embedded) {
      scan.value = { platform, url: result.url, legacy: false };
      return;
    }
    saveReturnPath();
    followSocialAuthorization(platform, result.url);
  } catch (reason) {
    message(reason instanceof Error ? reason.message : t("social.failed"), {
      type: "error"
    });
  } finally {
    busy.value = false;
  }
}
async function wecomLogin() {
  if (busy.value || !socialAllowed.value) return;
  busy.value = true;
  try {
    const start = getAdminGateway().wecomStart;
    if (!start) throw new Error(t("admin.serviceUnavailable"));
    const next = safeReturnPath(router.currentRoute.value.query.next);
    const tenant = loginTenant.value;
    const result = await start(!embedded, next);
    if (lifetime.signal.aborted || tenant !== loginTenant.value) return;
    if (!embedded) {
      scan.value = { platform: "wecom", url: result.url, legacy: true };
      return;
    }
    const url = new URL(result.url);
    if (
      url.protocol !== "https:" ||
      !["open.work.weixin.qq.com", "open.weixin.qq.com"].includes(url.hostname)
    )
      throw new Error(t("admin.serviceUnavailable"));
    window.location.assign(url.toString());
  } catch (reason) {
    message(
      reason instanceof Error ? reason.message : t("admin.serviceUnavailable"),
      { type: "error" }
    );
  } finally {
    busy.value = false;
  }
}
function safeReturnPath(value: unknown): string | undefined {
  if (
    typeof value === "string" &&
    /^\/automation\/confirm\?operation=[1-9]\d{0,19}$/.test(value)
  )
    return value;
  if (
    typeof value === "string" &&
    /^\/authorization\/consent\?uid=[a-zA-Z0-9_-]{10,150}$/.test(value)
  )
    return value;
  return typeof value === "string" &&
    /^\/workflow\/workbench\?instanceId=[1-9]\d{0,19}(?:&taskId=[1-9]\d{0,19})?$/.test(
      value
    )
    ? value
    : undefined;
}
watch(tenantCode, value => writeTenantCode(value));
watch(loginTenant, () => {
  password.value = "";
  keepSignedIn.value = false;
  restoreAccount();
});
watch([account, locale, tenantCode], () => {
  secondCode.value = "";
  showOptionalCode.value = false;
  proof.value = "";
  captchaId.value = "";
  revision.value++;
});
async function signIn() {
  if (scan.value || !hint.value || busy.value || retry.value > 0) return;
  if (!gatewayReady()) {
    message(t("admin.serviceUnavailable"), { type: "error" });
    return;
  }
  if (!account.value.trim() || !password.value) {
    message(
      t(
        account.value.trim()
          ? "admin.requiredPassword"
          : "admin.requiredAccount"
      ),
      { type: "warning" }
    );
    return;
  }
  if (hint.value?.secondFactor && !secondCode.value.trim()) {
    message(t("admin.secondCode"), { type: "warning" });
    return;
  }
  if (!proof.value || !captchaId.value) {
    message(t("admin.verificationRequired"), { type: "warning" });
    return;
  }
  busy.value = true;
  submitting.value = true;
  try {
    await useUserStoreHook().loginByUsername({
      rememberDays: keepSignedIn.value ? loginDay.value : undefined,
      account: account.value.trim(),
      password: password.value,
      captchaId: captchaId.value,
      captchaCode: proof.value,
      ...(hint.value?.secondFactor || secondCode.value.trim()
        ? { oneTimePassword: secondCode.value.trim() }
        : {})
    });
    if (remember.value)
      void offerBrowserPasswordSave(account.value.trim(), password.value);
    rememberLoginAccount(
      loginTenant.value,
      remember.value ? account.value : ""
    );
    await router.replace(
      !hint.value?.secondFactor &&
        /^[a-f0-9]{32}$/i.test(secondCode.value.trim())
        ? { name: "MyAccountSecurity" }
        : (safeReturnPath(router.currentRoute.value.query.next) ?? "/welcome")
    );
  } catch (reason) {
    const view = failureView(
      reason instanceof RequestFailure ? reason.failure : null
    );
    // 和 Pure 一样用顶部消息提示，不在表单里堆红字
    const text = view.message.startsWith("admin.")
      ? t(view.message)
      : view.message;
    message([text, ...view.fields].join("；"), {
      type: "error",
      duration: 3000
    });
    retry.value = view.retrySeconds;
    // 验证码与动态码不能重用，账号和密码留在当前表单供用户修正。
    secondCode.value = "";
    proof.value = "";
    captchaId.value = "";
    revision.value++;
  } finally {
    submitting.value = false;
    busy.value = false;
  }
}
</script>
<template>
  <main class="pure-login">
    <img :src="bg" class="wave" alt="" aria-hidden="true" />
    <div class="login-controls">
      <el-switch
        v-model="dataTheme"
        inline-prompt
        :active-icon="DayIcon"
        :inactive-icon="DarkIcon"
        :aria-label="t('admin.darkMode')"
        @change="dataThemeChange(dataTheme ? 'dark' : 'light')"
      />
      <el-dropdown trigger="click" :disabled="submitting">
        <button
          type="button"
          class="login-language"
          :disabled="submitting"
          :aria-label="t('admin.switchLanguage')"
        >
          <Globalization />
        </button>
        <template #dropdown>
          <el-dropdown-menu class="translation">
            <el-dropdown-item
              v-for="language in languages"
              :key="language.code"
              :style="getDropdownItemStyle(locale, language.code)"
              :class="[
                'dark:text-white!',
                getDropdownItemClass(locale, language.code)
              ]"
              @click="language.select"
            >
              <IconifyIconOffline
                v-show="locale === language.code"
                class="login-language-check"
                :icon="Check"
              />
              {{ language.label }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
    <div class="login-container">
      <div class="img" aria-hidden="true">
        <Illustration class="login-illustration" />
      </div>
      <section class="login-box" aria-labelledby="login-title">
        <div class="login-form">
          <img class="login-logo" :src="logoUrl" alt="" />
          <h2 id="login-title">{{ TITLE }}</h2>
          <el-alert
            v-if="!secure"
            :title="t('admin.loginHttpsRequired')"
            type="warning"
            :closable="false"
            show-icon
          />
          <el-alert
            v-else-if="!gatewayReady()"
            :title="t('admin.serviceUnavailable')"
            type="info"
            :closable="false"
            show-icon
          />
          <el-alert
            v-else-if="hintError"
            :title="t('admin.loginSettingsFailed')"
            type="error"
            :closable="false"
            show-icon
          >
            <el-button link type="primary" @click="loadLoginSettings">{{
              t("admin.retry")
            }}</el-button>
          </el-alert>
          <p v-if="hint?.mode === 'domain'" class="login-tenant">
            {{ hint.tenant.name }}
          </p>
          <SocialScan
            v-if="scan"
            :key="scan.url"
            :platform="scan.platform"
            :url="scan.url"
            :flow="scan.legacy ? 'legacy' : 'login'"
            :busy="busy"
            @complete="completeScan"
            @redirect="saveReturnPath"
            @cancel="scan = undefined"
            @refresh="scan.legacy ? wecomLogin() : socialLogin(scan.platform)"
          />
          <form
            v-if="secure && !scan"
            method="post"
            autocomplete="on"
            @submit.prevent="signIn"
          >
            <el-input
              v-if="hint?.mode !== 'domain'"
              id="tenant-code"
              v-model="tenantCode"
              name="tenant"
              :aria-label="t('admin.tenantCode')"
              :placeholder="t('admin.tenantCode')"
              :prefix-icon="Building"
              autocomplete="off"
              :disabled="busy"
              maxlength="32"
              size="large"
              clearable
            />
            <el-input
              id="account"
              v-model="account"
              name="username"
              :aria-label="t('admin.account')"
              :placeholder="t('admin.account')"
              :prefix-icon="User"
              autocomplete="username"
              :disabled="busy"
              maxlength="64"
              size="large"
              clearable
            />
            <el-input
              id="password"
              v-model="password"
              name="password"
              :aria-label="t('admin.password')"
              :placeholder="t('admin.password')"
              :prefix-icon="Lock"
              type="password"
              autocomplete="current-password"
              show-password
              :disabled="busy"
              size="large"
            />
            <el-button
              v-if="!hint?.secondFactor && hint?.authenticatorAvailable"
              class="optional-code"
              type="primary"
              native-type="button"
              link
              :aria-expanded="showOptionalCode"
              :disabled="busy"
              @click="toggleOptionalCode"
            >
              {{ t(showOptionalCode ? "admin.hideCode" : "admin.useCode") }}
            </el-button>
            <el-input
              v-if="
                hint?.secondFactor ||
                (hint?.authenticatorAvailable && showOptionalCode)
              "
              id="second-factor"
              v-model="secondCode"
              autocomplete="one-time-code"
              :placeholder="
                t(
                  hint?.secondFactor ? 'admin.secondCode' : 'admin.optionalCode'
                )
              "
              :aria-label="
                t(
                  hint?.secondFactor ? 'admin.secondCode' : 'admin.optionalCode'
                )
              "
              :maxlength="hint?.secondFactor ? 16 : 32"
              type="password"
              show-password
              :prefix-icon="Lock"
              size="large"
              :disabled="busy"
            />
            <Verification
              :key="revision"
              :account="hint ? account.trim() : ''"
              :language="locale"
              :disabled="busy"
              @proof="proof = $event"
              @challenge="captchaId = $event"
            />
            <div class="login-options">
              <el-checkbox
                v-model="remember"
                :disabled="busy"
                @change="forgetIfUnchecked"
              >
                {{ t("admin.rememberAccount") }}
              </el-checkbox>
              <div v-if="hint?.rememberDays?.length" class="login-remember">
                <el-checkbox v-model="keepSignedIn" :disabled="busy">
                  <i18n-t
                    keypath="admin.keepSignedIn"
                    scope="global"
                    tag="span"
                    class="login-period"
                    :plural="loginDay"
                  >
                    <template #days>
                      <select
                        v-model.number="loginDay"
                        :aria-label="t('admin.loginDuration')"
                        :disabled="busy"
                        :style="{ width: loginDay < 10 ? '1ch' : '2ch' }"
                        @click.stop
                      >
                        <option
                          v-for="day in hint.rememberDays"
                          :key="day"
                          :value="day"
                        >
                          {{ day }}
                        </option>
                      </select>
                    </template>
                  </i18n-t>
                </el-checkbox>
                <el-popover
                  trigger="click"
                  placement="top-end"
                  :width="260"
                  :content="t('admin.rememberHelp')"
                >
                  <template #reference>
                    <button
                      class="login-info"
                      type="button"
                      :aria-label="t('admin.rememberSettings')"
                    >
                      <Info />
                    </button>
                  </template>
                </el-popover>
              </div>
            </div>
            <span v-if="retry > 0" class="login-retry" role="status">{{
              t("admin.retryAfter", { seconds: retry })
            }}</span>
            <el-button
              class="login-submit"
              native-type="submit"
              type="primary"
              :aria-busy="submitting"
              :loading="submitting || (gatewayReady() && !hint && !hintError)"
              :disabled="busy || !gatewayReady() || !hint || retry > 0"
              >{{
                t(submitting ? "admin.signingIn" : "admin.signIn")
              }}</el-button
            >
          </form>
          <template
            v-if="
              !scan &&
              socialAllowed &&
              (options?.platforms.length || options?.legacyWecom)
            "
          >
            <el-divider>{{ t("social.signIn") }}</el-divider>
            <div class="login-platforms">
              <el-button
                v-for="platform in options.platforms"
                :key="platform"
                link
                :disabled="busy"
                :title="t(`social.${platform}`)"
                :aria-label="
                  scanLabel(platform)
                    ? t('social.wecomScan')
                    : t(`social.${platform}`)
                "
                @click="socialLogin(platform)"
              >
                <component :is="platformIcons[platform]" />
                <span v-if="scanLabel(platform)" class="scan-label">{{
                  t("social.wecomScan")
                }}</span>
              </el-button>
              <el-button
                v-if="options.legacyWecom"
                link
                :disabled="busy"
                :title="t('social.wecom')"
                :aria-label="t('social.wecom')"
                @click="wecomLogin"
              >
                <WeCom />
              </el-button>
            </div>
          </template>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
@import url("@/style/login.css");
</style>

<style scoped lang="scss">
.login-tenant {
  margin: -8px 0 12px;
  font-size: 14px;
  color: var(--el-text-color-secondary);
  text-align: center;
}

.pure-login {
  position: relative;
  min-height: 100dvh;
  background: var(--el-bg-color);
  isolation: isolate;
}

.login-controls {
  position: absolute;
  top: 12px;
  right: 20px;
  z-index: 1;
  display: flex;
  gap: 6px;
  align-items: center;
}

.login-language {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 2px;
  color: var(--el-text-color-primary);
  cursor: pointer;
  background: transparent;
  border: none;
}

.translation {
  :deep(.el-dropdown-menu__item) {
    padding: 5px 40px;
  }

  .login-language-check {
    position: absolute;
    left: 20px;
  }
}

.login-language:hover {
  color: var(--el-color-primary);
}

.login-language svg {
  width: 20px;
  height: 20px;
}

.scan-label {
  margin-left: 8px;
  font-size: 14px;
}

.login-platforms {
  display: flex;
  align-items: center;
  justify-content: space-evenly;

  .el-button {
    margin: 0;
    font-size: 20px;
    color: var(--el-text-color-regular);

    svg {
      width: 1em;
      height: 1em;
    }

    &:hover {
      color: var(--el-color-primary);
    }
  }
}

.login-form :deep(.el-divider__text) {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.login-illustration {
  width: min(100%, 500px);
  height: auto;
}

form {
  display: grid;
  gap: 22px;
}

.optional-code {
  justify-self: end;
  margin-block: -10px;
  font-size: 13px;
}

.login-form {
  max-width: 100%;

  h2 {
    font-size: clamp(20px, 7vw, 28px);
  }
}

@media (height <= 600px) {
  .login-container {
    padding-bottom: 24px;
  }

  .login-logo {
    width: 64px;
    height: 64px;
  }
}

.login-submit,
.login-form :deep(.social-scan .back) {
  width: 100%;
  height: 44px;
  font-size: 16px;
  border-radius: 6px;
}

.login-options,
.login-remember {
  display: flex;
  align-items: center;
}

.login-options {
  flex-wrap: wrap;
  gap: 6px;
  justify-content: space-between;
  min-height: 20px;
  margin-bottom: -6px;

  :deep(.el-checkbox) {
    height: 20px;
    margin-right: 0;
  }
}

@media (width <= 370px) {
  .login-options :deep(.el-checkbox__label) {
    padding-left: 5px;
    font-size: var(--el-font-size-small);
  }
}

.login-period select {
  padding: 0;
  font: inherit;
  font-variant-numeric: tabular-nums;
  color: inherit;
  appearance: none;
  cursor: pointer;
  background: none;
  border: none;

  &:focus-visible {
    outline: 1px solid var(--el-color-primary);
  }

  option {
    color: var(--el-text-color-primary);
    background: var(--el-bg-color-overlay);
  }
}

.login-info {
  display: inline-flex;
  padding: 3px 4px;
  font-size: 14px;
  color: var(--el-text-color-regular);
  cursor: pointer;
  background: none;
  border: none;
}

.is-checked + .login-info,
.login-info:hover {
  color: var(--el-color-primary);
}

.login-retry {
  font-size: var(--el-font-size-small);
  color: var(--el-text-color-secondary);
}
</style>
