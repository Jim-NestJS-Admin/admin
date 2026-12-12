<script setup lang="ts">
import { ref, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessageBox, ElMessage } from "element-plus";
import Plus from "~icons/ep/circle-plus";
import CrudPage from "@/components/Crud/CrudPage.vue";
import { api } from "@/api/client";
import { generatedCrud } from "@/platform/generated-crud";
import { permission } from "@/platform/system/resources";
import { onSessionReset } from "@/platform/lifecycle";
import { useRequestScope } from "../workflow/model";
import PlanEditor from "./PlanEditor.vue";
import RunList from "./run.vue";
import { useTaskRefresh } from "./refresh";
const { t } = useI18n();
const list = ref<InstanceType<typeof CrudPage>>();
const editor = ref<InstanceType<typeof PlanEditor>>();
const { port } = generatedCrud("taskPlan");
const { run, error, busy, reset } = useRequestScope();
const log = ref("");
const identity = (r: Record<string, unknown>) => ({
  id: String(r.id),
  version: Number(r.version)
});
function inZone(value: unknown, zone: unknown) {
  if (!value || typeof zone !== "string") return "—";
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: zone,
    dateStyle: "short",
    timeStyle: "medium",
    hourCycle: "h23"
  }).format(new Date(String(value)));
}
const refresh = () => list.value?.refresh();
useTaskRefresh(refresh);
onBeforeUnmount(
  onSessionReset(() => {
    log.value = "";
  })
);
async function change(
  action: "taskPlanToggle" | "taskPlanRun",
  row: Record<string, unknown>
) {
  const body = identity(row);
  if (
    action === "taskPlanRun" &&
    !(await ElMessageBox.confirm(
      t("scheduler.confirm", { name: row.name }),
      t("scheduler.run"),
      { type: "warning" }
    ).catch(() => false))
  )
    return;
  const ok = await run(async (signal, key) => {
    await api[action](
      { body },
      { signal, headers: { "Idempotency-Key": key({ action, body }) } }
    );
    return !signal.aborted;
  });
  if (ok) {
    reset();
    ElMessage.success(
      t(action === "taskPlanRun" ? "scheduler.queued" : "scheduler.saved")
    );
    await refresh();
  }
}
</script>
<template>
  <div>
    <el-alert v-if="error" type="error" :closable="false" :title="error" />
    <CrudPage
      ref="list"
      page-key="task:plan"
      :port="port"
      :row-actions-width="290"
    >
      <template #cell-nextAt="{ row, value }">{{
        inZone(value, row.zone)
      }}</template>
      <template #toolbar
        ><el-button
          v-perm="permission('taskPlanSave')"
          :icon="Plus"
          type="primary"
          @click="editor?.open()"
          >{{ t("scheduler.add") }}</el-button
        ></template
      >
      <template #row-actions="{ row }">
        <el-button
          v-perm="permission('taskPlanSave')"
          type="primary"
          link
          @click="editor?.open(identity(row))"
          >{{ t("scheduler.modify") }}</el-button
        >
        <el-button
          v-perm="permission('taskPlanRun')"
          type="primary"
          link
          :disabled="busy"
          @click="change('taskPlanRun', row)"
          >{{ t("scheduler.run") }}</el-button
        >
        <el-button
          v-perm="permission('taskPlanToggle')"
          type="primary"
          link
          :disabled="busy"
          @click="change('taskPlanToggle', row)"
          >{{
            t(row.enabled ? "scheduler.pause" : "scheduler.resume")
          }}</el-button
        >
        <el-button
          v-perm="permission('taskRunPage')"
          link
          type="primary"
          @click="log = String(row.id)"
          >{{ t("scheduler.logs") }}</el-button
        >
      </template>
    </CrudPage>
    <PlanEditor ref="editor" @saved="refresh" />
    <el-drawer
      :model-value="!!log"
      :title="t('scheduler.logs')"
      size="min(1100px, 96%)"
      destroy-on-close
      @close="log = ''"
      ><RunList v-if="log" :plan-id="log"
    /></el-drawer>
  </div>
</template>
