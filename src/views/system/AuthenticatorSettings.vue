<script setup lang="ts">
import { onBeforeUnmount, ref, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import QrcodeVue from "qrcode.vue";
import { api } from "@/api/client";
import { useUserStoreHook } from "@/store/modules/user";
import { onSessionReset } from "@/platform/lifecycle";
const { t } = useI18n(),
  router = useRouter(),
  user = useUserStoreHook();
const available = ref(false),
  bound = ref(false),
  open = ref(false),
  busy = ref(false),
  failed = ref(false),
  loadError = ref(false);
const supportsRecovery = ref(false);
const replace = ref(false),
  issuing = ref(false),
  codes = ref<string[]>([]);
const password = ref(""),
  code = ref(""),
  uri = ref("");
let request = new AbortController();
function reset() {
  request.abort();
  issuing.value = false;
  codes.value = [];
  open.value = busy.value = failed.value = false;
  password.value = uri.value = code.value = "";
}
const stop = onSessionReset(reset);
onBeforeUnmount(() => {
  stop();
  reset();
});
async function load() {
  request = new AbortController();
  const { signal } = request;
  loadError.value = false;
  try {
    const { data } = await api.sessionAuthenticatorStatus({}, { signal });
    if (!signal.aborted) {
      available.value = data.available;
      bound.value = data.bound;
      replace.value = data.canReplace;
      supportsRecovery.value = data.supportsRecovery;
    }
  } catch {
    if (!signal.aborted) loadError.value = true;
  }
}
onMounted(load);
async function submit() {
  if (busy.value || !password.value) return;
  request = new AbortController();
  const { signal } = request;
  busy.value = true;
  failed.value = false;
  try {
    if (issuing.value) {
      const res = await api.sessionAuthenticatorRecoveryCodes(
        { body: { password: password.value, oneTimePassword: code.value } },
        { signal }
      );
      if (!signal.aborted) {
        password.value = code.value = "";
        codes.value = res.data.recoveryCodes;
      }
      return;
    }
    if ((!bound.value || replace.value) && !uri.value) {
      const res = await api.sessionAuthenticatorBegin(
        { body: { password: password.value } },
        { signal }
      );
      if (!signal.aborted) uri.value = res.data.uri;
      return;
    }
    const action =
      bound.value && !replace.value
        ? api.sessionAuthenticatorDisable
        : api.sessionAuthenticatorConfirm;
    await action(
      { body: { password: password.value, oneTimePassword: code.value } },
      { signal }
    );
    if (signal.aborted) return;
    reset();
    await user.logOut();
    await router.replace("/login");
  } catch {
    if (!signal.aborted) {
      failed.value = true;
      code.value = "";
    }
  } finally {
    if (!signal.aborted) busy.value = false;
  }
}
</script>
<template>
  <el-alert v-if="loadError" type="warning" :closable="false"
    ><el-button link @click="load">{{
      t("admin.serviceUnavailable")
    }}</el-button></el-alert
  >
  <div
    v-else-if="available || bound"
    class="flex flex-wrap items-center justify-between gap-3 py-4"
  >
    <div>
      <strong>{{ t("admin.authenticator") }}</strong>
      <p class="mt-1 text-sm text-[var(--el-text-color-secondary)]">
        {{
          t(
            !available
              ? "admin.serviceUnavailable"
              : replace
                ? "admin.replaceNotice"
                : bound
                  ? "admin.authOn"
                  : "admin.authOff"
          )
        }}
      </p>
    </div>
    <div class="flex gap-2 flex-wrap">
      <el-button
        v-if="bound && !replace && supportsRecovery"
        :disabled="!available"
        @click="
          issuing = true;
          open = true;
        "
        >{{ t("admin.issueCodes") }}</el-button
      >
      <el-button
        :type="replace ? 'primary' : 'default'"
        :disabled="!available"
        @click="open = true"
        >{{
          t(
            replace
              ? "admin.replaceDevice"
              : bound
                ? "admin.authRemove"
                : "admin.authBind"
          )
        }}</el-button
      >
    </div>
    <el-dialog
      v-model="open"
      width="min(420px, 94vw)"
      :title="
        t(
          issuing
            ? 'admin.issueCodes'
            : replace
              ? 'admin.replaceDevice'
              : 'admin.authenticator'
        )
      "
      destroy-on-close
      :close-on-click-modal="false"
      :show-close="!busy"
      :close-on-press-escape="!busy"
      @close="reset"
    >
      <div v-if="codes.length">
        <el-alert
          type="warning"
          :title="t('admin.storeOffline')"
          :closable="false"
        />
        <pre class="my-4 overflow-auto text-center leading-7 select-all">{{
          codes.join("\n")
        }}</pre>
        <el-button class="w-full" type="primary" @click="open = false">{{
          t("admin.storedOffline")
        }}</el-button>
      </div>
      <el-form v-else label-position="top" @submit.prevent="submit">
        <el-form-item :label="t('admin.authPassword')">
          <el-input
            v-model="password"
            type="password"
            autocomplete="current-password"
            :disabled="busy"
          />
        </el-form-item>
        <template v-if="uri">
          <p>{{ t("admin.authScan") }}</p>
          <div class="flex justify-center py-2">
            <QrcodeVue :value="uri" :size="208" :margin="4" />
          </div>
        </template>
        <el-form-item
          v-if="uri || (bound && !replace)"
          :label="t('admin.secondCode')"
        >
          <el-input
            v-model="code"
            inputmode="numeric"
            maxlength="6"
            autocomplete="one-time-code"
            :disabled="busy"
          />
        </el-form-item>
        <el-alert
          v-if="failed"
          type="error"
          :title="t('admin.authError')"
          :closable="false"
        />
        <p class="my-3 text-sm">
          {{ t(issuing ? "admin.issueNotice" : "admin.authLogout") }}
        </p>
        <div class="flex justify-end">
          <el-button :disabled="busy" @click="open = false">{{
            t("crud.cancel")
          }}</el-button>
          <el-button
            native-type="submit"
            type="primary"
            :loading="busy"
            :disabled="
              !password ||
              ((!!uri || (bound && !replace)) && !/^\d{6}$/.test(code))
            "
            >{{
              t(
                issuing
                  ? "admin.issueCodes"
                  : bound && !replace
                    ? "admin.authRemove"
                    : uri
                      ? "admin.authBind"
                      : "admin.authContinue"
              )
            }}</el-button
          >
        </div>
      </el-form>
    </el-dialog>
  </div>
</template>
