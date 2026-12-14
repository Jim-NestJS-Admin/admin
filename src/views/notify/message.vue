<script setup lang="ts">
import { computed, defineAsyncComponent, ref, onBeforeUnmount } from "vue";
import {
  useRoute,
  useRouter,
  onBeforeRouteLeave,
  onBeforeRouteUpdate
} from "vue-router";
import { useI18n } from "vue-i18n";
import { useElementSize } from "@vueuse/core";
import { useFillHeight } from "@/components/Crud/useFillHeight";
import Inbox from "~icons/ri/inbox-2-line";
import Unread from "~icons/ri/mail-unread-line";
import Pending from "~icons/ri/time-line";
import Sent from "~icons/ri/send-plane-line";
import Done from "~icons/ri/checkbox-circle-line";
import Copy from "~icons/ri/file-copy-line";
import Draft from "~icons/ri/draft-line";
import Bell from "~icons/ri/notification-3-line";
import Shield from "~icons/ri/shield-check-line";
import Reminder from "~icons/ri/alarm-line";
import Result from "~icons/ri/file-list-3-line";
import Add from "~icons/ri/add-line";
import { approvalPort } from "../workflow/approval-port";
import type { ApprovalFolder } from "../workflow/approval-list";
import ApprovalInbox from "./ApprovalInbox.vue";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { useUserStoreHook } from "@/store/modules/user";
import { useWorkflowCounts } from "@/store/modules/workflow-counts";
import { onSessionReset } from "@/platform/lifecycle";
import { type MailFolder, type InboxItem, type InboxSource } from "./inbox";
import InboxPanel from "./InboxPanel.vue";

const ApplicationCatalog = defineAsyncComponent(
  () => import("../workflow/ApplicationCatalog.vue")
);
const ApplicationDrafts = defineAsyncComponent(
  () => import("../workflow/ApplicationDrafts.vue")
);
const WorkflowDocument = defineAsyncComponent(
  () => import("../workflow/WorkflowDocument.vue")
);
const router = useRouter();
const route = useRoute();
const user = useUserStoreHook();
const counts = useWorkflowCounts();
const { t } = useI18n();
const root = ref<HTMLElement>();
const height = useFillHeight(root);
const { width } = useElementSize(root);
const compact = computed(() => width.value < 950 || height.value < 520);
const catalog = ref(false);
const approval = ref<InstanceType<typeof ApprovalInbox>>();
const drawer = ref<InstanceType<typeof WorkflowDocument>>();
const canLeave = () =>
  approval.value?.canLeave() ?? drawer.value?.canLeave() ?? true;
onBeforeRouteLeave(canLeave);
onBeforeRouteUpdate(canLeave);
const canApply = computed(() =>
  user.permissions.includes(permission("workflowInstanceStart"))
);
const canView = computed(() =>
  user.permissions.includes(permission("workflowInstanceDocument"))
);
const canTaskInfo = computed(() =>
  user.permissions.includes(permission("workflowTaskInfo"))
);
const pending = computed(() => counts.pendingByPath["/workflow/instance"]);
type Folder = MailFolder | "unread" | ApprovalFolder | "drafts";
interface Entry {
  key: Folder;
  label: string;
  icon: typeof Inbox;
  count?: number;
}
const groups = computed(() => {
  const tasks = user.permissions.includes(permission("workflowTaskPage"));
  const mine = user.permissions.includes(permission("workflowInstancePage"));
  const flow: Entry[] = [];
  if (tasks)
    flow.push({
      key: "pending",
      label: "workflow.tabs.pending",
      icon: Pending,
      count: pending.value
    });
  if (mine) flow.push({ key: "mine", label: "workflow.tabs.mine", icon: Sent });
  if (tasks)
    flow.push(
      { key: "processed", label: "workflow.tabs.processed", icon: Done },
      { key: "copy", label: "workflow.tabs.copy", icon: Copy }
    );
  if (canApply.value)
    flow.push({
      key: "drafts",
      label: "workflow.applicationDrafts",
      icon: Draft
    });
  const sections: { title: string; items: Entry[] }[] = [
    {
      title: "notifications.mailbox",
      items: [
        { key: "all", label: "notifications.allMail", icon: Inbox },
        {
          key: "unread",
          label: "notifications.unreadMail",
          icon: Unread,
          count: counts.unread
        }
      ]
    },
    { title: "notifications.approvals", items: flow },
    {
      title: "status.pureNotify",
      items: [
        { key: "todo", label: "notifications.reminders", icon: Reminder },
        { key: "message", label: "notifications.workflowNews", icon: Result },
        { key: "notice", label: "notifications.system", icon: Bell },
        { key: "security", label: "notifications.security", icon: Shield }
      ]
    }
  ];
  return sections.filter(group => group.items.length);
});
const current = computed(() => {
  const list = groups.value.flatMap(group => group.items);
  return list.find(item => item.key === route.query.tab) ?? list[0];
});
const folder = computed(() => current.value.key);
const flow = computed(() => {
  const key = folder.value;
  if (
    key === "pending" ||
    key === "mine" ||
    key === "processed" ||
    key === "copy"
  )
    return key;
  return undefined;
});
const mail = computed<MailFolder>(() => {
  const key = folder.value;
  return key === "message" ||
    key === "todo" ||
    key === "notice" ||
    key === "security"
    ? key
    : "all";
});
const unreadOnly = computed(
  () => folder.value === "unread" || route.query.unread === "1"
);
function navigate(key: Folder, unread = false) {
  const tab = key === "all" && unread ? "unread" : key;
  void router.replace({
    query: {
      ...(tab === "all" ? {} : { tab }),
      ...(unread && tab !== "unread" ? { unread: "1" } : {})
    }
  });
}
const port = computed(() =>
  flow.value ? approvalPort(flow.value, user.userId) : undefined
);
const canRead = computed(() =>
  user.permissions.includes(permission("notifyMessageRead"))
);
const canRunInfo = computed(() =>
  user.permissions.includes(permission("taskRunPage"))
);
const document = ref<{ instanceId: string; taskId?: string }>();
const panel = ref<InstanceType<typeof InboxPanel>>();
const source: InboxSource = {
  async page(body, signal) {
    return (await api.notifyMessagePage({ body }, { signal })).data;
  },
  async info(id, signal) {
    return (await api.notifyMessageInfo({ body: { id } }, { signal })).data;
  },
  async read(id, signal, key) {
    const config = { signal, headers: { "Idempotency-Key": key } };
    if (id === null) await api.notifyMessageReadAll({}, config);
    else await api.notifyMessageRead({ body: { id } }, config);
    if (!signal.aborted) await counts.refreshUnread();
  }
};
function follow(item: InboxItem) {
  if (!canRead.value) return;
  const target = item.destination;
  if (target?.kind === "mcp") {
    void router.push({
      path: "/automation/confirm",
      query: { operation: target.instanceId }
    });
  } else if (target && canView.value && (!target.taskId || canTaskInfo.value))
    document.value = target;
  else if (item.event === "task.failed" && canRunInfo.value)
    void router.push("/task/run");
}
const stop = onSessionReset(() => {
  catalog.value = false;
  document.value = undefined;
});
onBeforeUnmount(stop);
</script>

<template>
  <div
    ref="root"
    class="notification-center"
    :style="{ height: height + 'px' }"
    :class="{ compact, dense: !compact && height < 636 }"
  >
    <nav :aria-label="t('notifications.inbox')">
      <el-select
        v-if="compact"
        :model-value="folder"
        :aria-label="t('notifications.category')"
        @change="navigate($event)"
      >
        <el-option-group
          v-for="group in groups"
          :key="group.title"
          :label="t(group.title)"
        >
          <el-option
            v-for="item in group.items"
            :key="item.key"
            :value="item.key"
            :label="t(item.label) + (item.count ? ' (' + item.count + ')' : '')"
          />
        </el-option-group>
      </el-select>
      <el-button
        v-if="canApply"
        type="primary"
        :icon="Add"
        @click="catalog = true"
        >{{ t("workflow.startApplication") }}</el-button
      >
      <template v-if="!compact">
        <section v-for="group in groups" :key="group.title">
          <h3>{{ t(group.title) }}</h3>
          <button
            v-for="item in group.items"
            :key="item.key"
            type="button"
            :aria-current="folder === item.key ? 'page' : undefined"
            @click="navigate(item.key)"
          >
            <component :is="item.icon" aria-hidden="true" />
            <span>{{ t(item.label) }}</span>
            <strong v-if="item.count" :title="String(item.count)">{{
              item.count > 99 ? "99+" : item.count
            }}</strong>
          </button>
        </section>
      </template>
    </nav>
    <div class="content-pane">
      <ApprovalInbox
        v-if="flow && port"
        :key="flow"
        ref="approval"
        :folder="flow"
        :port="port"
        :pending="pending"
        :can-open="canView && (flow === 'mine' || canTaskInfo)"
      />
      <ApplicationDrafts v-else-if="folder === 'drafts' && canApply" from-inbox>
        <template #toolbar
          ><h2>{{ t("workflow.applicationDrafts") }}</h2></template
        >
      </ApplicationDrafts>
      <InboxPanel
        v-else
        ref="panel"
        :source="source"
        :tab="mail"
        :folder-label="t(current.label)"
        :unread-filter="unreadOnly"
        :can-read="canRead"
        :can-open-approval="canView"
        :can-task-info="canTaskInfo"
        :can-run-info="canRunInfo"
        :unread="counts.unread"
        @unread-filter="navigate(mail, $event)"
        @follow="follow"
      />
    </div>
    <ApplicationCatalog
      v-if="catalog && canApply"
      from-inbox
      @close="catalog = false"
    />
    <WorkflowDocument
      v-if="document && canView"
      ref="drawer"
      :instance-id="document.instanceId"
      :task-id="document.taskId"
      @close="document = undefined"
      @changed="panel?.refresh()"
    />
  </div>
</template>
<style scoped lang="scss">
.notification-center {
  display: flex;
  min-width: 0;
  overflow: hidden;
  font-size: 14px;
  color: var(--el-text-color-primary);
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 10px;
}

nav {
  flex: 0 0 188px;
  padding: 16px 12px;
  overflow: auto;
  scrollbar-width: thin;
  background: var(--el-fill-color-lighter);
  border-inline-end: 1px solid var(--el-border-color-lighter);

  .el-button {
    width: 100%;
    border-radius: 7px;
  }

  section + section {
    padding-top: 4px;
    margin-top: 12px;
    border-top: 1px solid var(--el-border-color-lighter);
  }

  h3 {
    margin: 14px 10px 6px;
    font-size: 12px;
    font-weight: 500;
    color: var(--el-text-color-regular);
  }

  button:not(.el-button) {
    display: flex;
    gap: 10px;
    align-items: center;
    width: 100%;
    min-height: 38px;
    padding: 8px 10px;
    font: inherit;
    color: var(--el-text-color-regular);
    text-align: start;
    cursor: pointer;
    background: none;
    border: 0;
    border-radius: 7px;

    &:hover {
      background: var(--el-fill-color);
    }

    &[aria-current="page"] {
      font-weight: 600;
      color: var(--nav-tab-text);
      background: var(--nav-tab-bg);
    }

    &:focus-visible {
      outline: 2px solid var(--el-color-primary);
    }
  }

  svg {
    flex: none;
    font-size: 17px;
  }

  strong {
    padding: 1px 6px;
    margin-inline-start: auto;
    font-size: 12px;
    font-weight: 600;
    color: var(--nav-tab-text);
    background: var(--nav-tab-bg);
    border-radius: 10px;
  }
}

.dense nav {
  padding-block: 10px;

  section + section {
    padding-top: 0;
    margin-top: 6px;
  }

  h3 {
    margin-block: 8px 3px;
    line-height: 17px;
  }

  button:not(.el-button) {
    min-height: 32px;
    padding-block: 5px;
  }
}

.content-pane {
  flex: 1;
  min-width: 0;
  min-height: 0;

  .inbox {
    border: 0;
    border-radius: 0;
  }

  .application-drafts {
    height: 100%;
    border: 0;
  }

  h2 {
    font-size: 17px;
    font-weight: 600;
  }
}

.compact {
  flex-direction: column;

  nav {
    display: flex;
    flex: none;
    gap: 10px;
    align-items: center;
    padding: 10px 14px;
    border: 0;
    border-bottom: 1px solid var(--el-border-color-lighter);
  }

  .el-select {
    min-width: 0;
    max-width: 320px;
  }

  .el-button {
    width: auto;
    margin-inline-start: auto;
  }
}
</style>
