<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue";
import {
  ElMessage,
  ElMessageBox,
  type UploadRequestOptions
} from "element-plus";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { hasPerms } from "@/utils/auth";
import {
  loadAll,
  mutation,
  prepareKey,
  showFailure,
  fetchLibrary,
  type Cms
} from "./content";
import { previewType, readableSize } from "../file/model";
import Upload from "~icons/ri/upload-2-line";
const props = defineProps<{
  site: Cms["CmsSiteRow"];
  tab: string;
  library: Cms["CmsLibrary"];
}>();
const emit = defineEmits<{ saved: [] }>();
const { t } = useI18n();
const model = ref<Cms["CmsTypeSave"]>(),
  media = ref<Cms["CmsMediaSave"]>(),
  config = ref<Cms["CmsConfig"]>();
const forms = ref<Cms["FormDefinitionRow"][]>([]),
  flows = ref<Cms["WorkflowDefinitionRow"][]>([]);
const busy = ref(false),
  retrieving = ref(false),
  token = ref(""),
  keyword = ref(""),
  page = ref(1),
  assets = ref(props.library);
const preview = ref(""),
  file = ref<File>();
let persisted: Cms["CmsConfig"] | undefined;
let active = true,
  seq = 0;
onBeforeUnmount(() => {
  active = false;
  token.value = "";
  if (preview.value) URL.revokeObjectURL(preview.value);
});
async function run(fn: () => Promise<void>) {
  if (busy.value) return;
  busy.value = true;
  try {
    await fn();
  } catch (e) {
    if (active) showFailure(e, t);
  } finally {
    busy.value = false;
  }
}
async function refresh() {
  const current = ++seq;
  retrieving.value = true;
  try {
    const result = await fetchLibrary(props.site.id, page.value, keyword.value);
    if (seq === current) assets.value = result;
  } catch (e) {
    showFailure(e, t);
  } finally {
    if (seq === current) retrieving.value = false;
  }
}
function search() {
  page.value = 1;
  void refresh();
}
async function init() {
  if (
    props.tab === "models" &&
    hasPerms(permission("formDefinitionCurrentPage"))
  )
    forms.value = (
      await loadAll(p =>
        api.formDefinitionCurrentPage({ body: { page: p, size: 100 } })
      )
    ).filter(f => !f.archived);
  if (props.tab === "delivery") {
    config.value = (
      await api.cmsContentConfig({ body: { siteId: props.site.id } })
    ).data;
    persisted = { ...config.value };
    if (hasPerms(permission("workflowDefinitionPage")))
      flows.value = (
        await loadAll(p =>
          api.workflowDefinitionPage({ body: { page: p, size: 100 } })
        )
      ).filter(f => f.status === "published");
  }
}
onMounted(() => run(init));
function saved() {
  ElMessage.success(t("studio.saved"));
  emit("saved");
}
function saveModel() {
  void run(async () => {
    if (!model.value) return;
    const b = model.value;
    if (!b.name.trim() || !/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$/.test(b.code)) {
      ElMessage.warning(t("studio.modelRequired"));
      return;
    }
    await api.cmsContentType(
      { body: { ...b, formId: b.formId || undefined } },
      mutation()
    );
    model.value = undefined;
    saved();
  });
}
function closePreview() {
  URL.revokeObjectURL(preview.value);
  preview.value = "";
}
async function upload(options: UploadRequestOptions) {
  const f = options.file;
  if (!previewType(f.type) || !f.size || f.size > 10 * 1024 * 1024) {
    ElMessage.warning(t("fileCenter.limit"));
    return;
  }
  file.value = f;
  media.value = {
    siteId: props.site.id,
    fileId: "",
    name: f.name,
    folder: "",
    alt: {}
  };
}
function editMedia(m: Cms["CmsMediaItem"]) {
  const { id, version, fileId, name, folder, alt } = m;
  file.value = undefined;
  media.value = {
    siteId: props.site.id,
    id,
    version,
    fileId,
    name,
    folder,
    alt: { ...alt }
  };
}
function saveMedia() {
  void run(async () => {
    const b = media.value;
    if (!b || !b.name.trim()) return;
    if (!b.fileId && file.value)
      b.fileId = (
        await api.fileAssetUpload({ body: { file: file.value } }, mutation())
      ).data.id;
    if (!active) return;
    await api.cmsContentMedia({ body: b }, mutation());
    file.value = undefined;
    media.value = undefined;
    saved();
    search();
  });
}
async function view(m: Cms["CmsMediaItem"]) {
  await run(async () => {
    const data = await api.fileAssetDownload({ body: { id: m.fileId } });
    if (!active) return;
    const url = URL.createObjectURL(data);
    if (m.mime === "application/pdf") {
      const a = document.createElement("a");
      a.href = url;
      a.download = m.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } else preview.value = url;
  });
}
async function configure(action: "save" | "rotate" | "disable") {
  const c = config.value;
  if (!c || !persisted || busy.value) return;
  const settings = action === "save" ? c : persisted;
  if (action !== "save" && c.hasKey) {
    try {
      await ElMessageBox.confirm(t("studio.replace"), t("studio.key"), {
        type: "warning"
      });
    } catch {
      return;
    }
  }
  await run(async () => {
    const generated =
      action === "rotate"
        ? await prepareKey(c.tenantId, props.site.id)
        : undefined;
    const body = {
      siteId: props.site.id,
      version: c.version,
      workflowId: settings.workflowId || undefined,
      webhook: settings.webhook.trim(),
      keyHash: action === "disable" ? "" : generated?.hash
    };
    await api.cmsContentConfigure({ body }, mutation());
    if (!active) return;
    token.value = generated?.token ?? "";
    saved();
    persisted = (
      await api.cmsContentConfig({ body: { siteId: props.site.id } })
    ).data;
    config.value =
      action === "save"
        ? { ...persisted }
        : {
            ...persisted,
            workflowId: c.workflowId,
            webhook: c.webhook
          };
  });
}
</script>
<template>
  <div v-loading="busy || retrieving" class="settings">
    <template v-if="tab === 'models'">
      <div class="tools">
        <span>{{ t("studio.modelsHint") }}</span>
        <el-button
          v-perm="permission('cmsContentType')"
          type="primary"
          @click="
            model = { code: '', name: '', mode: 'collection', enabled: true }
          "
          >{{ t("studio.addModel") }}</el-button
        >
      </div>
      <el-table :data="library.types">
        <el-table-column
          prop="name"
          :label="t('studio.model')"
          min-width="155"
        />
        <el-table-column
          prop="code"
          :label="t('studio.code')"
          min-width="118"
        />
        <el-table-column :label="t('studio.mode')" min-width="116"
          ><template #default="{ row }">{{
            t("studio." + row.mode)
          }}</template></el-table-column
        >
        <el-table-column :label="t('studio.form')" min-width="178"
          ><template #default="{ row }">{{
            row.formId
              ? forms.find(f => f.id === row.formId)?.name || "#" + row.formId
              : t("studio.basic")
          }}</template></el-table-column
        >
        <el-table-column :label="t('studio.status')"
          ><template #default="{ row }"
            ><el-tag :type="row.enabled ? 'success' : 'info'">{{
              t(row.enabled ? "studio.enabled" : "studio.disabled")
            }}</el-tag></template
          ></el-table-column
        >
        <el-table-column :label="t('studio.actions')" fixed="right"
          ><template #default="{ row }"
            ><el-button
              v-perm="permission('cmsContentType')"
              link
              type="primary"
              @click="model = { ...(row as Cms['CmsTypeItem']) }"
              >{{ t("studio.edit") }}</el-button
            ></template
          ></el-table-column
        >
      </el-table>
      <el-dialog
        :model-value="!!model"
        :title="t('studio.model')"
        width="min(480px,95vw)"
        @close="model = undefined"
      >
        <el-form v-if="model" label-position="top">
          <el-form-item required :label="t('studio.name')"
            ><el-input v-model="model.name" maxlength="96"
          /></el-form-item>
          <el-form-item :label="t('studio.mode')"
            ><el-radio-group v-model="model.mode" :disabled="!!model.id"
              ><el-radio-button value="collection">{{
                t("studio.collection")
              }}</el-radio-button
              ><el-radio-button value="single">{{
                t("studio.single")
              }}</el-radio-button></el-radio-group
            ></el-form-item
          >
          <el-form-item required :label="t('studio.code')"
            ><el-input
              v-model="model.code"
              maxlength="48"
              placeholder="article"
              :disabled="!!model.id"
          /></el-form-item>
          <el-form-item :label="t('studio.form')"
            ><el-select
              v-model="model.formId"
              filterable
              clearable
              :placeholder="t('studio.basic')"
              :disabled="!!model.id"
              ><el-option
                v-for="f in forms"
                :key="f.id"
                :label="f.name + ' · v' + f.revision"
                :value="f.id"
            /></el-select>
            <el-button
              link
              type="primary"
              @click="$router.push('/form/definition')"
              >{{ t("studio.design") }}</el-button
            ></el-form-item
          >
          <el-switch
            v-model="model.enabled"
            :active-text="t('studio.enabled')"
          />
        </el-form>
        <template #footer
          ><el-button type="primary" :loading="busy" @click="saveModel">{{
            t("studio.save")
          }}</el-button></template
        >
      </el-dialog>
    </template>
    <template v-if="tab === 'assets'">
      <div class="tools">
        <el-input
          v-model="keyword"
          clearable
          :placeholder="t('studio.mediaSearch')"
          @keyup.enter="search"
          @clear="search"
        /><el-button @click="search">{{ t("studio.find") }}</el-button>
        <el-upload
          v-if="hasPerms(permission('fileAssetUpload'))"
          v-perm="permission('cmsContentMedia')"
          :show-file-list="false"
          accept="image/png,image/jpeg,image/webp,application/pdf"
          :http-request="upload"
          ><el-button type="primary" :icon="Upload">{{
            t("studio.upload")
          }}</el-button></el-upload
        >
      </div>
      <el-table :data="assets.media">
        <el-table-column
          prop="name"
          :label="t('studio.name')"
          min-width="190"
        />
        <el-table-column
          prop="folder"
          :label="t('studio.folder')"
          min-width="130"
        />
        <el-table-column prop="mime" :label="t('studio.format')" width="150" />
        <el-table-column :label="t('studio.size')" width="100"
          ><template #default="{ row }">{{
            readableSize(row.bytes)
          }}</template></el-table-column
        >
        <el-table-column :label="t('studio.actions')" fixed="right" width="146"
          ><template #default="{ row }">
            <el-button
              v-perm="permission('fileAssetDownload')"
              link
              type="primary"
              @click="view(row as Cms['CmsMediaItem'])"
              >{{
                t(
                  row.mime === "application/pdf"
                    ? "studio.download"
                    : "studio.view"
                )
              }}</el-button
            >
            <el-button
              v-perm="permission('cmsContentMedia')"
              link
              type="primary"
              @click="editMedia(row as Cms['CmsMediaItem'])"
              >{{ t("studio.edit") }}</el-button
            ></template
          ></el-table-column
        ></el-table
      >
      <el-pagination
        v-model:current-page="page"
        layout="total,prev,pager,next"
        :total="assets.mediaTotal"
        :page-size="24"
        @current-change="refresh"
      />
      <el-image-viewer
        v-if="preview"
        :url-list="[preview]"
        @close="closePreview"
      />
      <el-dialog
        :model-value="!!media"
        width="min(480px,95vw)"
        :title="t('studio.assets')"
        @close="media = undefined"
      >
        <el-form v-if="media" label-position="top">
          <el-form-item required :label="t('studio.name')"
            ><el-input v-model="media.name" maxlength="160"
          /></el-form-item>
          <el-form-item :label="t('studio.folder')"
            ><el-input v-model="media.folder" maxlength="100"
          /></el-form-item>
          <el-form-item
            v-for="l in site.locales"
            :key="l"
            :label="t('studio.alt') + ' · ' + l"
            ><el-input v-model="media.alt[l]" maxlength="500"
          /></el-form-item>
        </el-form>
        <template #footer
          ><el-button type="primary" :loading="busy" @click="saveMedia">{{
            t("studio.save")
          }}</el-button></template
        >
      </el-dialog>
    </template>
    <el-form
      v-if="tab === 'delivery' && config"
      label-position="top"
      class="delivery"
      :disabled="!hasPerms(permission('cmsContentConfigure'))"
    >
      <el-form-item :label="t('studio.flow')"
        ><el-select
          v-model="config.workflowId"
          clearable
          filterable
          :placeholder="t('studio.direct')"
          ><el-option
            v-for="flow in flows"
            :key="flow.id"
            :label="flow.name + ' · v' + flow.revision"
            :value="flow.id" /></el-select
        ><small>{{ t("studio.flowHint") }}</small></el-form-item
      >
      <el-form-item label="Webhook"
        ><el-input
          v-model="config.webhook"
          clearable
          placeholder="https://example.com/cms/refresh"
        /><small>{{ t("studio.hookHint") }}</small></el-form-item
      >
      <el-button type="primary" @click="configure('save')">{{
        t("studio.save")
      }}</el-button>
      <el-divider />
      <h3>
        {{ t("studio.key") }}
        <el-tag :type="config.hasKey ? 'success' : 'info'">{{
          t(config.hasKey ? "studio.enabled" : "studio.disabled")
        }}</el-tag>
      </h3>
      <p>
        <code
          >GET /open/v1/{{ site.code }}/{{ site.defaultLocale }}/contents</code
        >
      </p>
      <p>{{ t("studio.keyHint") }}</p>
      <el-button @click="configure('rotate')">{{
        t(config.hasKey ? "studio.rotate" : "studio.generate")
      }}</el-button>
      <el-button
        v-if="config.hasKey"
        type="danger"
        plain
        @click="configure('disable')"
        >{{ t("studio.disable") }}</el-button
      >
      <template v-if="token"
        ><p>{{ t("studio.once") }}</p>
        <el-input :model-value="token" readonly type="textarea" :rows="3"
      /></template>
    </el-form>
  </div>
</template>
<style scoped>
.settings {
  flex: 1;
  min-height: 180px;
  overflow: auto;
}

.tools {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  margin-bottom: 16px;
}

.tools span,
.tools .el-upload {
  margin-right: auto;
}

.tools .el-input {
  max-width: 280px;
}

.delivery {
  max-width: 640px;
}

.delivery p,
small,
.tools span {
  font-size: 14px;
  line-height: 1.7;
  color: var(--el-text-color-regular);
  overflow-wrap: anywhere;
}

.el-pagination {
  justify-content: flex-end;
  margin-top: 14px;
}
</style>
