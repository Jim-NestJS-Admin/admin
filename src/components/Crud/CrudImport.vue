<script setup lang="ts">
import { computed, ref, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { onSessionReset } from "@/platform/lifecycle";
import UploadIcon from "~icons/ri/upload-2-line";
import DownloadIcon from "~icons/ri/download-2-line";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
const props = defineProps<{
  resource: string;
  label: string;
  details?: components["schemas"]["CrudSchemaFormItem"][];
  form: components["schemas"]["CrudSchemaFormItem"][];
}>();
const columns = computed(
  () =>
    new Map(
      [
        ...props.form,
        ...(props.details ?? []).map(f => ({ ...f, field: "lines." + f.field }))
      ].map(f => [f.field, f])
    )
);
function header(name: string) {
  return name === "_group"
    ? t("importSheet.group")
    : columns.value.get(name)?.label || name;
}
function display(name: string, value: string) {
  if (
    columns.value.get(name)?.component === "switch" &&
    (value === "true" || value === "false")
  )
    return t(value === "true" ? "forms.yes" : "forms.no");
  return value || "—";
}
const emit = defineEmits<{ changed: [] }>();
const { t } = useI18n();
type Receipt = components["schemas"]["ImportReceipt"];
const open = ref(false),
  busy = ref(false),
  error = ref(""),
  filename = ref(""),
  preview = ref<components["schemas"]["ImportPreview"]>(),
  job = ref<Receipt>(),
  history = ref<Receipt[]>([]);
const active = computed(
  () => job.value && ["queued", "running"].includes(job.value.state)
);
const issues = computed(() => preview.value?.issues ?? job.value?.issues ?? []);
let workbookBase64 = "",
  controller = new AbortController(),
  timer: ReturnType<typeof setTimeout> | undefined;
function reset() {
  clearTimeout(timer);
  controller.abort();
  controller = new AbortController();
  preview.value = undefined;
  job.value = undefined;
  workbookBase64 = "";
  filename.value = "";
  error.value = "";
  busy.value = false;
}
function close() {
  reset();
  history.value = [];
  open.value = false;
}
const remove = onSessionReset(close);
onBeforeUnmount(() => {
  remove();
  close();
});
async function run(action: (signal: AbortSignal) => Promise<void>) {
  if (busy.value) return;
  const { signal } = controller;
  busy.value = true;
  error.value = "";
  try {
    await action(signal);
  } catch (e) {
    if (!signal.aborted)
      error.value = e instanceof Error ? e.message : t("importSheet.failed");
  } finally {
    if (!signal.aborted) busy.value = false;
  }
}
function show() {
  reset();
  open.value = true;
  void run(async signal => {
    const result = await api.crudImportHistory(
      { body: { resource: props.resource } },
      { signal }
    );
    if (!signal.aborted) history.value = result.data.list;
  });
}
function save(content: string, name: string) {
  const url = URL.createObjectURL(
    new Blob([Uint8Array.from(atob(content), c => c.charCodeAt(0))])
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = props.resource.replaceAll("/", "-") + "-" + name + ".xlsx";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function download(report = false) {
  void run(async signal => {
    if (report && preview.value?.report) {
      save(preview.value.report, "errors");
      return;
    }
    const resource = props.resource;
    const result =
      report && job.value
        ? await api.crudImportDownload(
            { body: { resource, id: job.value.id } },
            { signal }
          )
        : await api.crudImportTemplate({ body: { resource } }, { signal });
    if (!signal.aborted)
      save(result.data.workbookBase64, report ? "errors" : "template");
  });
}
function select(file: { raw?: File }) {
  const raw = file.raw;
  if (!raw || busy.value) return;
  reset();
  filename.value = raw.name;
  if (!/\.xlsx$/i.test(raw.name) || raw.size > 2 * 1024 * 1024) {
    error.value = t("importSheet.limits");
    return;
  }
  void run(async signal => {
    const bytes = new Uint8Array(await raw.arrayBuffer());
    if (signal.aborted) return;
    let binary = "";
    for (let i = 0; i < bytes.length; i += 8192)
      binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
    workbookBase64 = btoa(binary);
    const response = await api.crudImportPreview(
      { body: { resource: props.resource, workbookBase64 } },
      { signal }
    );
    if (!signal.aborted) preview.value = response.data;
  });
}
function follow(item: Receipt) {
  clearTimeout(timer);
  preview.value = undefined;
  workbookBase64 = "";
  job.value = item;
  if (!active.value) {
    emit("changed");
    return;
  }
  timer = setTimeout(() => refresh(item.id), 1500);
}
function refresh(id: string) {
  void run(async signal => {
    const res = await api.crudImportStatus(
      { body: { resource: props.resource, id } },
      { signal }
    );
    if (!signal.aborted) follow(res.data);
  });
}
function confirm() {
  void run(async signal => {
    const resource = props.resource;
    const res = job.value
      ? await api.crudImportRetry(
          { body: { resource, id: job.value.id } },
          { signal }
        )
      : await api.crudImportSubmit(
          { body: { resource, workbookBase64, digest: preview.value!.digest } },
          { signal }
        );
    if (!signal.aborted) follow(res.data);
  });
}
</script>
<template>
  <el-button :icon="useRenderIcon(UploadIcon)" @click="show">{{
    t("importSheet.open")
  }}</el-button>
  <el-dialog
    v-model="open"
    append-to-body
    destroy-on-close
    width="min(660px, 94vw)"
    :title="t('importSheet.title', { label })"
    @close="close"
  >
    <div class="sheet">
      <el-alert
        v-if="error"
        :title="error"
        type="error"
        :closable="false"
        show-icon
      />
      <template v-if="!job">
        <div class="sheet-head">
          <span
            >{{ t("importSheet.instructions") }}
            <strong v-if="details">{{
              t("importSheet.groupHint")
            }}</strong></span
          >
          <el-button
            :disabled="busy"
            :icon="useRenderIcon(DownloadIcon)"
            @click="download()"
            >{{ t("importSheet.template") }}</el-button
          >
        </div>
        <el-upload
          drag
          action="#"
          accept=".xlsx"
          :disabled="busy"
          :show-file-list="false"
          :auto-upload="false"
          :on-change="select"
        >
          <UploadIcon class="sheet-icon" /><strong>{{
            filename || t("importSheet.choose")
          }}</strong>
          <div class="sheet-sub">
            {{ t(filename ? "importSheet.replace" : "importSheet.limits") }}
          </div>
        </el-upload>
        <template v-if="preview">
          <el-alert
            :title="
              t(
                preview.invalid
                  ? 'importSheet.invalidSummary'
                  : 'importSheet.summary',
                {
                  total: preview.total,
                  invalid: preview.invalid
                }
              )
            "
            :type="preview.invalid ? 'warning' : 'success'"
            show-icon
            :closable="false"
          />
          <template v-if="!preview.invalid">
            <strong>{{ t("importSheet.preview") }}</strong>
            <el-table :data="preview.sample" size="small" max-height="210"
              ><el-table-column
                v-for="(name, i) in preview.headers"
                :key="name"
                :label="header(name)"
                min-width="140"
                show-overflow-tooltip
                ><template #default="{ row }">{{
                  display(name, row[i])
                }}</template></el-table-column
              ></el-table
            >
          </template>
        </template>
        <template v-else-if="history.length">
          <strong>{{ t("importSheet.recent") }}</strong>
          <div class="sheet-history">
            <button
              v-for="item in history"
              :key="item.id"
              type="button"
              :disabled="busy"
              @click="follow(item)"
            >
              <span>#{{ item.id }} · {{ t("importSheet." + item.state) }}</span
              ><span>{{ item.processed }} / {{ item.total }} ›</span>
            </button>
          </div>
        </template>
      </template>
      <template v-else>
        <div class="sheet-head">
          <strong>#{{ job.id }} · {{ t("importSheet." + job.state) }}</strong
          ><span>{{ job.processed }} / {{ job.total }}</span>
        </div>
        <el-progress
          :percentage="Math.floor((100 * job.processed) / job.total)"
          :status="
            job.state === 'failed'
              ? 'exception'
              : job.state === 'done'
                ? job.failed
                  ? 'warning'
                  : 'success'
                : undefined
          "
        />
        <span>{{
          t("importSheet.result", {
            success: job.processed - job.failed,
            failed: job.failed
          })
        }}</span>
        <p v-if="active" class="sheet-sub">{{ t("importSheet.background") }}</p>
        <el-button v-if="active && error" @click="refresh(job.id)">{{
          t("importSheet.refresh")
        }}</el-button>
      </template>
      <template v-if="issues.length">
        <div class="sheet-head">
          <strong>{{ t("importSheet.issues") }}</strong
          ><el-button
            link
            type="primary"
            :disabled="busy"
            @click="download(true)"
            >{{ t("importSheet.report") }}</el-button
          >
        </div>
        <div class="sheet-history">
          <p v-for="issue in issues" :key="issue.line">
            {{ t("importSheet.row", { line: issue.line }) }} ·
            {{ header(issue.field) }}
            {{ t("importSheet." + issue.reason) }}
          </p>
        </div>
      </template>
    </div>
    <template #footer>
      <el-button v-if="job && !active" @click="show">{{
        t("importSheet.back")
      }}</el-button>
      <el-button @click="close">{{ t("importSheet.close") }}</el-button>
      <el-button
        v-if="!job || job.state === 'failed'"
        type="primary"
        :loading="busy"
        :disabled="!job && (!preview || preview.invalid > 0)"
        @click="confirm"
        >{{ t(job ? "importSheet.retry" : "importSheet.submit") }}</el-button
      >
    </template>
  </el-dialog>
</template>
<style scoped>
.sheet {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
  max-height: 60vh;
  overflow: auto;
}

.sheet-head,
.sheet-history button {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
}

.sheet-head span {
  flex: 1;
  min-width: 160px;
}

.sheet-icon {
  display: block;
  margin: 0 auto 8px;
  font-size: 26px;
  color: var(--el-color-primary);
}

.sheet-sub {
  margin-top: 6px;
  font-size: 13px;
  color: var(--el-text-color-secondary);
}

.sheet-history {
  max-height: 155px;
  overflow: auto;
}

.sheet-history button,
.sheet-history p {
  width: 100%;
  padding: 9px;
  color: var(--el-text-color-regular);
  background: none;
  border: 0;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.sheet-history button:hover {
  cursor: pointer;
  background: var(--el-fill-color-light);
}
</style>
