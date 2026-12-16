<script setup lang="ts">
import { api } from "@/api/client";
import { ElMessage, ElMessageBox } from "element-plus";
import { onSessionReset } from "@/platform/lifecycle";
import type { FormRecord } from "./model";

import FormSubmissions from "./FormSubmissions.vue";
import { requestText } from "./useFormWorkspace";
import { nextTick, onBeforeUnmount, ref } from "vue";
import { useI18n } from "vue-i18n";
import CrudPage from "@/components/Crud/CrudPage.vue";
import type { CrudPort, CrudRecord } from "@/components/Crud/types";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
import ArrowDownIcon from "~icons/ri/arrow-down-s-line";
import ArchiveIcon from "~icons/ri/archive-line";
import AddIcon from "~icons/ri/add-circle-line";
import ViewIcon from "~icons/ri/eye-line";
import EditIcon from "~icons/ri/edit-line";
import { generatedCrud } from "@/platform/generated-crud";
import { permission } from "@/platform/system/resources";
import { Perms } from "@/components/RePerms";
import FormEditor from "./FormEditor.vue";
import FormPreview from "./FormPreview.vue";
import { useFormWorkspace } from "./useFormWorkspace";

defineOptions({ name: "FormDefinitionPage" });
const { t } = useI18n();
const generated = generatedCrud("formDefinition");
const current = generatedCrud("formDefinitionCurrent");
const history = ref<{ code: string; revision: number; name: string }>();
const historyArchived = ref(false);
const historyList = ref<InstanceType<typeof CrudPage>>();
const archiveBusy = ref(false);
// 版本快照只开放列表读取；创建和修订由设计工作区办理。
const port: CrudPort = {
  describe: generated.port.describe,
  list: current.port.list,
  detail: generated.port.detail,
  preferences: generated.port.preferences
};
const historyPort: CrudPort = {
  ...port,
  list(query, signal) {
    const form = history.value;
    if (!form) return Promise.resolve({ rows: [], totalRows: 0 });
    return generated.port.list(
      {
        ...query,
        equality: {
          ...query.equality,
          ...(form.code ? { code: form.code } : {}),
          archived: historyArchived.value
        }
      },
      signal
    );
  }
};
function openArchive() {
  historyArchived.value = true;
  history.value = { code: "", revision: 0, name: t("forms.archiveLibrary") };
  actionError.value = "";
}
function openHistory(row: CrudRecord) {
  if (typeof row.code !== "string" || typeof row.revision !== "number") return;
  historyArchived.value = false;
  history.value = {
    code: row.code,
    revision: row.revision,
    name: String(row.name ?? row.code)
  };
  actionError.value = "";
}
const workspace = useFormWorkspace();
const { busy, listError, editor } = workspace;
const list = ref<InstanceType<typeof CrudPage>>();
const editorKey = ref(0);
const targetForm = ref<FormRecord>();
const action = ref<"" | "fill" | "records">("");
const actionError = ref("");
let actionRequest: AbortController | undefined;
let archiveRequest: AbortController | undefined;
async function setArchived(
  row: CrudRecord,
  archived: boolean,
  retireCurrent = false
) {
  if (
    archiveBusy.value ||
    typeof row.id !== "string" ||
    typeof row.version !== "number"
  )
    return;
  const { id, version } = row;
  archiveBusy.value = true;
  actionError.value = "";
  const request = (archiveRequest = new AbortController());
  try {
    if (archived) {
      const confirmed = await ElMessageBox.confirm(
        t(retireCurrent ? "forms.retireConfirm" : "forms.archiveConfirm", {
          name: row.name,
          revision: row.revision
        }),
        t(retireCurrent ? "forms.retire" : "forms.archiveVersion"),
        { type: "warning" }
      ).then(
        () => true,
        () => false
      );
      if (!confirmed || request.signal.aborted) return;
    }
    await api.formDefinitionSetArchived(
      {
        body: {
          id,
          version,
          archived,
          ...(retireCurrent ? { retireCurrent: true } : {})
        }
      },
      {
        signal: request.signal,
        headers: { "Idempotency-Key": crypto.randomUUID() }
      }
    );
    if (request.signal.aborted) return;
    ElMessage.success(
      t(archived ? "forms.archivedSuccess" : "forms.restoredSuccess")
    );
    await Promise.all([historyList.value?.refresh(), list.value?.refresh()]);
  } catch (reason) {
    if (!request.signal.aborted) actionError.value = requestText(reason);
  } finally {
    if (archiveRequest === request) archiveBusy.value = false;
  }
}
async function openAction(row: CrudRecord, mode: "fill" | "records") {
  if (typeof row.id !== "string") return;
  actionRequest?.abort();
  const request = (actionRequest = new AbortController());
  actionError.value = "";
  try {
    const response = await api.formDefinitionInfo(
      { body: { id: row.id } },
      { signal: request.signal }
    );
    if (request.signal.aborted) return;
    targetForm.value = response.data;
    action.value = mode;
  } catch (reason) {
    if (!request.signal.aborted) actionError.value = requestText(reason);
  }
}
const stopSession = onSessionReset(() => {
  actionRequest?.abort();
  archiveRequest?.abort();
  history.value = undefined;
  action.value = "";
  targetForm.value = undefined;
  actionError.value = "";
});
onBeforeUnmount(() => {
  stopSession();
  actionRequest?.abort();
  archiveRequest?.abort();
});
function submitted() {
  action.value = "";
  ElMessage.success(t("autoCodes.saved"));
}
async function open(
  record: CrudRecord | null,
  mode: "create" | "view" | "revise"
) {
  if (busy.value) return;
  if (record && typeof record.id !== "string") {
    listError.value = "forms.unavailable";
    return;
  }
  ++editorKey.value;
  await workspace.open(record ? { id: record.id as string } : null, mode);
}
async function back() {
  editor.open = false;
  await nextTick();
  await list.value?.refresh();
}
onBeforeUnmount(workspace.dispose);
</script>
<template>
  <div>
    <FormEditor
      v-if="editor.open"
      :key="editorKey"
      :workspace="workspace"
      @back="back"
      @reopen="editorKey++"
    />
    <div v-show="!editor.open">
      <el-alert
        v-if="listError"
        :title="t(listError)"
        type="error"
        :closable="false"
        role="alert"
        class="list-error"
      />
      <el-alert
        v-if="actionError"
        :title="t(actionError)"
        type="error"
        :closable="false"
      />
      <CrudPage
        ref="list"
        :port="port"
        page-key="form:definition"
        :row-actions-width="300"
      >
        <template #toolbar>
          <el-button
            v-perm="permission('formDefinitionAdd')"
            type="primary"
            :icon="useRenderIcon(AddIcon)"
            :disabled="busy"
            @click="open(null, 'create')"
            >{{ t("forms.newForm") }}</el-button
          >
          <el-button
            v-perm="permission('formDefinitionSetArchived')"
            :disabled="busy || archiveBusy"
            :icon="useRenderIcon(ArchiveIcon)"
            @click="openArchive"
            >{{ t("forms.archiveLibrary") }}</el-button
          >
        </template>
        <template #cell-revision="{ value }">
          <el-tag size="small" effect="plain">v{{ value }}</el-tag>
        </template>
        <template #row-actions="{ row, disabled }">
          <el-button
            v-perm="permission('formDefinitionInfo')"
            link
            type="primary"
            :icon="useRenderIcon(ViewIcon)"
            :disabled="disabled || busy"
            @click="open(row, 'view')"
            >{{ t("forms.view") }}</el-button
          ><el-button
            v-perm="permission('formDefinitionRevise')"
            link
            type="primary"
            :icon="useRenderIcon(EditIcon)"
            :disabled="disabled || busy"
            @click="open(row, 'revise')"
            >{{ t("forms.newRevision") }}</el-button
          >
          <el-dropdown
            class="form-more"
            trigger="click"
            :disabled="disabled || busy || archiveBusy"
          >
            <el-button
              link
              type="primary"
              :disabled="disabled || busy || archiveBusy"
              >{{ t("codeRules.more") }}<ArrowDownIcon class="more-arrow"
            /></el-button>
            <template #dropdown
              ><el-dropdown-menu>
                <Perms :value="permission('formSubmissionAdd')">
                  <el-dropdown-item @click="openAction(row, 'fill')">{{
                    t("autoCodes.fill")
                  }}</el-dropdown-item>
                </Perms>
                <Perms :value="permission('formSubmissionPage')">
                  <el-dropdown-item @click="openAction(row, 'records')">{{
                    t("autoCodes.submissions")
                  }}</el-dropdown-item>
                </Perms>
                <el-dropdown-item divided @click="openHistory(row)">{{
                  t("forms.versionHistory")
                }}</el-dropdown-item>
                <Perms :value="permission('formDefinitionSetArchived')">
                  <el-dropdown-item @click="setArchived(row, true, true)">{{
                    t("forms.retire")
                  }}</el-dropdown-item>
                </Perms>
              </el-dropdown-menu></template
            >
          </el-dropdown>
        </template>
      </CrudPage>
    </div>
    <el-drawer
      :model-value="Boolean(history)"
      :title="
        history && !history.code
          ? t('forms.archiveLibrary')
          : history
            ? `${history.name} · ${t('forms.versionHistory')}`
            : ''
      "
      size="min(860px, 100vw)"
      body-class="form-history-drawer-body"
      append-to-body
      destroy-on-close
      @update:model-value="history = undefined"
    >
      <el-alert
        v-if="actionError"
        class="form-history-alert"
        :title="t(actionError)"
        type="error"
        :closable="false"
      />
      <CrudPage
        v-if="history"
        ref="historyList"
        class="form-history-list"
        :port="historyPort"
        page-key="form:definition"
        :fill="false"
      >
        <template #toolbar="{ query, reload }">
          <el-select
            v-if="history.code"
            v-model="historyArchived"
            class="form-history-filter"
            :aria-label="t('forms.archiveStatus')"
            :disabled="archiveBusy"
            @change="
              query.pageNumber = 1;
              reload();
            "
          >
            <el-option :value="false" :label="t('forms.retainedVersions')" />
            <el-option :value="true" :label="t('forms.archivedVersions')" />
          </el-select>
        </template>
        <template #cell-revision="{ value }">
          <el-tag size="small" effect="plain">v{{ value }}</el-tag>
        </template>
        <template #row-actions="{ row, disabled }">
          <el-button
            v-perm="permission('formDefinitionInfo')"
            link
            type="primary"
            :disabled="disabled || busy"
            @click="
              history = undefined;
              open(row, 'view');
            "
            >{{
              t(historyArchived ? "forms.viewArchived" : "forms.view")
            }}</el-button
          >
          <el-button
            v-if="historyArchived || row.revision !== history.revision"
            v-perm="permission('formDefinitionSetArchived')"
            link
            type="primary"
            :disabled="disabled || archiveBusy"
            @click="setArchived(row, !historyArchived)"
            >{{
              t(
                historyArchived
                  ? "forms.restoreVersion"
                  : "forms.archiveVersion"
              )
            }}</el-button
          >
        </template>
      </CrudPage>
    </el-drawer>
    <el-dialog
      :model-value="Boolean(action)"
      width="min(1080px, 96vw)"
      append-to-body
      destroy-on-close
      :close-on-click-modal="false"
      @update:model-value="action = ''"
    >
      <template #header
        ><el-space wrap
          ><span>{{
            t(action === "fill" ? "autoCodes.fill" : "autoCodes.submissions")
          }}</span
          ><el-tag v-if="targetForm"
            >{{ targetForm.name }} · v{{ targetForm.revision }}</el-tag
          ></el-space
        ></template
      >
      <FormPreview
        v-if="action === 'fill' && targetForm"
        :definition-id="targetForm.id"
        :fields="targetForm.fields"
        :designer="targetForm.designer"
        submit
        @submitted="submitted"
      />
      <FormSubmissions
        v-else-if="action === 'records' && targetForm"
        :definition-id="targetForm.id"
      />
    </el-dialog>
  </div>
</template>
<style scoped>
:global(.form-history-drawer-body.el-drawer__body) {
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
}

.form-history-list {
  flex: 1;
}

.form-history-list :deep(.crud-table-bounded) {
  flex: 1;
  height: auto;
}

.form-history-alert {
  flex-shrink: 0;
}

.form-history-filter {
  width: 120px;
}

.form-more {
  margin-left: 12px;
  vertical-align: middle;
}

.more-arrow {
  width: 14px;
  height: 14px;
  margin-left: 4px;
}

.list-error {
  margin-bottom: 12px;
}
</style>
