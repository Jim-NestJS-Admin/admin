<script setup lang="ts">
import { computed, defineAsyncComponent, ref, shallowRef, watch } from "vue";
import { useI18n } from "vue-i18n";
import DownloadIcon from "~icons/ri/download-2-line";
import ExpandIcon from "~icons/ri/fullscreen-line";
import FileIcon from "~icons/ri/file-line";
import { api } from "@/api/client";
import { hasPerms } from "@/utils/auth";
import { permission } from "@/platform/system/resources";
import type { CrudRecord } from "@/components/Crud/types";
import { defaultCell } from "@/components/Crud/model.mjs";
import { canPreviewSize, detailFields, previewType } from "./model";

type Item = { field: string; label: string };
const props = defineProps<{
  record: CrudRecord;
  items: Item[];
  display: (row: CrudRecord, item: Item) => string;
}>();
defineEmits<{ preview: [data?: Blob]; download: [data?: Blob] }>();
const { t } = useI18n();
const PdfPage = defineAsyncComponent(() => import("vue-pdf-embed"));
const read = permission("fileAssetDownload");
const fields = computed(() =>
  detailFields(props.items, item => props.display(props.record, item))
);
const mime = computed(() => defaultCell(props.record, "mime"));
const bytes = computed(() => defaultCell(props.record, "bytes"));
const kind = computed(() =>
  hasPerms(read) &&
  ["visible", "readonly"].includes(mime.value.state) &&
  canPreviewSize(bytes.value.display)
    ? previewType(mime.value.display, true)
    : undefined
);
const thumbnail = computed(
  () => kind.value === "image" || kind.value === "pdf"
);
const url = ref("");
const blob = shallowRef<Blob>();
const loading = ref(false);
const error = ref("");
function failed(key = "fileCenter.failed") {
  loading.value = false;
  error.value = key;
}
watch(
  kind,
  async (type, _, cleanup) => {
    if (!type || type === "office") return;
    const controller = new AbortController();
    cleanup(() => {
      controller.abort();
      if (url.value) URL.revokeObjectURL(url.value);
      url.value = "";
      blob.value = undefined;
      loading.value = false;
      error.value = "";
    });
    loading.value = true;
    try {
      const data = await api.fileAssetDownload(
        { body: { id: String(props.record.id) } },
        { signal: controller.signal }
      );
      if (controller.signal.aborted) return;
      blob.value = data;
      url.value = URL.createObjectURL(
        data.slice(0, data.size, String(mime.value.display))
      );
    } catch {
      if (!controller.signal.aborted) failed();
    }
  },
  { immediate: true }
);
</script>
<template>
  <section class="file-detail" :class="{ 'with-preview': thumbnail }">
    <div v-if="thumbnail" v-loading="loading" class="preview">
      <span v-if="error" role="status">{{ t(error) }}</span>
      <button
        v-else-if="url && blob"
        type="button"
        :aria-label="t('fileCenter.enlarge')"
        :disabled="loading"
        @click="$emit('preview', blob)"
      >
        <img
          v-if="kind === 'image'"
          :src="url"
          alt=""
          @load="loading = false"
          @error="failed()"
        />
        <PdfPage
          v-else
          :source="url"
          :page="1"
          :width="360"
          :text-layer="false"
          :annotation-layer="false"
          @rendered="loading = false"
          @loading-failed="failed()"
          @rendering-failed="failed()"
          @password-requested="failed('fileCenter.password')"
        />
        <span class="expand"><ExpandIcon /></span>
      </button>
    </div>
    <div class="info">
      <div class="identity">
        <el-icon v-if="!thumbnail" :size="32"><FileIcon /></el-icon>
        <div>
          <h3 v-if="fields.name">{{ fields.name }}</h3>
          <div v-if="fields.format || fields.size" class="format">
            <el-tag v-if="fields.format" size="small" disable-transitions>{{
              fields.format
            }}</el-tag>
            <span>{{ fields.size }}</span>
          </div>
        </div>
      </div>
      <p v-if="!kind && hasPerms(read)" role="status">
        {{
          t(
            Number(bytes.display) > 10 * 1024 * 1024
              ? "fileCenter.largePreview"
              : "fileCenter.unsupported"
          )
        }}
      </p>
      <dl v-if="fields.primary.length">
        <div v-for="item in fields.primary" :key="item.field">
          <dt>{{ item.label }}</dt>
          <dd>{{ item.value }}</dd>
        </div>
      </dl>
      <details v-if="fields.more.length">
        <summary>{{ t("fileCenter.more") }}</summary>
        <dl>
          <div v-for="item in fields.more" :key="item.field">
            <dt>{{ item.label }}</dt>
            <dd>{{ item.value }}</dd>
          </div>
        </dl>
      </details>
      <div v-if="hasPerms(read)" class="actions">
        <el-button
          v-if="kind === 'office' || kind === 'video' || kind === 'audio'"
          :icon="ExpandIcon"
          @click="$emit('preview')"
        >
          {{ t("fileCenter.preview") }}
        </el-button>
        <el-button
          v-if="blob && !error"
          :disabled="loading"
          :icon="ExpandIcon"
          @click="$emit('preview', blob)"
          >{{ t("fileCenter.enlarge") }}</el-button
        >
        <el-button
          v-perm="read"
          type="primary"
          :disabled="loading && !blob"
          :icon="DownloadIcon"
          @click="$emit('download', blob)"
          >{{ t("fileCenter.download") }}</el-button
        >
      </div>
    </div>
  </section>
</template>
<style scoped lang="scss">
.file-detail {
  padding: 4px 6px 6px;
  overflow-wrap: anywhere;
}

.with-preview {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 24px;
}

.preview {
  position: relative;
  display: grid;
  place-items: center;
  min-width: 0;
  height: clamp(250px, 40vh, 360px);
  overflow: hidden;
  color: var(--el-text-color-secondary);
  background: var(--el-fill-color-light);
  border-radius: 8px;

  > span {
    padding: 20px;
    text-align: center;
  }

  button {
    position: absolute;
    inset: 0;
    display: grid;
    grid-template: minmax(0, 1fr) / minmax(0, 1fr);
    place-items: center;
    width: 100%;
    height: 100%;
    padding: 12px;
    container-type: size;
    cursor: zoom-in;
    background: transparent;
    border: 0;

    &:focus-visible {
      outline: 2px solid var(--el-color-primary);
      outline-offset: -2px;
    }
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  :deep(canvas) {
    width: auto !important;
    max-width: 100cqw;
    height: auto !important;
    max-height: 100cqh;
    object-fit: contain;
    box-shadow: var(--el-box-shadow-light);
  }
}

.expand {
  position: absolute;
  right: 10px;
  bottom: 10px;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  color: var(--el-text-color-primary);
  background: var(--el-bg-color-overlay);
  border-radius: 6px;
  box-shadow: var(--el-box-shadow-lighter);
}

.info {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding-block: 6px;
}

.identity,
.format,
.actions {
  display: flex;
  gap: 10px;
  align-items: center;
}

h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--el-text-color-primary);
}

.format {
  margin-top: 8px;
  font-size: 13px;
  color: var(--el-text-color-regular);
}

dl {
  display: grid;
  gap: 10px;
  margin: 0;
  line-height: 1.5;

  div {
    display: flex;
    gap: 12px;
    justify-content: space-between;
  }
}

dt,
summary {
  color: var(--el-text-color-regular);
}

dt {
  flex-shrink: 0;
}

dd {
  margin: 0;
  color: var(--el-text-color-primary);
  text-align: end;
}

details {
  padding-top: 12px;
  border-top: 1px solid var(--el-border-color-lighter);

  dl {
    margin-top: 12px;
  }
}

summary {
  width: fit-content;
  cursor: pointer;

  &:hover {
    color: var(--el-color-primary);
  }
}

.actions {
  flex-wrap: wrap;
  justify-content: flex-end;
  margin-top: auto;

  .el-button {
    margin: 0;
  }
}

@media (width <= 700px) {
  .with-preview {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .preview {
    height: clamp(140px, 25vh, 220px);
  }
}
</style>
