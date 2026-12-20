<script setup lang="ts">
import { computed, ref, watch, onBeforeUnmount, nextTick } from "vue";
import { perm as vPerm } from "@/directives/perm";
import { useEventListener, onClickOutside } from "@vueuse/core";
import { useI18n } from "vue-i18n";
import { api, type OperationResponse } from "@/api/client";
import { useRequestScope } from "@/platform/useRequestScope";
import { onSessionReset } from "@/platform/lifecycle";
import { permission } from "@/platform/system/resources";
import { useUserStoreHook } from "@/store/modules/user";
import Truck from "~icons/ri/send-plane-line";
const props = defineProps<{
  id?: string;
  instanceId?: string;
  compact?: boolean;
}>();
const { run, busy, error, reset } = useRequestScope();
const user = useUserStoreHook();
const visible = ref(false);
const allowed = computed(
  () =>
    user.permissions.includes(permission("notifyMessageInfo")) &&
    (!!props.id ||
      (!!props.instanceId &&
        user.permissions.includes(permission("notifyMessagePage"))))
);
const canReview = computed(
  () =>
    allowed.value &&
    user.permissions.includes(permission("notifyMessageReviewDelivery"))
);
const { t, locale } = useI18n();
type Row = OperationResponse<"notifyMessageDeliveries">["data"]["rows"][number];
const rows = ref<Row[]>([]);
const message = ref("");
const resolution = ref<{
  id: string;
  deliveryId: string;
  version: number;
  resolution: "received" | "missing" | "stop";
}>();
const panel = ref<HTMLElement>();
const trigger = ref<HTMLElement>();
function clear() {
  reset();
  rows.value = [];
  message.value = "";
  resolution.value = undefined;
}
function close() {
  visible.value = false;
  clear();
}
function dismiss(event: KeyboardEvent) {
  if (!visible.value) return;
  event.stopPropagation();
  close();
  trigger.value?.querySelector("button")?.focus();
}
watch(
  () => [
    props.id,
    props.instanceId,
    user.userId,
    user.organizationId,
    user.epoch,
    user.authVersion,
    allowed.value,
    canReview.value
  ],
  close,
  { flush: "sync" }
);
const off = onSessionReset(close);
onBeforeUnmount(() => {
  off();
});
async function load() {
  if (!visible.value || !allowed.value) return;
  clear();
  const result = await run(async signal => {
    const id =
      props.id ??
      (
        await api.notifyMessagePage(
          { body: { page: 1, size: 20, eq: { instanceId: props.instanceId } } },
          { signal }
        )
      ).data.list.find(m => !m.event.startsWith("mcp."))?.id;
    if (!id || signal.aborted) return;
    return {
      id,
      rows: (await api.notifyMessageDeliveries({ body: { id } }, { signal }))
        .data.rows
    };
  });
  if (result) {
    message.value = result.id;
    rows.value = result.rows;
  }
}
let channel: BroadcastChannel | undefined;
function refresh() {
  if (!busy.value || !resolution.value) void load();
}
function toggle() {
  if (visible.value) return close();
  visible.value = true;
  void load();
}
watch(visible, (open, _, cleanup) => {
  if (!open) return;
  if (typeof BroadcastChannel !== "undefined") {
    channel = new BroadcastChannel("jim-delivery");
    channel.onmessage = refresh;
  }
  const stop = onClickOutside(panel, close, { ignore: [trigger] });
  const listeners = ["online", "focus", "delivery-refresh"].map(event =>
    useEventListener(window, event, refresh)
  );
  cleanup(() => {
    stop();
    listeners.forEach(remove => remove());
    channel?.close();
    channel = undefined;
  });
});
function choose(row: Row, action: "received" | "missing" | "stop") {
  if (!canReview.value || !row.deliveryId) return;
  resolution.value = {
    id: message.value,
    deliveryId: row.deliveryId,
    version: row.version,
    resolution: action
  };
  void nextTick(() =>
    panel.value?.querySelector<HTMLButtonElement>(".cancel")?.focus()
  );
}
async function submit() {
  const body = resolution.value;
  if (!body || !canReview.value || busy.value) return;
  const saved = await run((signal, key) =>
    api.notifyMessageReviewDelivery(
      { body },
      { signal, headers: { "Idempotency-Key": key(body) } }
    )
  );
  if (!visible.value || resolution.value !== body) return;
  const failure = error.value;
  if (saved) {
    channel?.postMessage("refresh");
    window.dispatchEvent(new Event("delivery-refresh"));
  } else {
    await load();
    if (visible.value && failure) error.value = failure;
  }
  await nextTick();
  panel.value?.focus();
}
</script>
<template>
  <div v-if="allowed" ref="trigger" :class="{ 'delivery-log': !compact }">
    <el-popover
      trigger="click"
      width="min(330px,85vw)"
      placement="bottom-start"
      :visible="visible"
    >
      <template #reference
        ><el-button
          text
          :icon="Truck"
          :circle="compact"
          :title="t('workflow.deliveryLog')"
          :aria-label="t('workflow.deliveryLog')"
          @click="toggle"
          @keydown.esc="dismiss"
          ><template v-if="!compact">{{
            t("workflow.deliveryLog")
          }}</template></el-button
        ></template
      >
      <div
        ref="panel"
        class="delivery-panel"
        tabindex="-1"
        aria-live="polite"
        @keydown.esc="dismiss"
      >
        <el-alert v-if="error" type="error" :closable="false" :title="error" />
        <small v-if="!busy && !error && instanceId">{{
          t(
            rows.length
              ? "workflow.deliveryReview.latest"
              : "workflow.deliveryReview.empty"
          )
        }}</small>
        <div v-for="row in rows" :key="row.channel" class="delivery">
          <strong>{{
            row.channel === "inbox"
              ? t("workflow.viaInbox")
              : row.channel === "wecom"
                ? t("workflow.viaWecom")
                : row.channel
          }}</strong>
          <span>{{ t("workflow.deliveryState." + row.status) }}</span>
          <small v-if="row.channel !== 'inbox'">{{
            t("workflow.attempts", { count: row.attempts })
          }}</small>
          <small v-if="row.retryAt"
            >{{ t("workflow.retryAt") }}
            {{ new Date(row.retryAt).toLocaleString(locale) }}</small
          >
          <template
            v-if="
              canReview &&
              row.deliveryId &&
              ['review', 'unsent', 'rejected'].includes(row.status)
            "
          >
            <template v-if="resolution?.deliveryId === row.deliveryId">
              <strong>{{
                t("workflow.deliveryReview." + resolution.resolution)
              }}</strong>
              <small v-if="resolution.resolution === 'missing'">{{
                t("workflow.deliveryReview.retry")
              }}</small>
              <el-button
                class="cancel"
                :disabled="busy"
                @click="resolution = undefined"
                >{{ t("workflow.deliveryReview.cancel") }}</el-button
              >
              <el-button
                v-perm="permission('notifyMessageReviewDelivery')"
                type="primary"
                :loading="busy"
                @click="submit"
                >{{ t("workflow.deliveryReview.confirm") }}</el-button
              >
            </template>
            <template v-else>
              <el-button
                v-if="row.status === 'review'"
                v-perm="permission('notifyMessageReviewDelivery')"
                @click="choose(row, 'received')"
                >{{ t("workflow.deliveryReview.received") }}</el-button
              >
              <el-button
                v-perm="permission('notifyMessageReviewDelivery')"
                @click="choose(row, 'missing')"
                >{{ t("workflow.deliveryReview.missing") }}</el-button
              >
              <el-button
                v-perm="permission('notifyMessageReviewDelivery')"
                @click="choose(row, 'stop')"
                >{{ t("workflow.deliveryReview.stop") }}</el-button
              >
            </template>
          </template>
        </div>
      </div>
    </el-popover>
  </div>
</template>
<style scoped>
.delivery-panel {
  max-height: 60vh;
  overflow: auto;
  overflow-wrap: anywhere;
}

.delivery .el-button {
  height: auto;
  padding-block: 9px;
  margin: 0;
  white-space: normal;
}

.delivery-log {
  margin-top: 18px;
}

.delivery {
  display: grid;
  gap: 4px;
  padding: 8px;
}

.delivery + .delivery {
  border-top: 1px solid var(--el-border-color-lighter);
}

small {
  color: var(--el-text-color-secondary);
}
</style>
