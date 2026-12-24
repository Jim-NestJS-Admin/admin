<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { ElImageViewer } from "element-plus";
import { canPreviewSize, previewType, type ViewerItem } from "./model";

const props = defineProps<{
  items: ViewerItem[];
  index: number;
  load: (item: ViewerItem, signal: AbortSignal) => Promise<Blob>;
}>();
const emit = defineEmits<{ switch: [index: number]; close: [] }>();
const { t } = useI18n();
const images = computed(() =>
  props.items
    .map((item, i) => ({ item, i }))
    .filter(
      ({ item }) =>
        canPreviewSize(item.bytes) && previewType(item.mime, true) === "image"
    )
);
const active = computed(() =>
  images.value.findIndex(entry => entry.i === props.index)
);
const src = ref("");
const error = ref(false);
// 原生查看器只收到当前图片的临时地址，其余位置使用透明像素。
const empty =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
const urls = computed(() =>
  images.value.map((_, i) =>
    i === active.value && src.value ? src.value : empty
  )
);
watch(
  () => props.items[props.index],
  async (item, _, cleanup) => {
    src.value = "";
    error.value = false;
    const controller = new AbortController();
    let href = "";
    cleanup(() => {
      controller.abort();
      if (href) URL.revokeObjectURL(href);
    });
    try {
      const blob = await props.load(item, controller.signal);
      if (controller.signal.aborted) return;
      if (!canPreviewSize(blob.size)) throw Error();
      src.value = href = URL.createObjectURL(
        blob.slice(0, blob.size, item.mime)
      );
    } catch {
      if (!controller.signal.aborted) error.value = true;
    }
  },
  { immediate: true }
);
</script>
<template>
  <ElImageViewer
    teleported
    :url-list="urls"
    :initial-index="active"
    :show-progress="urls.length > 1"
    @switch="emit('switch', images[$event].i)"
    @close="emit('close')"
  >
    <span v-if="error" role="alert" class="image-alert">{{
      t("fileCenter.failed")
    }}</span>
    <div
      v-else-if="!src"
      v-loading="true"
      class="image-alert"
      element-loading-background="transparent"
    />
  </ElImageViewer>
</template>
<style scoped>
.image-alert {
  position: absolute;
  top: 50%;
  left: 50%;
  min-width: 60px;
  min-height: 60px;
  color: white;
  pointer-events: none;
  transform: translate(-50%, -50%);
}
</style>
