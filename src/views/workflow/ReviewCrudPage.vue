<script setup lang="ts">
import type { CrudRowActions, CrudSchema } from "@/components/Crud/types";
import { computed, ref, onBeforeUnmount, onActivated } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import Progress from "~icons/ri/node-tree";
import { documentFieldLabel } from "@/platform/document-labels.mjs";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { onSessionReset } from "@/platform/lifecycle";
import { useUserStoreHook } from "@/store/modules/user";
import CrudPage from "@/components/Crud/CrudPage.vue";
import { childValue } from "@/components/Crud/children.mjs";
import { exactSum, lineAmount } from "@/components/Crud/document-values.mjs";
import { reviewLineDefinition, useDocumentLabels } from "./document-labels";
import type { CrudRecord, CrudChildDraft } from "@/components/Crud/types";
import { generatedCrud } from "@/platform/generated-crud";
import { useRequestScope } from "./model";
import WorkflowDocument from "./WorkflowDocument.vue";
import ReviewSnapshot from "./ReviewSnapshot.vue";
const props = defineProps<{
  source: string;
  adapter?: {
    prefix: string;
    fields: string[];
    addDefaults?: Record<string, boolean>;
  };
}>();
const supplier = props.source === "purchasing/supplier";
const prefix = props.adapter
  ? "businessDoc"
  : supplier
    ? "supplierReview"
    : "orderReview";
const { port, permissions } = props.adapter
  ? generatedCrud(props.adapter.prefix, props.source.replace("/", ":"))
  : supplier
    ? generatedCrud("purchasingSupplier", "purchasing:supplier")
    : generatedCrud("orderTest", "order:test");
const reviewPlan = props.adapter
  ? (api[
      (props.adapter.prefix + "ReviewPlan") as keyof typeof api
    ] as typeof api.orderTestReviewPlan)
  : supplier
    ? api.purchasingSupplierReviewPlan
    : api.orderTestReviewPlan;
const infoForReview = props.adapter
  ? (api[
      (props.adapter.prefix + "Info") as keyof typeof api
    ] as typeof api.orderTestInfo)
  : supplier
    ? api.purchasingSupplierInfo
    : api.orderTestInfo;
const submitReview = props.adapter
  ? (api[
      (props.adapter.prefix + "Submit") as keyof typeof api
    ] as typeof api.orderTestSubmit)
  : supplier
    ? api.purchasingSupplierSubmit
    : api.orderTestSubmit;
const fields = props.adapter
  ? [...props.adapter.fields, "enabled"]
  : supplier
    ? ["name", "enabled"]
    : ["orderNo", "unitPrice", "qty", "state"];
const { t, te, locale } = useI18n();
const labels = supplier
  ? "supplierReview"
  : "documents." + props.source.replaceAll("/", ".");
const lines = reviewLineDefinition(props.source);
// 生成的主子单据通过 loadChildren 读取完整明细，其他资源保持各自的分页策略。
if (lines) port.relatedComplete = resource => resource === lines.resource;
const label = useDocumentLabels();
function estimate(draft?: CrudChildDraft) {
  if (!lines?.quantity || !lines.unitPrice || !draft?.loaded || !draft.complete)
    return "—";
  const { quantity, unitPrice } = lines;
  return exactSum(
    draft.rows.map(row => ({
      amount: lineAmount(childValue(row, quantity), childValue(row, unitPrice))
    })),
    { field: "amount", kind: "money" },
    locale.value,
    9999999999999999n
  );
}
const translateSchema = (schema: CrudSchema): CrudSchema => {
  if (locale.value !== "en") return schema;
  const titleKey = labels + (supplier ? ".list" : ".title");
  const localized = <T extends { field: string; label: string }>(item: T) => {
    return documentFieldLabel(labels, item, te, t);
  };
  return {
    ...schema,
    label: te(titleKey) ? t(titleKey) : schema.label,
    columns: schema.columns.map(localized),
    form: schema.form.map(localized),
    query: schema.query.map(localized),
    children: schema.children?.map(child => {
      if (child.resource !== lines?.resource) return child;
      const localLine = <T extends { field: string; label: string }>(
        item: T
      ) => ({ ...item, label: label(props.source, "lines." + item.field) });
      return {
        ...child,
        label: label(props.source, "lines.title"),
        form: child.form.map(localLine),
        columns: child.columns.map(localLine)
      };
    })
  };
};
const user = useUserStoreHook();
const page = ref<InstanceType<typeof CrudPage>>();
const { busy, error, run, reset } = useRequestScope();
const canSubmit = computed(() =>
  [
    props.adapter
      ? props.source.replace("/", ":") + ":info"
      : permission(supplier ? "purchasingSupplierInfo" : "orderTestInfo"),
    props.adapter
      ? props.source.replace("/", ":") + ":submit"
      : permission(supplier ? "purchasingSupplierSubmit" : "orderTestSubmit"),
    permission("workflowInstanceStart")
  ].every(p => user.permissions.includes(p))
);
const canMutate = (row: CrudRecord) =>
  !["running", "approved"].includes(String(row.approvalStatus));
const instance = ref("");
const open = ref(false);
const review = ref<{
  id: string;
  version: number;
  record: CrudRecord;
  name: string | null;
  definitionId: string | null;
  revision: number | null;
}>();
function close() {
  reset();
  review.value = undefined;
  open.value = false;
}
const stop = onSessionReset(() => {
  close();
  instance.value = "";
});
onBeforeUnmount(stop);
let activated = false;
onActivated(() => {
  if (activated) page.value?.refresh();
  activated = true;
});
async function prepare(row: CrudRecord) {
  if (busy.value) return;
  open.value = true;
  const prepared = await run(async (signal, key) => {
    const [plan, info] = await Promise.all([
      reviewPlan(
        {},
        {
          signal,
          ...(props.adapter && {
            headers: {
              "Idempotency-Key": key(["review-plan", row.id, row.version])
            }
          })
        }
      ),
      infoForReview({ body: { id: String(row.id) } }, { signal })
    ]);
    if (signal.aborted) return;
    const record = info.data;
    if (record.version !== row.version) {
      page.value?.refresh();
      throw Error(prefix + ".stale");
    }
    if (
      fields.some(field =>
        ["masked", "hidden"].includes(record._fieldState?.[field] ?? "")
      )
    )
      throw Error(prefix + ".denied");
    return { ...plan.data, id: record.id, version: record.version, record };
  });
  if (prepared) review.value = prepared;
}
async function submit() {
  const item = review.value;
  if (!item?.definitionId || busy.value) return;
  const body = {
    id: item.id,
    version: item.version,
    definitionId: item.definitionId
  };
  const result = await run((signal, key) =>
    submitReview(
      { body },
      { signal, headers: { "Idempotency-Key": key(body) } }
    )
  );
  if (!result) return;
  close();
  ElMessage.success(t(prefix + ".sent"));
  await page.value?.refresh();
}
function status(value: unknown) {
  if (value === "draft") return t(prefix + ".draft");
  return ["running", "approved", "withdrawn", "returned"].includes(
    String(value)
  )
    ? t("workflow.instanceStatus." + String(value))
    : "—";
}
const tableActions: CrudRowActions = row => [
  {
    key: "submit",
    label: t(
      row.approvalStatus === "returned" ? "crud.rowResubmit" : "crud.rowSubmit"
    ),
    placement: "primary",
    visible:
      canSubmit.value &&
      !!(supplier || props.adapter ? row.enabled : row.state === "1") &&
      canMutate(row),
    disabled: busy.value,
    onClick: () => prepare(row)
  },
  {
    key: "progress",
    label: t("crud.rowProgress"),
    placement: "primary",
    visible: !!row.approvalId,
    permission: permission("workflowInstanceDocument"),
    onClick: () => {
      instance.value = String(row.approvalId);
    }
  }
];
</script>
<template>
  <div class="generated-page">
    <CrudPage
      ref="page"
      :key="locale"
      :extra-row-actions="tableActions"
      :port="port"
      :translate-schema="translateSchema"
      :permissions="permissions"
      :page-key="source"
      :add-defaults="adapter?.addDefaults"
      :detail-includes-children="!!lines"
      :can-mutate="canMutate"
    >
      <template v-if="lines" #detail-content="{ record }">
        <ReviewSnapshot
          :source="source"
          :record="record"
          :fields="adapter?.fields"
        />
      </template>
      <template v-if="lines?.quantity" #child-summary="{ draft }">
        <div class="line-summary">
          {{ t("businessDoc.estimate", { count: draft?.rows.length ?? 0 }) }}
          <strong>{{ estimate(draft) }}</strong>
        </div>
      </template>
      <template #cell-approvalStatus="{ value }">
        <el-tag
          effect="light"
          size="small"
          :type="
            value === 'approved'
              ? 'success'
              : value === 'running'
                ? 'primary'
                : value === 'returned'
                  ? 'warning'
                  : 'info'
          "
          >{{ status(value) }}</el-tag
        >
      </template>
      <template #detail-approvalStatus="{ record }">{{
        status(record.approvalStatus)
      }}</template>
    </CrudPage>
    <el-dialog
      v-model="open"
      :title="t(prefix + '.title')"
      :width="lines ? 'min(680px, 94vw)' : 'min(510px, 94vw)'"
      top="8vh"
      :close-on-click-modal="false"
      :close-on-press-escape="!busy"
      :show-close="!busy"
      @close="close"
    >
      <el-alert v-if="error" :title="t(error)" type="error" :closable="false" />
      <el-skeleton v-if="busy && !review" :rows="3" animated />
      <template v-if="review">
        <el-alert
          v-if="!review.definitionId"
          type="warning"
          :closable="false"
          :title="t(prefix + '.missing')"
        />
        <template v-else>
          <div class="review-flow">
            <Progress /><span>{{ review.name }}</span>
            <el-tag size="small" type="info">v{{ review.revision }}</el-tag>
          </div>
          <ReviewSnapshot
            :source="source"
            :fields="adapter?.fields"
            :supplier="supplier"
            :record="review.record"
          />
          <el-alert
            type="info"
            :closable="false"
            class="review-lock"
            :title="t(prefix + '.lock')"
            show-icon
          />
        </template>
      </template>
      <template #footer>
        <el-button :disabled="busy" @click="close">{{
          t("crud.cancel")
        }}</el-button>
        <el-button
          type="primary"
          :loading="busy"
          :disabled="!review?.definitionId"
          @click="submit"
          >{{ t(prefix + ".confirm") }}</el-button
        >
      </template>
    </el-dialog>
    <WorkflowDocument
      v-if="instance"
      :instance-id="instance"
      @close="instance = ''"
      @changed="page?.refresh()"
    />
  </div>
</template>
<style scoped>
.review-flow {
  display: flex;
  gap: 8px;
  align-items: center;
  padding-bottom: 12px;
  margin-bottom: 16px;
  font-size: 14px;
  color: var(--el-text-color-regular);
  overflow-wrap: anywhere;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.review-lock {
  margin-top: 16px;
}

.review-flow svg {
  flex-shrink: 0;
  color: var(--el-color-primary);
}

.record-details {
  margin-bottom: 16px;
}

.line-summary {
  padding: 12px 0;
  font-size: 14px;
  color: var(--el-text-color-secondary);
  text-align: end;
}

.line-summary strong {
  margin-inline-start: 8px;
  font-size: 18px;
  font-variant-numeric: tabular-nums;
  color: var(--el-text-color-primary);
}
</style>
