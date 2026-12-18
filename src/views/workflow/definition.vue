<script setup lang="ts">
import type { CrudRowActions } from "@/components/Crud/types";
import { useRouter } from "vue-router";
import { useDocumentLabels } from "./document-labels";
import { useI18n } from "vue-i18n";
import CrudPage from "@/components/Crud/CrudPage.vue";
import { generatedCrud } from "@/platform/generated-crud";
import { permission } from "@/platform/system/resources";
import { ref } from "vue";
import type { CrudPort, CrudRecord } from "@/components/Crud/types";
import { useRequestScope } from "./model";
import { useWorkflowPublish } from "./useWorkflowPublish";
defineOptions({ name: "WorkflowDefinitionPage" });
const { t } = useI18n();
const documentLabel = useDocumentLabels();
const generated = generatedCrud("workflowDefinition");
const port: CrudPort = {
  describe: generated.port.describe,
  list: generated.port.list,
  detail: generated.port.detail,
  preferences: generated.port.preferences
};
const router = useRouter();
const list = ref<InstanceType<typeof CrudPage>>();
const { busy, error, run } = useRequestScope();
const publishVersion = useWorkflowPublish(run);
async function publish(row: CrudRecord) {
  if (typeof row.id !== "string" || typeof row.version !== "number") return;
  if (await publishVersion({ id: row.id, version: row.version })) {
    await list.value?.refresh();
  }
}
const tableActions: CrudRowActions = row => [
  {
    key: "design",
    label: t("workflow.viewDesign"),
    permission: permission("workflowDefinitionInfo"),
    onClick: () =>
      router.push({ name: "WorkflowView", params: { id: String(row.id) } })
  },
  {
    key: "revise",
    label: t("crud.rowRevision"),
    permission: permission("workflowDefinitionRevise"),
    onClick: () =>
      router.push({ name: "WorkflowRevise", params: { id: String(row.id) } })
  },
  {
    key: "publish",
    label: t("crud.rowPublish"),
    visible: row.status === "draft",
    permission: permission("workflowDefinitionPublish"),
    disabled: busy.value,
    onClick: () => publish(row)
  }
];
</script>
<template>
  <div class="workflow-page">
    <el-alert
      v-if="error"
      :title="t(error)"
      type="error"
      role="alert"
      :closable="false"
    />
    <CrudPage
      ref="list"
      :row-actions="tableActions"
      :port="port"
      page-key="workflow:definition"
      ><template #toolbar
        ><el-button
          v-perm="permission('workflowDefinitionAdd')"
          type="primary"
          @click="router.push({ name: 'WorkflowCreate' })"
          >+ {{ t("workflow.create") }}</el-button
        ></template
      ><template #cell-formDefinitionId="{ row, value }"
        ><el-tag
          v-if="row.businessType"
          size="small"
          type="success"
          effect="plain"
          >{{
            !["order/test", "purchasing/supplier", "cms/content"].includes(
              String(row.businessType)
            )
              ? documentLabel(String(row.businessType))
              : t(
                  row.businessType === "purchasing/supplier"
                    ? "supplierReview.source"
                    : row.businessType === "order/test"
                      ? "businessRef.order_test"
                      : "workflow.cmsContent"
                )
          }}</el-tag
        ><span v-else>{{
          value ? t("workflow.formTarget") + " #" + value : "—"
        }}</span></template
      ><template #cell-revision="{ value }"
        ><el-tag size="small" effect="plain">v{{ value }}</el-tag></template
      ></CrudPage
    >
  </div>
</template>
<style scoped>
.workflow-page {
  min-width: 0;
  min-height: 0;
}
</style>
