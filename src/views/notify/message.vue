<script setup lang="ts">
import { computed, defineAsyncComponent, ref, onBeforeUnmount } from "vue";
import { useRoute, useRouter } from "vue-router";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { useUserStoreHook } from "@/store/modules/user";
import { useWorkflowCounts } from "@/store/modules/workflow-counts";
import { onSessionReset } from "@/platform/lifecycle";
import { inboxTabs, type InboxItem, type InboxSource } from "./inbox";
import InboxPanel from "./InboxPanel.vue";

const WorkflowDocument = defineAsyncComponent(
  () => import("../workflow/WorkflowDocument.vue")
);
const router = useRouter();
const route = useRoute();
const user = useUserStoreHook();
const counts = useWorkflowCounts();
const tab = computed(
  () => inboxTabs.find(item => item.key === route.query.tab)?.key ?? "all"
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
  } else if (target) document.value = target;
  else if (item.event === "task.failed" && canRunInfo.value)
    void router.push("/task/run");
}
const stop = onSessionReset(() => {
  document.value = undefined;
});
onBeforeUnmount(stop);
</script>

<template>
  <div class="notification-center">
    <InboxPanel
      ref="panel"
      :source="source"
      :tab="tab"
      :can-read="canRead"
      :can-run-info="canRunInfo"
      :unread="counts.unread"
      @tab="key => router.replace({ query: key === 'all' ? {} : { tab: key } })"
      @follow="follow"
    />
    <WorkflowDocument
      v-if="document"
      :instance-id="document.instanceId"
      :task-id="document.taskId"
      @close="document = undefined"
      @changed="panel?.refresh()"
    />
  </div>
</template>
