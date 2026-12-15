<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage, type UploadRequestOptions } from "element-plus";
import Upload from "~icons/ri/upload-cloud-2-line";
import Close from "~icons/ri/close-line";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { hasPerms } from "@/utils/auth";
import { imagePreviewBlob, previewType } from "../file/model";
import { fetchLibrary, persistMedia, showFailure, type Cms } from "./content";

const props = defineProps<{
  siteId: string;
  media: Cms["CmsMediaItem"][];
  disabled: boolean;
}>();
const ids = defineModel<string[]>({ required: true });
const emit = defineEmits<{ uploading: [value: boolean] }>();
const { t } = useI18n();
const choices = ref(props.media);
const selected = computed(() =>
  ids.value.map(id => choices.value.find(m => m.id === id)).filter(m => !!m)
);
const busy = ref(false),
  searching = ref(false);
const previews = ref<Record<string, string>>({});
let sequence = 0,
  active = true;
function release(id: string) {
  if (previews.value[id]) URL.revokeObjectURL(previews.value[id]);
  delete previews.value[id];
}
onBeforeUnmount(() => {
  active = false;
  sequence++;
  Object.keys(previews.value).forEach(release);
});
watch(
  selected,
  items => {
    for (const id of Object.keys(previews.value))
      if (!ids.value.includes(id)) release(id);
    if (!hasPerms(permission("fileAssetDownload"))) return;
    // 只加载第一张图片，避免打开表单时批量拉取原文件。
    const first = items.find(m => previewType(m.mime) === "image");
    if (!first || previews.value[first.id] !== undefined) return;
    const id = first.id;
    previews.value[id] = "";
    void api
      .fileAssetDownload({ body: { id: first.fileId } })
      .then(blob => {
        if (!active || !ids.value.includes(id) || previews.value[id]) return;
        const image = imagePreviewBlob(blob, first.mime);
        if (image) previews.value[id] = URL.createObjectURL(image);
      })
      .catch(() => {
        /* 无下载权限或文件已失效时仍保留文件名 */
      });
  },
  { immediate: true }
);
async function search(keyword: string) {
  const seq = ++sequence;
  searching.value = true;
  try {
    const result = await fetchLibrary(props.siteId, 1, keyword);
    if (seq === sequence)
      choices.value = [
        ...new Map(
          [...selected.value, ...result.media].map(m => [m.id, m])
        ).values()
      ];
  } catch (e) {
    if (seq === sequence) showFailure(e, t);
  } finally {
    if (seq === sequence) searching.value = false;
  }
}
async function upload({ file }: UploadRequestOptions) {
  if (busy.value || props.disabled || ids.value.length >= 24) return;
  if (!previewType(file.type) || !file.size || file.size > 10 * 1024 * 1024) {
    ElMessage.warning(t("fileCenter.limit"));
    return;
  }
  busy.value = true;
  emit("uploading", true);
  try {
    const item = {
      siteId: props.siteId,
      name: file.name.slice(0, 160),
      fileId: "",
      folder: "",
      alt: {}
    };
    const result = await persistMedia(item, file, () => active);
    if (!result || !active) return;
    const id = result.data.id;
    previews.value[id] =
      previewType(file.type) === "image" ? URL.createObjectURL(file) : "";
    choices.value = [
      { ...item, id, mime: file.type, bytes: file.size, version: 1 },
      ...choices.value
    ];
    ids.value = [...ids.value, id];
  } catch (e) {
    if (active) showFailure(e, t);
  } finally {
    busy.value = false;
    emit("uploading", false);
  }
}
</script>
<template>
  <div class="media">
    <div class="picker">
      <el-select
        v-model="ids"
        multiple
        filterable
        remote
        :remote-method="search"
        :multiple-limit="24"
        :loading="searching"
        :disabled="disabled || busy"
        :placeholder="t('studio.mediaSearch')"
        :aria-label="t('studio.assets')"
      >
        <el-option
          v-for="m in choices"
          :key="m.id"
          :value="m.id"
          :label="[m.folder, m.name].filter(Boolean).join(' / ')"
        />
      </el-select>
      <el-upload
        v-if="!disabled && hasPerms(permission('fileAssetUpload'))"
        v-perm="permission('cmsContentMedia')"
        :disabled="busy || ids.length >= 24"
        :show-file-list="false"
        accept="image/png,image/jpeg,image/webp,application/pdf"
        :http-request="upload"
      >
        <el-button
          :loading="busy"
          :disabled="ids.length >= 24"
          :icon="Upload"
          >{{ t("studio.upload") }}</el-button
        >
      </el-upload>
    </div>
    <div
      v-for="m in selected.filter(item => previews[item.id])"
      :key="m.id"
      class="image"
    >
      <el-image
        :src="previews[m.id]"
        :alt="m.name"
        fit="contain"
        :preview-src-list="[previews[m.id]]"
        preview-teleported
      />
      <el-button
        v-if="!disabled"
        circle
        size="small"
        :disabled="busy"
        :aria-label="t('studio.deleteItem') + ' ' + m.name"
        :icon="Close"
        @click="ids = ids.filter(id => id !== m.id)"
      />
    </div>
  </div>
</template>
<style scoped>
.media {
  width: 100%;
}

.picker {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.el-select {
  flex: 1;
  min-width: min(100%, 180px);
}

.image {
  position: relative;
  display: inline-flex;
  margin: 8px 8px 0 0;
  vertical-align: top;
}

.el-image {
  width: 152px;
  height: 88px;
  background: var(--el-fill-color-light);
  border-radius: 8px;
}

.image .el-button {
  position: absolute;
  top: 4px;
  right: 4px;
}
</style>
