<script setup lang="ts">
import { defineAsyncComponent, onBeforeUnmount, ref } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage, type UploadRequestOptions } from "element-plus";
import UploadIcon from "~icons/ri/upload-2-line";
import ViewIcon from "~icons/ri/eye-line";
import DownloadIcon from "~icons/ri/download-2-line";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { onSessionReset } from "@/platform/lifecycle";
import { generatedCrud } from "@/platform/generated-crud";
import CrudPage from "@/components/Crud/CrudPage.vue";
import { defaultCell } from "@/components/Crud/model.mjs";
import type { CrudCell, CrudRecord, CrudPort } from "@/components/Crud/types";
import { formats, previewType, readableSize } from "./model";
import FileDetail from "./FileDetail.vue";
defineOptions({ name: "FileAssets" });
const PdfPreview = defineAsyncComponent(() => import("./PdfPreview.vue"));
const { t } = useI18n();
const page = ref<InstanceType<typeof CrudPage>>();
const generated = generatedCrud("fileAsset");
const port: CrudPort = {
  ...generated.port,
  async describe(signal) {
    const schema = await generated.port.describe(signal);
    schema.label = t("fileCenter.title");
    for (const item of [...schema.columns, ...schema.query])
      if (["name", "mime", "bytes"].includes(item.field))
        item.label = t("fileCenter." + item.field);
    return schema;
  }
};
function cell(row: CrudRecord, field: string): CrudCell {
  const value = defaultCell(row, field) as CrudCell;
  if (!["visible", "readonly"].includes(value.state)) return value;
  if (field === "bytes" && typeof value.display === "number")
    return { ...value, display: readableSize(value.display) };
  if (field === "mime" && typeof value.display === "string")
    return { ...value, display: formats[value.display] ?? value.display };
  return value;
}
const uploading = ref(false),
  pending = ref(""),
  url = ref(""),
  kind = ref<"image" | "pdf">(),
  filename = ref("");
let uploadRequest: AbortController | undefined,
  downloadRequest: AbortController | undefined;
function close() {
  downloadRequest?.abort();
  pending.value = "";
  if (url.value) URL.revokeObjectURL(url.value);
  url.value = "";
  kind.value = undefined;
}
function clear() {
  close();
  uploadRequest?.abort();
  uploading.value = false;
}
const stop = onSessionReset(clear);
onBeforeUnmount(() => {
  stop();
  clear();
});
async function upload({ file }: UploadRequestOptions) {
  if (uploading.value) return;
  if (!previewType(file.type) || !file.size || file.size > 10 * 1024 * 1024) {
    ElMessage.warning(t("fileCenter.limit"));
    return;
  }
  uploading.value = true;
  const controller = (uploadRequest = new AbortController());
  try {
    await api.fileAssetUpload(
      { body: { file } },
      {
        signal: controller.signal,
        headers: { "Idempotency-Key": crypto.randomUUID() }
      }
    );
    if (controller.signal.aborted) return;
    ElMessage.success(t("fileCenter.uploaded"));
    await page.value?.refresh();
  } catch {
    if (!controller.signal.aborted) ElMessage.error(t("crud.requestFailed"));
  } finally {
    if (!controller.signal.aborted) uploading.value = false;
  }
}
function download(target: string, name: string) {
  const link = document.createElement("a");
  link.href = target;
  link.download = name;
  link.click();
}
async function open(row: CrudRecord, preview: boolean, cached?: Blob) {
  close();
  const controller = (downloadRequest = new AbortController());
  const id = String(row.id);
  pending.value = id;
  try {
    const data =
      cached ??
      (await api.fileAssetDownload(
        { body: { id } },
        { signal: controller.signal }
      ));
    if (controller.signal.aborted) return;
    const name = String(cell(row, "name").display ?? "file");
    if (!preview) {
      const href = URL.createObjectURL(data);
      download(href, name);
      setTimeout(() => URL.revokeObjectURL(href), 1000);
      return;
    }
    const mime = defaultCell(row, "mime").display;
    const type = previewType(mime);
    if (!type || typeof mime !== "string") return;
    filename.value = name;
    kind.value = type;
    url.value = URL.createObjectURL(data.slice(0, data.size, mime));
  } catch {
    if (!controller.signal.aborted) ElMessage.error(t("crud.requestFailed"));
  } finally {
    if (!controller.signal.aborted) pending.value = "";
  }
}
</script>
<template>
  <CrudPage
    ref="page"
    :port="port"
    :permissions="generated.permissions"
    page-key="file:asset"
    :detail-title="t('fileCenter.detail')"
    detail-width="min(800px, 96vw)"
    hide-detail-footer
    :cell="cell"
    :row-actions-width="236"
  >
    <template #toolbar>
      <el-upload
        v-perm="permission('fileAssetUpload')"
        :show-file-list="false"
        :disabled="uploading"
        :http-request="upload"
        accept="image/png,image/jpeg,image/webp,application/pdf"
      >
        <el-tooltip :content="t('fileCenter.limit')"
          ><el-button type="primary" :loading="uploading" :icon="UploadIcon">{{
            t("fileCenter.upload")
          }}</el-button></el-tooltip
        >
      </el-upload>
    </template>
    <template #detail-content="{ record, items, display }">
      <FileDetail
        :key="String(record.id)"
        :record="record"
        :items="items"
        :display="display"
        @preview="open(record, true, $event)"
        @download="open(record, false, $event)"
      />
    </template>
    <template #row-actions-extra="{ row }">
      <el-button
        v-if="previewType(defaultCell(row, 'mime').display)"
        v-perm="permission('fileAssetDownload')"
        link
        type="primary"
        :disabled="pending === row.id"
        :icon="ViewIcon"
        @click="open(row, true)"
        >{{ t("fileCenter.preview") }}</el-button
      >
      <el-button
        v-perm="permission('fileAssetDownload')"
        link
        type="primary"
        :disabled="pending === row.id"
        :icon="DownloadIcon"
        @click="open(row, false)"
        >{{ t("fileCenter.download") }}</el-button
      >
    </template>
  </CrudPage>
  <el-image-viewer
    v-if="url && kind === 'image'"
    :url-list="[url]"
    teleported
    @close="close"
  />
  <PdfPreview
    v-if="url && kind === 'pdf'"
    :url="url"
    :name="filename"
    @close="close"
    @download="download(url, filename)"
  />
</template>
