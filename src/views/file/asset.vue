<script setup lang="ts">
import type { CrudRowActions } from "@/components/Crud/types";
import {
  defineAsyncComponent,
  onBeforeUnmount,
  onDeactivated,
  ref,
  shallowRef
} from "vue";
import { hasPerms } from "@/utils/auth";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import FileUpload from "./FileUpload.vue";

import { permission } from "@/platform/system/resources";
import { onSessionReset } from "@/platform/lifecycle";
import { generatedCrud } from "@/platform/generated-crud";
import CrudPage from "@/components/Crud/CrudPage.vue";
import { defaultCell } from "@/components/Crud/model.mjs";
import type { CrudCell, CrudRecord, CrudPort } from "@/components/Crud/types";
import { formats, otherFormats, readableSize } from "./model";
import {
  scope,
  category,
  describe,
  locationFor,
  load,
  useDownload
} from "./viewer";
import FileDetail from "./FileDetail.vue";
import type { ViewerItem } from "@/components/JimFileViewer/model";
defineOptions({ name: "FileAssets" });
const JimFileViewer = defineAsyncComponent(
  () => import("@/components/JimFileViewer/index.vue")
);
const items = shallowRef<ViewerItem[]>([]);
const index = ref(0);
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
    return {
      ...value,
      display:
        formats[value.display] ?? otherFormats[value.display] ?? value.display
    };
  return value;
}
const { pending, download } = useDownload();
const router = useRouter();
const saved = history.state?.fileList;
const initialList = saved?.scope === scope() ? saved.state : undefined;
function close() {
  items.value = [];
}
const stop = onSessionReset(close);
onDeactivated(close);
onBeforeUnmount(() => {
  stop();
  close();
});
function preview(row: CrudRecord) {
  const target = describe(row);
  const group = category(target);
  const list = (page.value?.currentRows() ?? [])
    .map(describe)
    .filter(item => category(item) === group);
  const i = list.findIndex(item => item.id === target.id);
  const selection = i < 0 ? [target] : list;
  if (group === "document") {
    history.replaceState(
      {
        ...history.state,
        fileList: { scope: scope(), state: page.value?.listState() }
      },
      ""
    );
    void router.push({
      ...locationFor(target.id),
      state: { documents: selection.map(item => item.id), fileScope: scope() }
    });
    return;
  }
  index.value = Math.max(i, 0);
  items.value = selection;
}
const tableActions: CrudRowActions = row => [
  {
    key: "preview",
    href:
      category(describe(row)) === "document"
        ? router.resolve(locationFor(String(row.id))).href
        : undefined,
    label: t("fileCenter.preview"),
    permission: permission("fileAssetDownload"),
    placement: "primary",
    disabled: pending.value === row.id,
    onClick: () => preview(row)
  },
  {
    key: "download",
    label: t("fileCenter.download"),
    permission: permission("fileAssetDownload"),
    disabled: pending.value === row.id,
    onClick: () => download(describe(row))
  }
];
</script>
<template>
  <div class="file-workspace">
    <CrudPage
      ref="page"
      :initial-list="initialList"
      :extra-row-actions="tableActions"
      :port="port"
      :permissions="generated.permissions"
      page-key="file:asset"
      :detail-title="t('fileCenter.detail')"
      detail-width="min(800px, 96vw)"
      hide-detail-footer
      :cell="cell"
    >
      <template #toolbar>
        <FileUpload @uploaded="page?.refresh()" />
      </template>
      <template #detail-content="{ record, items, display }">
        <FileDetail
          :key="String(record.id)"
          :record="record"
          :items="items"
          :display="display"
          @preview="preview(record)"
          @download="download(describe(record), $event)"
        />
      </template>
    </CrudPage>
    <JimFileViewer
      v-if="items.length && hasPerms(permission('fileAssetDownload'))"
      v-model:index="index"
      :items="items"
      :load="load"
      :downloading="!!pending"
      @close="close"
      @download="download"
    />
  </div>
</template>
<style scoped>
.file-workspace {
  position: relative;
  isolation: isolate;
}

.file-workspace :deep(.crud-results:not(.is-fullscreen)) {
  position: relative;
}
</style>
