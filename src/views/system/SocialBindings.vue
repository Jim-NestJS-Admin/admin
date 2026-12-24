<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage, ElMessageBox } from "element-plus";
import SocialScan from "@/views/login/SocialScan.vue";
import type { ScanResult } from "@/platform/social-scan";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import {
  followSocialAuthorization,
  takeSocialCallback,
  type SocialPlatform
} from "@/platform/social-login";
import { onSessionReset } from "@/platform/lifecycle";
import { useRequestScope } from "@/platform/useRequestScope";

const { t } = useI18n();
const { busy, error, run, reset } = useRequestScope();
const bindings = ref<components["schemas"]["SocialBindingView"][]>([]);
async function load() {
  await run(async signal => {
    const result = await api.socialBindingList({}, { signal });
    if (!signal.aborted) bindings.value = result.data.list;
  });
}
const scan = ref<{ platform: SocialPlatform; url: string }>();
function closeScan() {
  scan.value = undefined;
  if (busy.value) reset();
}
async function start(platform: SocialPlatform) {
  if (busy.value) return;
  reset();
  await run(async (signal, key) => {
    const body = {
      platform,
      embedded: platform === "wecom" && /wxwork/i.test(navigator.userAgent)
    };
    const result = await api.socialBindingStart(
      { body },
      { signal, headers: { "Idempotency-Key": key(body) } }
    );
    if (signal.aborted) return;
    if (body.embedded) followSocialAuthorization(platform, result.data.url);
    else scan.value = { platform, url: result.data.url };
  });
}
async function unlink(platform: SocialPlatform) {
  try {
    await ElMessageBox.confirm(
      t("social.unlinkConfirm", { platform: t(`social.${platform}`) }),
      t("social.unlink")
    );
  } catch {
    return;
  }
  await run(async (signal, key) => {
    const body = { platform };
    await api.socialBindingUnlink(
      { body },
      { signal, headers: { "Idempotency-Key": key(body) } }
    );
    if (!signal.aborted)
      bindings.value = bindings.value.map(item =>
        item.platform === platform ? { ...item, linked: false } : item
      );
  });
}
const stop = onSessionReset(() => {
  reset();
  scan.value = undefined;
  bindings.value = [];
});
onBeforeUnmount(() => {
  stop();
  reset();
});
onMounted(async () => {
  await load();
  const addressed = takeSocialCallback("bind");
  if (addressed === null) ElMessage.warning(t("social.failed"));
  if (addressed) await exchange(addressed);
});
async function exchange(addressed: ScanResult) {
  await run(async (signal, key) => {
    await api.socialBindingExchange(
      { body: addressed },
      { signal, headers: { "Idempotency-Key": key(addressed) } }
    );
    if (!signal.aborted) {
      bindings.value = bindings.value.map(item =>
        item.platform === addressed.platform ? { ...item, linked: true } : item
      );
      scan.value = undefined;
      ElMessage.success(t("social.linked"));
    }
  });
  if (error.value) scan.value = undefined;
}
</script>

<template>
  <el-card v-loading="busy" class="page-panel" shadow="never">
    <template #header>{{ t("social.bindings") }}</template>
    <el-alert v-if="error" :title="error" type="error" :closable="false" />
    <div
      v-for="binding in bindings"
      :key="binding.platform"
      class="binding-row"
    >
      <span class="flex-1">{{ t(`social.${binding.platform}`) }}</span>
      <el-tag v-if="binding.linked" type="success">{{
        t(
          binding.directoryManaged ? "social.directoryManaged" : "social.linked"
        )
      }}</el-tag>
      <span v-if="!binding.enabled" class="binding-disabled">{{
        t("social.disabled")
      }}</span>
      <el-button
        v-if="binding.linked && !binding.directoryManaged"
        link
        type="danger"
        :disabled="busy"
        @click="unlink(binding.platform)"
      >
        {{ t("social.unlink") }}
      </el-button>
      <el-button
        v-else-if="!binding.linked"
        link
        type="primary"
        :disabled="busy || !binding.enabled"
        @click="start(binding.platform)"
      >
        {{ t("social.link") }}
      </el-button>
    </div>
  </el-card>
  <el-dialog
    :model-value="!!scan"
    :title="t('social.scanBind')"
    width="min(398px,94vw)"
    append-to-body
    destroy-on-close
    :show-close="!busy"
    :close-on-click-modal="!busy"
    :close-on-press-escape="!busy"
    @close="closeScan"
  >
    <SocialScan
      v-if="scan"
      :key="scan.url"
      :platform="scan.platform"
      :url="scan.url"
      flow="bind"
      :busy="busy"
      @complete="exchange"
      @refresh="start(scan.platform)"
    />
  </el-dialog>
</template>

<style scoped>
.binding-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
  align-items: center;
  min-height: 48px;
  padding-block: 10px;
  font-size: 14px;
}

.binding-row + .binding-row {
  border-top: 1px solid var(--el-border-color-lighter);
}

.binding-disabled {
  font-size: 13px;
  color: var(--el-text-color-regular);
}
</style>
