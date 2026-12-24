<script setup lang="ts">
import {
  computed,
  watch,
  ref,
  shallowRef,
  onBeforeUnmount,
  onMounted,
  onActivated,
  onDeactivated
} from "vue";

import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import UploadIcon from "~icons/ri/upload-2-line";

import { permission } from "@/platform/system/resources";

import { readableSize } from "./model";

import Chevron from "~icons/ri/arrow-down-s-line";
import { useUploadQueue } from "./upload-queue";
const emit = defineEmits<{ uploaded: [] }>();
const { t } = useI18n();
const queue = useUploadQueue();
const {
  task,
  pending,
  policy,
  checking,
  rejection,
  allowed,
  phase,
  progress,
  collapsed,
  completed,
  pause,
  transfer,
  cancel,
  enqueue
} = queue;
const host = shallowRef<HTMLElement>();
watch(completed, () => {
  if (anchor.value?.isConnected) emit("uploaded");
});
const picker = ref<HTMLInputElement>();
const hint = computed(() =>
  policy.value
    ? t("fileCenter.policyHint", {
        size: policy.value.maxMiB,
        formats: policy.value.extensions.join(", ").toUpperCase()
      })
    : t("fileCenter.checkPolicy")
);
const anchor = ref<HTMLElement>();
const dropArea = shallowRef<HTMLElement>();
let depth = 0;
function hideDrop() {
  depth = 0;
  dropArea.value = undefined;
}
function handleDrag(event: DragEvent) {
  const data = event.dataTransfer;
  if (!data?.types.includes("Files")) return;
  event.preventDefault();
  const area = anchor.value?.closest<HTMLElement>(
    ".crud-results.is-fullscreen, .file-workspace"
  );
  if (!area || !event.composedPath().includes(area)) {
    if (event.type === "dragleave") return;
    data.dropEffect = "none";
    hideDrop();
    return;
  }
  if (event.type === "dragleave") {
    if (--depth <= 0) hideDrop();
    return;
  }
  if (event.type === "dragenter") depth++;
  const ready =
    allowed() &&
    !checking.value &&
    !Array.from(
      document.querySelectorAll(".el-overlay, .el-image-viewer__wrapper")
    ).some(el => el.getClientRects().length);
  data.dropEffect = ready ? "copy" : "none";
  if (event.type !== "drop") {
    dropArea.value = ready ? area : undefined;
    return;
  }
  hideDrop();
  if (!ready) return;
  const files = Array.from(data.files);
  if (
    !files.length ||
    Array.from(data.items).some(item => item.webkitGetAsEntry?.()?.isDirectory)
  ) {
    ElMessage.warning(t("fileCenter.filesOnly"));
    return;
  }
  enqueue(files);
}
const events = ["dragenter", "dragover", "dragleave", "drop"] as const;
function listen() {
  if (!host.value) queue.preload();
  host.value =
    anchor.value?.closest<HTMLElement>(".crud-results, .file-workspace") ??
    undefined;
  for (const name of events) window.addEventListener(name, handleDrag, true);
  window.addEventListener("blur", hideDrop);
  window.addEventListener("dragend", hideDrop);
}
function detach() {
  host.value = undefined;
  hideDrop();
  for (const name of events) window.removeEventListener(name, handleDrag, true);
  window.removeEventListener("blur", hideDrop);
  window.removeEventListener("dragend", hideDrop);
}
onMounted(listen);
onActivated(listen);
onDeactivated(detach);
onBeforeUnmount(detach);
function choose(event: Event) {
  const input = event.target as HTMLInputElement;
  const files = Array.from(input.files ?? []);
  input.value = "";
  void enqueue(files);
}
</script>
<template>
  <span ref="anchor" hidden />
  <Teleport v-if="dropArea" :to="dropArea">
    <div class="file-drop" role="status">
      <el-icon :size="48"><UploadIcon /></el-icon>
      <strong>{{ t("fileCenter.dropHere") }}</strong>
      <span>{{ hint }}</span>
    </div>
  </Teleport>
  <input ref="picker" type="file" hidden multiple @change="choose" />
  <el-tooltip :content="hint"
    ><el-button
      v-perm="permission('fileAssetUpload')"
      type="primary"
      :loading="checking"
      :icon="UploadIcon"
      @click="picker?.click()"
      >{{ t("fileCenter.upload") }}</el-button
    ></el-tooltip
  >

  <Teleport v-if="task && host" :to="host">
    <section
      class="upload-panel"
      :class="{ 'is-compact': collapsed }"
      :aria-label="t('fileCenter.upload')"
      @click.stop
    >
      <button
        type="button"
        class="upload-toggle"
        :aria-expanded="!collapsed"
        :aria-label="
          t(
            collapsed
              ? 'fileCenter.expandProgress'
              : 'fileCenter.collapseProgress'
          )
        "
        @click="collapsed = !collapsed"
      >
        <el-icon><UploadIcon /></el-icon
        ><strong :title="task.name">{{ task.name }}</strong>
        <span>{{ progress }}%</span
        ><el-icon class="chevron"><Chevron /></el-icon>
      </button>
      <el-progress
        :show-text="false"
        :stroke-width="4"
        :percentage="progress"
        :status="
          phase === 'declined' || phase === 'retry' ? 'exception' : undefined
        "
      />
      <div v-show="!collapsed" class="upload-body">
        <p v-if="pending.length">
          {{ t("fileCenter.waiting", { count: pending.length }) }}
        </p>
        <p role="status">
          {{ readableSize(task.size) }} ·
          {{
            t(
              phase === "retry"
                ? "fileCenter.uploadRetry"
                : "fileCenter." + phase
            )
          }}
        </p>
        <el-alert
          v-if="rejection"
          type="error"
          :closable="false"
          :title="rejection"
        />
        <p v-if="phase === 'paused' || phase === 'retry'">
          {{ t("fileCenter.resumeHint") }}
        </p>
        <div v-if="phase !== 'saving'" class="upload-actions">
          <el-button @click="cancel()">{{
            t(
              pending.length
                ? "fileCenter.cancelAll"
                : queue.finishing
                  ? "fileCenter.closeTask"
                  : "fileCenter.cancel"
            )
          }}</el-button>
          <el-button
            v-if="pending.length && (phase === 'retry' || phase === 'declined')"
            @click="cancel(true)"
          >
            {{ t("fileCenter.skip") }}
          </el-button>
          <el-button v-if="phase === 'sending'" @click="pause">{{
            t("fileCenter.pause")
          }}</el-button>
          <el-button
            v-if="phase === 'paused' || phase === 'retry'"
            type="primary"
            @click="transfer"
            >{{
              t(
                phase === "paused" ? "fileCenter.resume" : "fileCenter.tryAgain"
              )
            }}</el-button
          >
        </div>
      </div>
    </section></Teleport
  >
</template>
<style scoped>
.upload-panel {
  position: absolute;
  right: 12px;
  bottom: 64px;
  z-index: 10;
  width: min(348px, calc(100% - 24px));
  max-height: calc(100% - 72px);
  overflow: auto;
  font-size: 13px;
  color: var(--el-text-color-regular);
  background: var(--el-bg-color-overlay);
  border: 1px solid var(--el-border-color-light);
  border-radius: 12px;
  box-shadow: var(--el-box-shadow-light);
}

.upload-toggle {
  display: flex;
  gap: 10px;
  align-items: center;
  width: 100%;
  padding: 14px 16px;
  font: inherit;
  color: var(--el-color-primary);
  cursor: pointer;
  background: transparent;
  border: 0;
}

.upload-toggle:hover {
  background: var(--el-fill-color-light);
}

.upload-toggle strong {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 14px;
  color: var(--el-text-color-primary);
  text-align: left;
  white-space: nowrap;
}

.upload-toggle .el-icon {
  font-size: 18px;
}

.is-compact {
  width: min(236px, calc(100% - 24px));
}

.is-compact .chevron {
  transform: rotate(180deg);
}

.upload-body {
  display: grid;
  gap: 8px;
  padding: 12px 16px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.upload-body p {
  margin: 0;
}

.upload-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-end;
}

.upload-actions .el-button {
  margin: 0;
}

.file-drop {
  position: absolute;
  inset: 0;
  z-index: 4000;
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: center;
  justify-content: center;
  padding: 24px;
  font-size: 14px;
  color: var(--el-color-primary);
  text-align: center;
  pointer-events: none;
  background: color-mix(
    in srgb,
    var(--el-color-primary-light-9) 90%,
    transparent
  );
  border: 2px dashed var(--el-color-primary);
  border-radius: 12px;
}

.file-drop strong {
  font-size: 22px;
}

.file-drop span {
  max-width: 440px;
  color: var(--el-text-color-regular);
}
</style>
