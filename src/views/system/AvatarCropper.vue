<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import Cropper from "cropperjs";
import "cropperjs/dist/cropper.css";

const props = defineProps<{ source: string; disabled: boolean }>();
const emit = defineEmits<{ ready: []; invalid: [] }>();
const { t } = useI18n();
const image = ref<HTMLImageElement>();
const preview = ref<HTMLElement>();
const ready = ref(false);
let cropper: Cropper | undefined;

onMounted(() => {
  if (!image.value || !preview.value) return;
  cropper = new Cropper(image.value, {
    aspectRatio: 1,
    viewMode: 1,
    dragMode: "move",
    autoCropArea: 0.8,
    checkCrossOrigin: false,
    toggleDragModeOnDblclick: false,
    preview: preview.value,
    ready() {
      ready.value = true;
      if (props.disabled) cropper?.disable();
      emit("ready");
    }
  });
});

watch(
  () => props.disabled,
  disabled => {
    if (disabled) cropper?.disable();
    else cropper?.enable();
  }
);
onBeforeUnmount(() => cropper?.destroy());

function moveWithKeyboard(event: KeyboardEvent) {
  if (!ready.value || props.disabled) return;
  const deltas: Record<string, [number, number]> = {
    ArrowLeft: [-8, 0],
    ArrowRight: [8, 0],
    ArrowUp: [0, -8],
    ArrowDown: [0, 8]
  };
  const delta = deltas[event.key];
  if (!delta) return;
  event.preventDefault();
  cropper?.move(...delta);
}

async function toFile() {
  const canvas = ready.value
    ? cropper?.getCroppedCanvas({
        width: 384,
        height: 384,
        imageSmoothingQuality: "high"
      })
    : undefined;
  if (!canvas) return null;
  const blob = await new Promise<Blob | null>(resolve =>
    canvas.toBlob(resolve, "image/webp", 0.85)
  );
  if (!blob || blob.size > 256 * 1024) return null;
  const extension = blob.type === "image/webp" ? "webp" : "png";
  return new File([blob], `avatar.${extension}`, { type: blob.type });
}

defineExpose({ toFile });
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-[minmax(0,1fr)_7rem]">
    <div
      class="avatar-crop-stage overflow-hidden rounded-md bg-[var(--el-fill-color-light)]"
      role="group"
      tabindex="0"
      :aria-label="t('profile.avatarCropArea')"
      aria-describedby="avatar-crop-help"
      @keydown="moveWithKeyboard"
    >
      <img
        ref="image"
        :src="source"
        alt=""
        class="block max-w-full"
        @error="emit('invalid')"
      />
    </div>
    <div class="flex flex-col items-center gap-2">
      <div
        ref="preview"
        class="size-24 overflow-hidden rounded-full bg-[var(--el-fill-color-light)]"
        role="img"
        :aria-label="t('profile.avatarPreview')"
      />
      <span class="text-sm">{{ t("profile.avatarPreview") }}</span>
    </div>
  </div>
  <p
    id="avatar-crop-help"
    class="mt-3 text-sm text-[var(--el-text-color-regular)]"
  >
    {{ t("profile.avatarCropHelp") }}
  </p>
  <div class="mt-3 flex flex-wrap gap-2">
    <el-button
      class="!m-0"
      :disabled="!ready || disabled"
      @click="cropper?.zoom(0.15)"
    >
      {{ t("profile.zoomIn") }}
    </el-button>
    <el-button
      class="!m-0"
      :disabled="!ready || disabled"
      @click="cropper?.zoom(-0.15)"
    >
      {{ t("profile.zoomOut") }}
    </el-button>
    <el-button
      class="!m-0"
      :disabled="!ready || disabled"
      @click="cropper?.reset()"
    >
      {{ t("profile.resetCrop") }}
    </el-button>
  </div>
</template>

<style scoped>
.avatar-crop-stage {
  min-width: 0;
  height: clamp(180px, 42vh, 360px);
}

.avatar-crop-stage:focus-visible {
  outline: 2px solid var(--el-color-primary);
  outline-offset: 2px;
}
</style>
