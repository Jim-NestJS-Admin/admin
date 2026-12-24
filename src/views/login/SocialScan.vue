<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import {
  createScan,
  type ScanFlow,
  type ScanResult
} from "@/platform/social-scan";
import {
  followSocialAuthorization,
  type SocialPlatform
} from "@/platform/social-login";
const props = defineProps<{
  platform: SocialPlatform;
  flow: ScanFlow;
  url: string;
  busy: boolean;
}>();
const emit = defineEmits<{
  complete: [result: ScanResult];
  refresh: [];
  cancel: [];
  redirect: [];
}>();
const { t, locale } = useI18n();
const frame = ref<HTMLIFrameElement>();
const src = ref("");
const notice = ref("");
const loading = ref(true);
let scan: ReturnType<typeof createScan> | undefined;
let exchanging = false;
let timer: ReturnType<typeof setTimeout>;
let wait: ReturnType<typeof setTimeout>;
function fail(key: string) {
  scan = undefined;
  notice.value = key;
  if (key !== "social.scanExpired") src.value = "";
  loading.value = false;
  clearTimeout(timer);
  clearTimeout(wait);
}
function loaded() {
  clearTimeout(wait);
  loading.value = false;
  if (props.platform === "wecom" && scan)
    frame.value?.contentWindow?.postMessage("ask_usePostMessage", scan.origin);
}
function receive(event: MessageEvent) {
  if (
    !scan ||
    !frame.value ||
    event.source !== frame.value.contentWindow ||
    props.busy ||
    notice.value
  )
    return;
  const result = scan.receive(event.origin, event.data);
  if (!result) return;
  if (typeof result === "string") {
    if (exchanging) return;
    exchanging = true;
    emit("redirect");
    followSocialAuthorization("feishu", result);
    wait = setTimeout(() => fail("social.failed"), 30000);
    return;
  }
  scan = undefined;
  clearTimeout(timer);
  clearTimeout(wait);
  src.value = "";
  loading.value = true;
  emit("complete", result);
}
onMounted(() => {
  try {
    scan = createScan(
      props.platform,
      props.url,
      props.flow,
      window.location.origin,
      locale.value.startsWith("zh")
    );
    window.addEventListener("message", receive);
    src.value = scan.src;
    timer = setTimeout(() => fail("social.scanExpired"), 295000);
    wait = setTimeout(() => fail("social.scanUnavailable"), 20000);
  } catch {
    fail("social.scanUnavailable");
  }
});
onBeforeUnmount(() => {
  window.removeEventListener("message", receive);
  clearTimeout(timer);
  clearTimeout(wait);
});
</script>
<template>
  <section class="social-scan">
    <div
      v-loading="loading && !notice"
      class="scan-frame"
      :class="{ wecom: platform === 'wecom' }"
    >
      <!-- 企微官方扫码页会设置 document.domain，sandbox 会中断其回调脚本。 -->
      <iframe
        v-if="src"
        ref="frame"
        :inert="!!notice"
        :src="src"
        :title="t('social.' + platform)"
        :sandbox="
          platform === 'wecom'
            ? undefined
            : 'allow-scripts allow-same-origin allow-forms'
        "
        referrerpolicy="no-referrer"
        :height="platform === 'wecom' ? 270 : 320"
        @load="loaded"
        @error="fail('social.scanUnavailable')"
      />
      <div v-if="notice" class="scan-mask" role="status">
        <strong>{{ t(notice) }}</strong>
        <el-button type="primary" :loading="busy" @click="emit('refresh')">{{
          t("social.refreshScan")
        }}</el-button>
      </div>
    </div>
    <el-button
      v-if="flow !== 'bind'"
      class="back"
      :disabled="busy"
      @click="emit('cancel')"
      >{{ t("social.backPassword") }}</el-button
    >
  </section>
</template>
<style scoped>
.social-scan {
  text-align: center;
}

.scan-frame {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 320px;
  color: var(--el-text-color-secondary);
}

.scan-frame.wecom {
  min-height: 270px;
}

.scan-mask {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: center;
  justify-content: center;
  margin: auto;
  color: var(--el-text-color-primary);
  background: color-mix(in srgb, var(--el-bg-color) 92%, transparent);
  border-radius: 14px;
  backdrop-filter: blur(5px);
}

.wecom iframe + .scan-mask {
  inset: 38px 0 auto;
  width: min(230px, 100%);
  height: 230px;
}

iframe {
  width: min(300px, 100%);
  border: 0;
}

.back {
  display: block;
  width: 100%;
  margin: 20px 0 0;
}
</style>
