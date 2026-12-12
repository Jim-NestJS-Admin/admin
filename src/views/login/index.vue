<script setup lang="ts">
import { computed, ref, watch, onBeforeUnmount, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useTranslationLang } from "@/layout/hooks/useTranslationLang";
import { useDataThemeChange } from "@/layout/hooks/useDataThemeChange";
import { gatewayReady, getAdminGateway } from "@/platform/gateway";
import {
  readLoginAccount,
  rememberLoginAccount,
  secureLoginOrigin
} from "@/platform/login-preferences";
import type { LoginDays, TenantHint } from "@/platform/contracts";
import { readTenantCode, writeTenantCode } from "@/platform/tenant-code";
import { useUserStoreHook } from "@/store/modules/user";
import Verification from "./verification.vue";
import { RequestFailure } from "@/utils/http";
import { failureView } from "@/platform/failure-view.mjs";
import bg from "@/assets/login/bg.png";
import Avatar from "@/assets/login/avatar.svg?component";
import Illustration from "@/assets/login/illustration.svg?component";
import User from "~icons/ri/user-3-fill";
import Lock from "~icons/ri/lock-fill";
import Building from "~icons/ri/building-line";
import Sun from "~icons/ri/sun-line";
import Moon from "~icons/ri/moon-line";
import Check from "~icons/ep/check";
import Globalization from "@/assets/svg/globalization.svg?component";
import { getConfig } from "@/config";
import { message } from "@/utils/message";
import { api } from "@/api/client";
import {
  followSocialAuthorization,
  takeSocialCallback,
  type SocialPlatform
} from "@/platform/social-login";
const TITLE = getConfig("Title");
const secure = secureLoginOrigin(window.location);
const duration = ref<0 | LoginDays>(0);
const { t, locale, translationCh, translationEn } = useTranslationLang();
const { dataTheme, overallStyle, dataThemeChange } = useDataThemeChange();
const router = useRouter();
const account = ref("");
const remember = ref(false);
const password = ref("");
const proof = ref("");
const captchaId = ref("");
const revision = ref(0);
const busy = ref(false);
const retry = ref(0);
const timer = setInterval(() => {
  if (retry.value > 0) retry.value--;
}, 1000);
onBeforeUnmount(() => clearInterval(timer));
/** 租户：域名绑定了租户就不用填；否则填租户编码（不填为默认租户），验证码绑定租户，改了要重新出题 */
const hint = ref<TenantHint | null>(null);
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
const returnKey = "jna-social-login-return";
const embedded = /wxwork/i.test(navigator.userAgent);
watch(
  tenantCode,
  (_code, _old, cleanup) => {
    options.value = undefined;
    if (!gatewayReady()) return;
    const request = new AbortController();
    const delay = setTimeout(async () => {
      try {
        const response = await api.socialLoginOptions(
          {},
          { signal: request.signal }
        );
        if (!request.signal.aborted) options.value = response.data;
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
onMounted(async () => {
  dataThemeChange(overallStyle.value);
  if (!gatewayReady()) return;
  try {
    hint.value = await getAdminGateway().tenantHint();
  } catch {
    hint.value = { mode: "code" };
  }
  if (hint.value.mode === "domain") {
    tenantCode.value = "";
    writeTenantCode("");
  }
  if (!account.value && !password.value) restoreAccount();
  const social = takeSocialCallback("login");
  if (social !== undefined) {
    const next = safeReturnPath(sessionStorage.getItem(returnKey));
    sessionStorage.removeItem(returnKey);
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
  } else if (embedded) {
    try {
      options.value = (await api.socialLoginOptions({})).data;
      if (options.value.platforms.includes("wecom")) await socialLogin("wecom");
      else if (options.value.legacyWecom) await wecomLogin();
    } catch {
      // 无法获取该租户的外部登录方式时，继续允许账号密码登录。
    }
  }
});
async function socialLogin(platform: SocialPlatform) {
  if (busy.value) return;
  busy.value = true;
  try {
    const result = await api.socialLoginStart({
      body: { platform, embedded: platform === "wecom" && embedded }
    });
    const next = safeReturnPath(router.currentRoute.value.query.next);
    if (next) sessionStorage.setItem(returnKey, next);
    else sessionStorage.removeItem(returnKey);
    followSocialAuthorization(platform, result.data.url);
  } catch (reason) {
    message(reason instanceof Error ? reason.message : t("social.failed"), {
      type: "error"
    });
  } finally {
    busy.value = false;
  }
}
async function wecomLogin() {
  if (busy.value) return;
  busy.value = true;
  try {
    const start = getAdminGateway().wecomStart;
    if (!start) throw new Error(t("admin.serviceUnavailable"));
    const next = safeReturnPath(router.currentRoute.value.query.next);
    const result = await start(!/wxwork/i.test(navigator.userAgent), next);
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
  duration.value = 0;
  restoreAccount();
});
watch([account, locale, tenantCode], () => {
  proof.value = "";
  captchaId.value = "";
  revision.value++;
});
async function signIn() {
  if (busy.value || retry.value > 0) return;
  if (!gatewayReady()) {
    message(t("admin.serviceUnavailable"), { type: "error" });
    return;
  }
  if (
    !account.value.trim() ||
    !password.value ||
    !proof.value ||
    !captchaId.value
  ) {
    message(t("admin.verificationRequired"), { type: "warning" });
    return;
  }
  busy.value = true;
  let keepPassword = false;
  try {
    await useUserStoreHook().loginByUsername({
      rememberDays: duration.value || undefined,
      account: account.value.trim(),
      password: password.value,
      captchaId: captchaId.value,
      captchaCode: proof.value
    });
    rememberLoginAccount(
      loginTenant.value,
      remember.value ? account.value : ""
    );
    await router.replace(
      safeReturnPath(router.currentRoute.value.query.next) ?? "/welcome"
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
    // 只是验证码错了：保留密码，只重新输入验证码
    const data: { errors?: unknown } | null =
      reason instanceof RequestFailure ? reason.failure.data : null;
    const errors = Array.isArray(data?.errors)
      ? (data.errors as { field?: unknown }[])
      : [];
    keepPassword =
      errors.length > 0 && errors.every(item => item?.field === "captchaCode");
  } finally {
    busy.value = false;
    if (!keepPassword) password.value = "";
    proof.value = "";
    captchaId.value = "";
    revision.value++;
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
        :active-icon="Moon"
        :inactive-icon="Sun"
        :aria-label="t('admin.darkMode')"
        @change="dataThemeChange(overallStyle)"
      />
      <el-dropdown trigger="click">
        <button type="button" class="login-language" aria-label="Language">
          <Globalization />
        </button>
        <template #dropdown>
          <el-dropdown-menu class="translation">
            <el-dropdown-item @click="translationCh">
              <Check v-if="locale === 'zh'" />简体中文
            </el-dropdown-item>
            <el-dropdown-item @click="translationEn">
              <Check v-if="locale === 'en'" />English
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
          <Avatar class="avatar" aria-hidden="true" />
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
          <p v-if="hint?.mode === 'domain'" class="login-tenant">
            {{ hint.tenant.name }}
          </p>
          <form
            v-if="secure"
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
            <Verification
              :key="revision"
              :account="account.trim()"
              :language="locale"
              @proof="proof = $event"
              @challenge="captchaId = $event"
            />
            <div class="login-options">
              <el-checkbox
                v-model="remember"
                :disabled="busy"
                @change="forgetIfUnchecked"
                >{{ t("admin.rememberAccount") }}</el-checkbox
              >
              <el-select
                v-if="hint?.rememberDays?.length"
                v-model="duration"
                :aria-label="t('admin.loginDuration')"
                :disabled="busy"
                class="login-duration"
              >
                <el-option :value="0" :label="t('admin.sessionOnly')" />
                <el-option
                  v-for="days in hint.rememberDays"
                  :key="days"
                  :value="days"
                  :label="t('admin.keepSignedIn', { days }, days)"
                />
              </el-select>
            </div>
            <span v-if="retry > 0" class="login-retry" role="status">{{
              t("admin.retryAfter", { seconds: retry })
            }}</span>
            <el-button
              class="login-submit"
              native-type="submit"
              type="primary"
              :loading="busy"
              :disabled="
                !gatewayReady() ||
                !proof ||
                !captchaId ||
                !account.trim() ||
                !password ||
                retry > 0
              "
              >{{ t("admin.signIn") }}</el-button
            >
          </form>
          <template v-if="options?.platforms.length || options?.legacyWecom">
            <el-divider>{{ t("social.signIn") }}</el-divider>
            <div class="login-platforms">
              <el-button
                v-for="platform in options.platforms"
                :key="platform"
                link
                :disabled="busy"
                @click="socialLogin(platform)"
                >{{ t(`social.${platform}`) }}</el-button
              >
              <el-button
                v-if="options.legacyWecom"
                link
                :disabled="busy"
                @click="wecomLogin"
              >
                {{ t("social.wecom") }}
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
@media screen and (height <= 600px) {
  .login-container {
    min-height: 600px;
  }
}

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

.login-language:hover {
  color: var(--el-color-primary);
}

.login-language svg {
  width: 20px;
  height: 20px;
}

.login-platforms {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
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

.login-form {
  max-width: 100%;

  .avatar {
    max-width: 100%;
  }

  h2 {
    font-size: clamp(20px, 7vw, 28px);
  }
}

.login-submit {
  width: 100%;
}

/* 账号回填与浏览器会话期限独立设置。 */
.login-options {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 6px;
  align-items: center;
  justify-content: space-between;
  margin-block: -10px -8px;

  .login-duration {
    width: 134px;
  }

  :deep(.el-checkbox) {
    margin-right: 0;
  }

  :deep(.el-select__wrapper) {
    padding-inline: 4px;
    background: transparent;
    box-shadow: none;
  }

  :deep(.el-select__wrapper.is-focused) {
    box-shadow: 0 0 0 1px var(--el-color-primary) inset;
  }

  :deep(.el-select__placeholder) {
    color: var(--el-text-color-regular);
    text-align: right;
  }
}

.login-retry {
  font-size: var(--el-font-size-small);
  color: var(--el-text-color-secondary);
}
</style>
