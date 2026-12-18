<script setup lang="ts">
import type { CrudRowActions } from "@/components/Crud/types";
import { documentFieldLabel } from "@/platform/document-labels.mjs";
import Refresh from "~icons/ri/refresh-line";
import { computed, ref, onMounted, onBeforeUnmount, watch } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import { ElMessageBox } from "element-plus";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { generatedCrud } from "@/platform/generated-crud";
import CrudPage from "@/components/Crud/CrudPage.vue";
import { onSessionReset } from "@/platform/lifecycle";
import { useRequestScope } from "@/platform/useRequestScope";
const { t, te } = useI18n(),
  route = useRoute(),
  { busy, error, run, reset } = useRequestScope();
const rows = ref<components["schemas"]["McpReceipt"][]>([]),
  detail = ref<components["schemas"]["McpOperationResult"]>();
const list = ref<InstanceType<typeof CrudPage>>(),
  generated = generatedCrud("mcpOperationList"),
  personal = computed(() => route.path === "/automation/confirm");
const submission = computed(() => {
  const current = detail.value;
  if (current?.action !== "submit") return;
  const plan: unknown = current.parameters?.submission;
  if (!plan || typeof plan !== "object") return;
  return plan as {
    name: string;
    revision: number;
    id: string;
    version: number;
    fields: Record<string, unknown>;
    total?: string;
  };
});
function fieldName(key: string) {
  const resource = detail.value?.resource;
  const prefix =
    resource === "purchasing.supplier"
      ? "supplierReview"
      : "documents." + resource;
  return documentFieldLabel(prefix, { field: key, label: key }, te, t).label;
}
function statusName(status: string) {
  const key = "mcp.operationState." + status;
  return te(key) ? t(key) : status;
}
async function load() {
  await run(async signal => {
    const result = await api.mcpOperations({}, { signal });
    if (!signal.aborted) rows.value = result.data.list;
  });
}
async function open(id: string) {
  await run(async signal => {
    const result = await api.mcpOperationDetails({ query: { id } }, { signal });
    if (!signal.aborted) detail.value = result.data;
  });
}
async function decide(approve: boolean) {
  const id = detail.value?.operationId;
  if (!id) return;
  const confirmed = await ElMessageBox.confirm(
    t(approve ? "mcp.confirmWarning" : "mcp.rejectWarning"),
    t("mcp.pending"),
    {
      type: "warning",
      cancelButtonText: t("crud.cancel"),
      confirmButtonText: t(approve ? "mcp.confirm" : "mcp.reject")
    }
  ).catch(() => false);
  if (!confirmed) return;
  const saved = await run(async (signal, key) => {
    const body = { id, approve };
    await api.mcpOperationDecide(
      { body },
      { signal, headers: { "Idempotency-Key": key(body) } }
    );
    return !signal.aborted;
  });
  if (saved) {
    if (personal.value) await load();
    else await list.value?.refresh();
    await open(id);
  }
}
const stop = onSessionReset(() => {
  reset();
  rows.value = [];
  detail.value = undefined;
});
onBeforeUnmount(stop);
watch(
  () => route.query.operation,
  value => {
    if (typeof value === "string" && /^[1-9]\d{0,19}$/.test(value))
      void open(value);
  }
);
onMounted(async () => {
  if (personal.value) await load();
  const id = route.query.operation;
  if (typeof id === "string" && /^[1-9]\d{0,19}$/.test(id)) await open(id);
});
const tableActions: CrudRowActions = row => [
  {
    key: "review",
    label: t("mcp.review"),
    disabled: busy.value,
    onClick: () => open(String(row.id))
  }
];
</script>
<template>
  <div>
    <el-alert v-if="error" :title="error" type="error" :closable="false" />
    <CrudPage
      v-if="!personal"
      ref="list"
      :row-actions="tableActions"
      :port="generated.port"
      page-key="mcp:operation-list"
    />
    <!-- 通知确认深链保持 LoginOnly，不要求确认人具有 MCP 工具准入权限。 -->
    <el-card v-else class="page-panel" shadow="never">
      <template #header
        ><h2>{{ t("mcp.pending") }}</h2>
        <el-button
          text
          :icon="Refresh"
          :aria-label="t('oauth.refresh')"
          :title="t('oauth.refresh')"
          :disabled="busy"
          @click="load"
      /></template>
      <el-table :data="rows" class="panel-table">
        <el-table-column
          prop="operationId"
          min-width="200"
          show-overflow-tooltip
          :label="t('mcp.operationId')"
        /><el-table-column
          prop="status"
          :formatter="(row: { status: string }) => statusName(row.status)"
          :label="t('oauth.state')"
        /><el-table-column :label="t('crud.actions')" width="120" align="right"
          ><template #default="{ row }"
            ><el-button
              link
              type="primary"
              :disabled="busy"
              @click="open(row.operationId)"
              >{{ t("mcp.review") }}</el-button
            ></template
          ></el-table-column
        ></el-table
      >
    </el-card>
    <el-dialog
      :model-value="!!detail"
      :title="t('mcp.review')"
      width="min(760px, 96vw)"
      @close="detail = undefined"
    >
      <template v-if="detail"
        ><el-alert
          :title="t('mcp.fixedContext')"
          type="warning"
          :closable="false"
        />
        <el-descriptions class="panel-facts" :column="2" direction="vertical"
          ><el-descriptions-item :label="t('mcp.operationId')">{{
            detail.operationId
          }}</el-descriptions-item
          ><el-descriptions-item :label="t('mcp.resource')">{{
            detail.summary
          }}</el-descriptions-item
          ><el-descriptions-item :label="t('oauth.clientId')">{{
            detail.applicationName + " (" + detail.clientId + ")"
          }}</el-descriptions-item
          ><el-descriptions-item :label="t('oauth.org')">{{
            detail.orgId
          }}</el-descriptions-item
          ><el-descriptions-item :label="t('mcp.owner')">{{
            detail.ownerId
          }}</el-descriptions-item
          ><el-descriptions-item :label="t('mcp.approver')">{{
            detail.approverId
          }}</el-descriptions-item
          ><el-descriptions-item :label="t('oauth.state')">{{
            statusName(detail.status)
          }}</el-descriptions-item
          ><el-descriptions-item :label="t('mcp.expires')">{{
            detail.expiresAt
          }}</el-descriptions-item></el-descriptions
        >
        <section v-if="submission" class="submission">
          <h3>
            {{ submission.name }} ·
            {{ t("mcp.revision", { n: submission.revision }) }}
          </h3>
          <p>
            {{
              t("mcp.record", {
                id: submission.id,
                version: submission.version
              })
            }}
          </p>
          <dl>
            <div v-for="(value, key) in submission.fields" :key="key">
              <dt>{{ fieldName(String(key)) }}</dt>
              <dd>{{ value ?? "—" }}</dd>
            </div>
          </dl>
          <strong v-if="submission.total"
            >{{ t("mcp.submissionTotal") }} {{ submission.total }}</strong
          >
          <el-alert
            :closable="false"
            show-icon
            type="warning"
            :title="t('mcp.submitNotice')"
          />
        </section>
        <template v-else>
          <p>{{ t("mcp.parameters") }}</p>
          <pre class="mcp-preview">{{
            JSON.stringify(detail.parameters, null, 2)
          }}</pre>
          <p>{{ t("mcp.targets") }}</p>
          <pre class="mcp-preview">{{
            JSON.stringify(detail.targets, null, 2)
          }}</pre>
        </template>
      </template>
      <template #footer
        ><el-button
          :disabled="busy || detail?.status !== 'pending'"
          @click="decide(false)"
          >{{ t("mcp.reject") }}</el-button
        ><el-button
          type="danger"
          :disabled="busy || detail?.status !== 'pending'"
          @click="decide(true)"
          >{{ t("mcp.confirm") }}</el-button
        ></template
      >
    </el-dialog>
  </div>
</template>
<style scoped>
.submission dl {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(175px, 100%), 1fr));
  gap: 16px;
  padding: 16px;
  margin: 12px 0;
  background: var(--el-fill-color-light);
  border-radius: 6px;
}

.submission dt,
.submission p {
  color: var(--el-text-color-secondary);
}

.submission dd {
  margin: 4px 0 0;
  overflow-wrap: anywhere;
}

.submission .el-alert {
  margin-top: 16px;
}

.mcp-preview {
  max-height: 260px;
  padding: 12px;
  overflow: auto;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
  background: var(--el-fill-color-light);
  border-radius: 6px;
}
</style>
