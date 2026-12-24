<script setup lang="ts">
import {
  computed,
  defineAsyncComponent,
  onMounted,
  onBeforeUnmount,
  ref,
  shallowRef,
  watch
} from "vue";
import { useI18n } from "vue-i18n";
import Back from "~icons/ri/arrow-left-line";
import Right from "~icons/ri/arrow-right-s-line";
import Left from "~icons/ri/arrow-left-s-line";
import Close from "~icons/ri/close-line";
import Download from "~icons/ri/download-2-line";
import ImagePreview from "./ImagePreview.vue";
import FileIcon from "~icons/ri/file-3-line";
import {
  canPreviewSize,
  formats,
  otherFormats,
  previewType,
  readableSize,
  type ViewerItem
} from "./model";
const PdfPreview = defineAsyncComponent(() => import("./PdfPreview.vue"));
const OfficePreview = defineAsyncComponent(
  () => import("@/components/JimOfficePreview/index.vue")
);
const props = defineProps<{
  items: ViewerItem[];
  index: number;
  load: (item: ViewerItem, signal: AbortSignal) => Promise<Blob>;
  downloading?: boolean;
  page?: boolean;
}>();
const emit = defineEmits<{
  "update:index": [index: number];
  close: [];
  download: [item: ViewerItem];
}>();
const { t } = useI18n();
const current = computed(() => props.items[props.index]);
const kind = computed(() =>
  canPreviewSize(current.value?.bytes)
    ? previewType(current.value.mime, true)
    : undefined
);
const dialog = ref<HTMLDialogElement>(),
  stage = ref<HTMLElement>();
const file = shallowRef<Blob>(),
  url = ref(""),
  loading = ref(false),
  failed = ref(false);
const zoom = ref(100);
const format = computed(() => {
  const m = current.value.mime;
  return Object.hasOwn(formats, m)
    ? formats[m]
    : Object.hasOwn(otherFormats, m)
      ? otherFormats[m]
      : m;
});
watch(
  current,
  async (item, _, cleanup) => {
    file.value = undefined;
    url.value = "";
    loading.value = false;
    failed.value = false;
    zoom.value = 100;

    stage.value?.scrollTo(0, 0);
    if (!item || !kind.value || kind.value === "image") return;
    const controller = new AbortController();
    let href = "";
    cleanup(() => {
      controller.abort();
      if (href) URL.revokeObjectURL(href);
    });
    loading.value = true;
    try {
      const blob = await props.load(item, controller.signal);
      if (controller.signal.aborted) return;
      if (!canPreviewSize(blob.size)) throw Error();
      if (kind.value === "office") file.value = blob;
      else
        url.value = href = URL.createObjectURL(
          blob.slice(0, blob.size, item.mime)
        );
    } catch {
      if (!controller.signal.aborted) failed.value = true;
    } finally {
      if (!controller.signal.aborted) loading.value = false;
    }
  },
  { immediate: true }
);
function move(delta: number) {
  const next = props.index + delta;
  if (next >= 0 && next < props.items.length) emit("update:index", next);
}
function key(event: KeyboardEvent) {
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    emit("close");
    return;
  }
  if (
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.defaultPrevented ||
    (event.target as HTMLElement).closest(
      "video,input,textarea,select,[role=tab],.el-pagination"
    )
  )
    return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  }
}
onMounted(() => {
  if (props.page) {
    dialog.value?.focus();
    window.addEventListener("keydown", key);
  } else dialog.value?.showModal();
});
onBeforeUnmount(() => {
  window.removeEventListener("keydown", key);
  dialog.value?.close?.();
});
</script>
<template>
  <ImagePreview
    v-if="kind === 'image'"
    :items="items"
    :index="index"
    :load="load"
    @switch="emit('update:index', $event)"
    @close="emit('close')"
  />
  <Teleport v-else to="body" :disabled="page">
    <component
      :is="page ? 'main' : 'dialog'"
      ref="dialog"
      tabindex="-1"
      class="jim-viewer"
      :aria-label="t('fileCenter.preview')"
      @cancel.prevent="$emit('close')"
      @keydown="!page && key($event)"
    >
      <template v-if="current">
        <header>
          <button
            :aria-label="t('fileCenter.exitViewer')"
            @click="$emit('close')"
          >
            <Back /><span>{{ t("fileCenter.exitViewer") }}</span>
          </button>
          <strong :title="current.name">{{ current.name }}</strong>
          <div
            v-if="(kind === 'pdf' || kind === 'office') && !failed"
            class="controls"
          >
            <button
              :disabled="zoom <= 50"
              :aria-label="t('fileCenter.zoomOut')"
              @click="zoom -= 25"
            >
              −
            </button>
            <button :aria-label="t('fileCenter.resetZoom')" @click="zoom = 100">
              {{ zoom }}%
            </button>
            <button
              :disabled="zoom >= 250"
              :aria-label="t('fileCenter.zoomIn')"
              @click="zoom += 25"
            >
              +
            </button>
          </div>
          <button
            class="download"
            :disabled="downloading"
            :aria-label="t('fileCenter.download')"
            @click="emit('download', current)"
          >
            <Download /><span>{{ t("fileCenter.download") }}</span>
          </button>
          <button
            :aria-label="t('fileCenter.closeViewer')"
            @click="$emit('close')"
          >
            <Close />
          </button>
        </header>
        <div
          ref="stage"
          v-loading="loading"
          class="stage"
          :class="{ dark: kind === 'audio' || kind === 'video' }"
        >
          <div v-if="failed || !kind" class="notice" role="status">
            <FileIcon /><b>{{ current.name }}</b>
            <span
              >{{ format }}
              {{ current.bytes > 0 ? readableSize(current.bytes) : "" }}</span
            >
            <p>
              {{
                t(
                  failed
                    ? "fileCenter.failed"
                    : current.bytes > 10 * 1024 * 1024
                      ? "fileCenter.largePreview"
                      : "fileCenter.unsupported"
                )
              }}
            </p>
          </div>
          <video
            v-else-if="kind === 'video' && url"
            :src="url"
            controls
            playsinline
            preload="metadata"
            @error="failed = true"
          />
          <audio
            v-else-if="kind === 'audio' && url"
            :src="url"
            controls
            preload="metadata"
            @error="failed = true"
          />
          <div
            v-else-if="file || url"
            :key="current.id"
            class="paper"
            :style="{ zoom: zoom / 100 }"
          >
            <OfficePreview
              v-if="file"
              :file="file"
              :name="current.name"
              @navigate="move"
              @error="failed = true"
              @close="emit('close')"
            />
            <PdfPreview
              v-else-if="kind === 'pdf'"
              :url="url"
              :name="current.name"
            />
          </div>
        </div>
        <footer
          :class="{
            sides: (kind === 'audio' || kind === 'video') && items.length > 1
          }"
        >
          <button
            :disabled="index === 0"
            :aria-label="t('fileCenter.prevFile')"
            @click="move(-1)"
          >
            <Left />
          </button>
          <span aria-live="polite">{{
            t("fileCenter.position", { index: index + 1, total: items.length })
          }}</span>
          <button
            :disabled="index === items.length - 1"
            :aria-label="t('fileCenter.nextFile')"
            @click="move(1)"
          >
            <Right />
          </button>
        </footer>
      </template>
    </component>
  </Teleport>
</template>

<style scoped>
main.jim-viewer,
.jim-viewer[open] {
  position: fixed;
  inset: 0;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  grid-template-columns: minmax(0, 1fr);
  width: 100%;
  max-width: none;
  height: 100dvh;
  max-height: none;
  padding: 0;
  margin: 0;
  overscroll-behavior: contain;
  font-size: 14px;
  color: var(--el-text-color-primary);
  outline: none;
  background: var(--el-bg-color);
  border: 0;
}

header,
footer,
.controls,
button {
  display: flex;
  gap: 6px;
  align-items: center;
}

header,
footer {
  padding: 10px 18px;
  border-bottom: 1px solid var(--el-border-color-light);
}

footer {
  gap: 18px;
  justify-content: center;
  padding: 5px;
  font-size: 13px;
  color: var(--el-text-color-regular);
  border-top: 1px solid var(--el-border-color-light);
}

button {
  justify-content: center;
  min-width: 34px;
  height: 34px;
  padding: 0 8px;
  font: inherit;
  color: inherit;
  white-space: nowrap;
  cursor: pointer;
  background: transparent;
  border: none;
  border-radius: 6px;
}

button:hover:enabled {
  color: var(--el-color-primary);
  background: var(--el-fill-color);
}

button:disabled {
  cursor: default;
  opacity: 0.35;
}

button svg {
  font-size: 19px;
}

strong {
  flex: 1;
  min-width: 0;
  margin-inline: 10px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.controls {
  gap: 0;
  background: var(--el-fill-color-light);
  border-radius: 6px;
}

.controls button:first-child,
.controls button:nth-child(3) {
  font-size: 18px;
}

.download {
  padding: 0 14px;
  color: white;
  background: var(--el-color-primary);
}

.stage {
  container-type: size;
  overflow: auto;
  overscroll-behavior: contain;
  background: var(--el-fill-color-light);
}

main.jim-viewer .stage {
  padding: 16px;
}

main.jim-viewer .office-viewer {
  border-radius: 8px;
  box-shadow: 0 0 0 1px var(--el-border-color-light);
}

.dark {
  color: white;
  background: #17191e;
}

.notice {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
  justify-content: center;
  min-height: 100%;
  padding: 24px;
  text-align: center;
  overflow-wrap: anywhere;
}

.notice svg {
  font-size: 64px;
  color: var(--el-color-primary);
}

audio {
  position: absolute;
  top: 50%;
  left: 50%;
  max-width: 90%;
  transform: translate(-50%, -50%);
}

video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.paper {
  width: 100cqw;
  height: 100cqh;
  margin: auto;
}

@media (width <= 720px) {
  main.jim-viewer .stage {
    padding: 8px;
  }

  header {
    flex-wrap: wrap;
    gap: 3px;
    padding: 6px;
  }

  header span {
    display: none;
  }

  .controls {
    order: 2;
    margin: auto;
  }

  header:has(.controls) strong {
    flex-basis: calc(100% - 160px);
  }

  .download {
    padding: 0 8px;
  }
}
</style>
