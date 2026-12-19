<script setup lang="ts">
import type { CrudRowActions } from "@/components/Crud/types";
import TaskQueue from "./TaskQueue.vue";
import DelegationSettings from "./DelegationSettings.vue";
import DeadlineTag from "../workflow/DeadlineTag.vue";
import type { TabsInstance } from "element-plus";
import { useResizeObserver } from "@vueuse/core";
import Add from "~icons/ri/add-line";
import { computed, ref, onBeforeUnmount, watch } from "vue";
import {
  onBeforeRouteLeave,
  onBeforeRouteUpdate,
  useRoute,
  useRouter
} from "vue-router";
import { useI18n } from "vue-i18n";
import { approvalPort } from "./approval-port";
import { approvalItem, type ApprovalFolder } from "./approval-list";
import { permission } from "@/platform/system/resources";
import { useUserStoreHook } from "@/store/modules/user";
import { onSessionReset } from "@/platform/lifecycle";
import type { CrudPort, CrudRecord } from "@/components/Crud/types";
import CrudPage from "@/components/Crud/CrudPage.vue";
import { useFillHeight } from "@/components/Crud/useFillHeight";
import DeliveryLog from "@/components/DeliveryLog.vue";
import WorkflowDocument from "./WorkflowDocument.vue";
import ApplicationCatalog from "./ApplicationCatalog.vue";
import ApplicationDrafts from "./ApplicationDrafts.vue";
defineOptions({ name: "WorkflowWorkbenchPage" });
const { t } = useI18n();
const user = useUserStoreHook();
const tab = ref<ApprovalFolder | "drafts">(
    user.permissions.includes(permission("workflowTaskPage"))
      ? "pending"
      : "mine"
  ),
  detail = ref<{ instanceId: string; taskId?: string }>();
const list = ref<InstanceType<typeof CrudPage>>();
const page = ref<HTMLElement>();
const height = useFillHeight(page);
const tabs = ref<TabsInstance>();
useResizeObserver(page, () => {
  void tabs.value?.tabNavRef?.scrollToActiveTab();
});
const catalogOpen = ref(false);
const canApply = computed(() =>
  user.permissions.includes(permission("workflowInstanceStart"))
);
const reader = ref<InstanceType<typeof WorkflowDocument>>();
function maySwitch() {
  return !detail.value || !reader.value || reader.value.canLeave();
}
onBeforeRouteLeave(maySwitch);
onBeforeRouteUpdate((to, from) => {
  if (
    to.query.instanceId !== from.query.instanceId ||
    to.query.taskId !== from.query.taskId
  )
    return maySwitch();
});
const route = useRoute();
const router = useRouter();
watch(
  () => [
    route.query.instanceId,
    route.query.taskId,
    route.query.mine,
    route.query.drafts,
    route.query.apply,
    route.query.pending
  ],
  ([value, taskId, mine, drafts, apply, pending], previous) => {
    if (typeof value === "string" && /^[1-9]\d{0,19}$/.test(value))
      detail.value = {
        instanceId: value,
        ...(typeof taskId === "string" && /^[1-9]\d{0,19}$/.test(taskId)
          ? { taskId }
          : {})
      };
    else if (previous?.[0]) detail.value = undefined;
    if (
      mine === "1" &&
      user.permissions.includes(permission("workflowInstancePage"))
    )
      tab.value = "mine";
    if (drafts === "1" && canApply.value) tab.value = "drafts";
    if (apply === "1" && canApply.value) catalogOpen.value = true;
    if (
      pending === "1" &&
      user.permissions.includes(permission("workflowTaskPage"))
    ) {
      tab.value = "pending";
      const query = { ...route.query };
      delete query.pending;
      void router.replace({ query });
    }
  },
  { immediate: true }
);
function closeCatalog() {
  catalogOpen.value = false;
  if (route.path === "/workflow/instance" && route.query.apply === "1") {
    const query = { ...route.query };
    delete query.apply;
    void router.replace({ query });
  }
}
function closeDocument() {
  detail.value = undefined;
  if (route.query.instanceId) {
    const query = { ...route.query };
    delete query.instanceId;
    delete query.taskId;
    void router.replace({ query });
  }
}
const port = computed<CrudPort>(() =>
  approvalPort(tab.value === "drafts" ? "mine" : tab.value, user.userId)
);
function open(row: CrudRecord) {
  if (tab.value !== "drafts")
    detail.value = approvalItem(row, tab.value).target;
}
const stop = onSessionReset(() => {
  detail.value = undefined;
  catalogOpen.value = false;
});
onBeforeUnmount(stop);
const tableActions: CrudRowActions = row => [
  {
    key: "handle",
    label: t(
      tab.value === "pending" ? "workflow.handle" : "workflow.applicationDetail"
    ),
    permission: permission("workflowInstanceDocument"),
    onClick: () => open(row)
  }
];
</script>
<template>
  <div ref="page" class="workflow-workbench" :style="{ height: `${height}px` }">
    <header class="workbench-header page-panel">
      <el-tabs ref="tabs" v-model="tab"
        ><el-tab-pane
          v-if="user.permissions.includes(permission('workflowTaskPage'))"
          :label="t('workflow.tabs.pending')"
          name="pending"
        /><el-tab-pane
          v-if="user.permissions.includes(permission('workflowTaskPage'))"
          :label="t('workflow.tabs.processed')"
          name="processed"
        /><el-tab-pane
          v-if="user.permissions.includes(permission('workflowInstancePage'))"
          :label="t('workflow.tabs.mine')"
          name="mine"
        /><el-tab-pane
          v-if="user.permissions.includes(permission('workflowTaskPage'))"
          :label="t('workflow.tabs.copy')"
          name="copy"
        />
        <el-tab-pane
          v-if="canApply"
          :label="t('workflow.applicationDrafts')"
          name="drafts"
        />
      </el-tabs>
      <TaskQueue
        v-if="user.permissions.includes(permission('workflowTaskPage'))"
        @changed="list?.refresh()"
      />
      <DelegationSettings
        v-if="
          user.permissions.includes(permission('workflowTaskSaveDelegation')) &&
          user.permissions.includes(permission('workflowTaskPage'))
        "
      />
    </header>
    <ApplicationDrafts v-if="tab === 'drafts'" class="workbench-body">
      <template v-if="canApply" #toolbar>
        <el-button type="primary" :icon="Add" @click="catalogOpen = true">{{
          t("workflow.startApplication")
        }}</el-button>
      </template>
    </ApplicationDrafts>
    <CrudPage
      v-else
      :key="tab"
      ref="list"
      :row-actions="tableActions"
      class="workbench-body"
      :port="port"
      :page-key="tab === 'mine' ? 'workflow:instance' : 'workflow:task'"
    >
      <template v-if="canApply" #toolbar>
        <el-button type="primary" :icon="Add" @click="catalogOpen = true">{{
          t("workflow.startApplication")
        }}</el-button>
      </template>
      <template #cell-deadline="{ row }"
        ><DeadlineTag
          :value="
            approvalItem(row, tab === 'pending' ? 'pending' : 'processed')
              .deadline
          "
      /></template>
      <template #cell-revision="{ value }"
        ><el-tag size="small">v{{ value }}</el-tag></template
      ></CrudPage
    >
    <ApplicationCatalog v-if="catalogOpen" @close="closeCatalog" />
    <WorkflowDocument
      v-if="detail"
      :key="[detail.instanceId, detail.taskId].join(':')"
      ref="reader"
      :instance-id="detail.instanceId"
      :task-id="detail.taskId"
      @close="closeDocument"
      @changed="list?.refresh()"
    >
      <template #header-action
        ><DeliveryLog compact :instance-id="detail.instanceId"
      /></template>
    </WorkflowDocument>
  </div>
</template>
<style scoped>
.workflow-workbench {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

.workbench-header {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  padding: 6px 16px;
}

.workbench-header :deep(.el-tabs) {
  flex: 1 1 260px;
  min-width: 0;
}

.workbench-header :deep(.el-tabs__header) {
  margin: 0;
}

.workbench-header :deep(.el-tabs__nav-wrap::after) {
  background: transparent;
}

.workbench-body {
  flex: 1;
  min-height: 0;
}
</style>
