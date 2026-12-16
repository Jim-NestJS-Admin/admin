<script setup lang="ts">
import { computed, ref, onBeforeUnmount, onActivated } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import Send from "~icons/ri/send-plane-line";
import Progress from "~icons/ri/node-tree";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { onSessionReset } from "@/platform/lifecycle";
import { useUserStoreHook } from "@/store/modules/user";
import CrudPage from "@/components/Crud/CrudPage.vue";
import type { CrudRecord } from "@/components/Crud/types";
import { generatedCrud } from "@/platform/generated-crud";
import { useRequestScope } from "../../workflow/model";
import WorkflowDocument from "../../workflow/WorkflowDocument.vue";
import OrderSnapshot from "./OrderSnapshot.vue";
const { port, permissions } = generatedCrud("orderTest", "order:test");
const { t } = useI18n();
const user = useUserStoreHook();
const page = ref<InstanceType<typeof CrudPage>>();
const { busy, error, run, reset } = useRequestScope();
const canSubmit = computed(() =>
  [
    permission("orderTestInfo"),
    permission("orderTestSubmit"),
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
  review.value = await run(async signal => {
    const [plan, info] = await Promise.all([
      api.orderTestReviewPlan({}, { signal }),
      api.orderTestInfo({ body: { id: String(row.id) } }, { signal })
    ]);
    const record = info.data;
    if (record.version !== row.version) {
      page.value?.refresh();
      throw Error("orderReview.stale");
    }
    if (
      ["orderNo", "unitPrice", "qty", "state"].some(field =>
        ["masked", "hidden"].includes(record._fieldState?.[field] ?? "")
      )
    )
      throw Error("orderReview.denied");
    return { ...plan.data, id: record.id, version: record.version, record };
  });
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
    api.orderTestSubmit(
      { body },
      { signal, headers: { "Idempotency-Key": key(body) } }
    )
  );
  if (!result) return;
  close();
  ElMessage.success(t("orderReview.sent"));
  await page.value?.refresh();
}
function status(value: unknown) {
  if (value === "draft") return t("orderReview.draft");
  return ["running", "approved", "withdrawn", "returned"].includes(
    String(value)
  )
    ? t("workflow.instanceStatus." + String(value))
    : "—";
}
</script>
<template>
  <div class="generated-page">
    <CrudPage
      ref="page"
      :port="port"
      :permissions="permissions"
      page-key="order/test"
      :row-actions-width="330"
      :can-mutate="canMutate"
    >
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
      <template #row-actions-extra="{ row, disabled, size }">
        <el-button
          v-if="canSubmit && row.state === '1' && canMutate(row)"
          link
          :size="size"
          type="primary"
          :icon="Send"
          :disabled="disabled || busy"
          @click="prepare(row)"
          >{{ t("orderReview.submit") }}</el-button
        >
        <el-button
          v-if="row.approvalId"
          v-perm="permission('workflowInstanceDocument')"
          link
          :size="size"
          type="primary"
          :icon="Progress"
          :disabled="disabled"
          @click="instance = String(row.approvalId)"
          >{{ t("orderReview.progress") }}</el-button
        >
      </template>
    </CrudPage>
    <el-dialog
      v-model="open"
      :title="t('orderReview.title')"
      width="min(510px, 94vw)"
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
          :title="t('orderReview.missing')"
        />
        <template v-else>
          <div class="review-flow">
            <Progress />{{ review.name }}
            <el-tag size="small" type="info">v{{ review.revision }}</el-tag>
          </div>
          <OrderSnapshot :record="review.record" />
          <el-alert
            type="info"
            :closable="false"
            :title="t('orderReview.lock')"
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
          >{{ t("orderReview.confirm") }}</el-button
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
  margin-bottom: 16px;
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.review-flow svg {
  color: var(--el-color-primary);
}

.record-details {
  margin-bottom: 16px;
}
</style>
