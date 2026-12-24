<script setup lang="ts">
import { ref, watch } from "vue";
import frameHtml from "./frame.html?raw";
import { richFormat } from "./office";

// 只接受服务端校验、鉴权后返回的 Office 文件，不加载第三方 URL。
const props = defineProps<{ file: Blob; name: string }>();
const emit = defineEmits<{
  error: [];
  close: [];
  navigate: [delta: number];
  ready: [];
}>();
const frame = ref<HTMLIFrameElement>();
const loading = ref(true);

watch([frame, () => props.file], async ([el, blob], _, cleanup) => {
  if (!el) return;
  loading.value = true;
  const channel = new MessageChannel();
  const timer = window.setTimeout(fail, 15000);
  let stopped = false;
  function stop() {
    stopped = true;
    clearTimeout(timer);
    channel.port1.close();
    channel.port2.close();
    el.onload = null;
    el.removeAttribute("srcdoc");
  }
  function fail() {
    if (stopped) return;
    stop();
    loading.value = false;
    emit("error");
  }
  cleanup(stop);
  channel.port1.onmessage = ({ data }) => {
    if (stopped) return;
    if (data === "prev" || data === "next")
      return emit("navigate", data === "prev" ? -1 : 1);
    if (data === "close") return emit("close");
    if (data !== "ready") return fail();
    clearTimeout(timer);
    loading.value = false;
    emit("ready");
  };
  try {
    const format = await richFormat(blob);
    if (!format) return fail();
    if (stopped) return;
    const [vue, viewer, style] = await Promise.all([
      import("vue/dist/vue.runtime.global.prod.js?raw"),
      import("vue-files-preview/umd/vue-files-preview.umd.js?raw"),
      import("vue-files-preview/umd/style.css?raw")
    ]);
    if (stopped) return;
    const file = new File([blob], "preview." + format);
    el.onload = () => {
      el.onload = null;
      el.contentWindow.postMessage(
        { file, scripts: [vue.default, viewer.default], css: style.default },
        "*",
        [channel.port2]
      );
    };
    const nonce = crypto.getRandomValues(new Uint32Array(4)).join("-");
    el.srcdoc = frameHtml.replaceAll("__nonce__", nonce);
  } catch {
    fail();
  }
});
</script>

<template>
  <div v-loading="loading" class="office-viewer">
    <iframe
      ref="frame"
      sandbox="allow-scripts"
      referrerpolicy="no-referrer"
      :title="name"
    />
  </div>
</template>

<style scoped>
.office-viewer {
  height: 100%;
  overflow: hidden;
}

iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}
</style>
