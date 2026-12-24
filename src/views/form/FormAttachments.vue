<script setup lang="ts">
import {
  computed,
  defineAsyncComponent,
  inject,
  onBeforeUnmount,
  ref,
  shallowRef,
  shallowReactive
} from "vue";
import type { UploadRequestOptions } from "element-plus";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { hasPerms } from "@/utils/auth";
import { previewType, readableSize } from "../file/model";
import { formDesignMode, formUploads } from "./uploads";
const JimFileViewer = defineAsyncComponent(
  () => import("@/components/JimFileViewer/index.vue")
);
const props = withDefaults(
  defineProps<{
    modelValue?: string[] | null;
    max?: number;
    disabled?: boolean;
    readonly?: boolean;
    instanceId?: string;
    taskId?: string;
    entryId?: string;
    fieldKey?: string;
    title?: string;
  }>(),
  { max: 5 }
);
const emit = defineEmits<{ "update:modelValue": [ids: string[]] }>();
const { t } = useI18n();
const designing = inject(formDesignMode, false);
const pending = inject(formUploads, undefined);
const files = shallowReactive(new Map<string, File>());
const ids = computed(() =>
  Array.isArray(props.modelValue) ? props.modelValue : []
);
const busy = ref(false),
  error = ref(""),
  url = ref(""),
  preview = shallowRef<Blob>(),
  name = ref("");
const request = new AbortController();
const allowed = computed(() => hasPerms(permission("fileAssetFormUpload")));
async function upload({ file }: UploadRequestOptions) {
  if (
    designing ||
    busy.value ||
    props.disabled ||
    props.readonly ||
    ids.value.length >= props.max
  )
    return;
  error.value = "";
  if (
    !file.size ||
    file.size > 10 * 1024 * 1024 ||
    !["image/png", "image/jpeg", "image/webp", "application/pdf"].includes(
      file.type
    )
  ) {
    error.value = t("approvalFields.limit");
    return;
  }
  busy.value = true;
  if (pending) pending.value++;
  try {
    const result = await api.fileAssetFormUpload(
      { body: { file } },
      {
        signal: request.signal,
        headers: { "Idempotency-Key": crypto.randomUUID() }
      }
    );
    if (!request.signal.aborted) {
      const id = result.data.id;
      files.set(id, file);
      emit("update:modelValue", [...ids.value, id]);
    }
  } catch {
    error.value = t("approvalFields.failed");
  } finally {
    busy.value = false;
    if (pending) pending.value--;
  }
}
function close() {
  if (url.value) URL.revokeObjectURL(url.value);
  url.value = "";
  preview.value = undefined;
}
function save() {
  const anchor = document.createElement("a");
  anchor.href = url.value;
  anchor.download = name.value;
  anchor.click();
}
function label(i: number) {
  return (props.title || t("workflow.attachment")) + " " + (i + 1);
}
async function open(id: string, index: number, download = false) {
  if (busy.value) return;
  busy.value = true;
  error.value = "";
  try {
    const local = files.get(id);
    const blob =
      local ??
      (props.instanceId && props.fieldKey
        ? await api.workflowInstanceFormAttachment(
            {
              body: {
                id: props.instanceId,
                taskId: props.taskId,
                field: props.fieldKey,
                entryId: props.entryId,
                fileId: id
              }
            },
            { signal: request.signal }
          )
        : undefined);
    if (request.signal.aborted) return;
    if (!(blob instanceof Blob) || !previewType(blob.type)) throw Error();
    close();
    name.value =
      local?.name ??
      label(index) +
        "." +
        (blob.type === "image/jpeg" ? "jpg" : blob.type.split("/")[1]);
    preview.value = blob;
    url.value = URL.createObjectURL(blob);
    if (download) {
      save();
      close();
    }
  } catch {
    error.value = t("approvalFields.unavailable");
  } finally {
    busy.value = false;
  }
}
onBeforeUnmount(() => {
  request.abort();
  close();
});
</script>
<template>
  <div class="approval-files">
    <template v-if="!readonly">
      <el-upload
        v-if="allowed || designing"
        accept=".png,.jpg,.jpeg,.pdf,.webp"
        :http-request="upload"
        :show-file-list="false"
        :disabled="designing || disabled || busy || ids.length >= max"
      >
        <el-button
          plain
          type="primary"
          :loading="busy"
          :disabled="designing || disabled || busy || ids.length >= max"
          >{{ t("workflow.uploadAttachment") }} ({{ ids.length }} /
          {{ max }})</el-button
        >
        <template #tip
          ><div class="el-upload__tip">
            {{ t("approvalFields.limit") }}
          </div></template
        >
      </el-upload>
      <span v-else>{{ t("approvalFields.denied") }}</span>
    </template>
    <span v-else-if="!ids.length">—</span>
    <div v-for="(id, i) of ids" :key="id" class="file-line">
      <span
        >{{ files.get(id)?.name ?? label(i) }}
        <small v-if="files.has(id)">{{
          readableSize(files.get(id)!.size)
        }}</small></span
      >
      <template v-if="instanceId || files.has(id)">
        <button type="button" :disabled="busy" @click="open(id, i)">
          {{ t("approvalFields.preview") }}
        </button>
        <button type="button" :disabled="busy" @click="open(id, i, true)">
          {{ t("approvalFields.download") }}
        </button>
      </template>
      <button
        v-if="!readonly"
        type="button"
        :disabled="disabled || busy"
        @click="
          files.delete(id);
          emit(
            'update:modelValue',
            ids.filter(x => x !== id)
          );
        "
      >
        {{ t("approvalFields.remove") }}
      </button>
    </div>
    <div v-if="error" role="alert">{{ error }}</div>
    <JimFileViewer
      v-if="preview"
      :items="[
        { id: 'attachment', name, bytes: preview.size, mime: preview.type }
      ]"
      :index="0"
      :load="async () => preview"
      @download="save"
      @close="close"
    />
  </div>
</template>
<style scoped>
.approval-files {
  width: 100%;
  min-width: 0;
}

.file-line {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  padding: 4px 10px;
  margin-top: 6px;
  background: var(--el-fill-color-light);
  border-radius: 6px;
}

.file-line span {
  margin-right: auto;
  overflow-wrap: anywhere;
}

.file-line button {
  padding: 5px 3px;
  font: inherit;
  line-height: 1.4;
  color: var(--el-color-primary);
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: 3px;
}

.file-line button:hover {
  color: var(--el-color-primary-dark-2);
  background: var(--el-color-primary-light-9);
}

.file-line button:disabled {
  color: var(--el-text-color-disabled);
  cursor: wait;
}

[role="alert"] {
  color: var(--el-color-danger);
}
</style>
