<script setup lang="ts">
import {
  computed,
  ref,
  watch,
  onBeforeUnmount,
  onActivated,
  onDeactivated
} from "vue";
import { useI18n } from "vue-i18n";
import { useEventListener, useIntervalFn, useTimeoutFn } from "@vueuse/core";
import Refresh from "~icons/ri/refresh-line";
import Send from "~icons/ri/send-plane-line";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { useRealtimeConnection } from "@/layout/useRealtime";
import { onSessionReset } from "@/platform/lifecycle";
import { permission } from "@/platform/system/resources";

const props = defineProps<{ version?: number; saving: boolean }>();
const { t, locale } = useI18n();
const connection = useRealtimeConnection();
const status = ref<components["schemas"]["RealtimeStatus"]>();
const unavailable = ref(false);
const loading = ref(false);
let active = true,
  current: AbortController | undefined;
async function refresh() {
  if (!active || props.version === undefined) return;
  current?.abort();
  const c = new AbortController();
  current = c;
  loading.value = true;
  try {
    const response = await api.platformRealtimeStatus({}, { signal: c.signal });
    if (c.signal.aborted) return;
    status.value = response.data;
    unavailable.value = false;
  } catch {
    if (!c.signal.aborted) {
      status.value = undefined;
      unavailable.value = true;
    }
  } finally {
    if (!c.signal.aborted) loading.value = false;
  }
}
watch(() => [props.version, connection.phase], refresh, { immediate: true });
useIntervalFn(() => {
  if (!document.hidden && !loading.value) void refresh();
}, 10000);
const server = computed(() =>
  unavailable.value
    ? "unavailable"
    : !status.value
      ? "checking"
      : !status.value.running
        ? "stopped"
        : !status.value.subscribed
          ? "noSub"
          : "running"
);
const heartbeat = computed(() =>
  connection.lastHeartbeat
    ? new Intl.DateTimeFormat(locale.value, {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
      }).format(connection.lastHeartbeat)
    : connection.connectionId
      ? t("realtimePanel.waiting")
      : "—"
);
const ready = computed(
  () => server.value === "running" && !!connection.connectionId && !props.saving
);
const result = ref<"pending" | "received" | "failed" | "timeout">();
const elapsed = ref(0);
let pending:
  | { id: string; start: number; controller: AbortController }
  | undefined;
const timer = useTimeoutFn(() => finish("timeout"), 5000, { immediate: false });
function finish(value?: typeof result.value) {
  timer.stop();
  pending?.controller.abort();
  pending = undefined;
  result.value = value;
}
async function test() {
  if (!ready.value || pending) return;
  const id = crypto.randomUUID();
  const controller = new AbortController();
  pending = { id, start: performance.now(), controller };
  result.value = "pending";
  timer.start();
  try {
    const { data } = await api.platformRealtimeTest(
      { body: { connectionId: connection.connectionId, requestId: id } },
      { signal: controller.signal, headers: { "Idempotency-Key": id } }
    );
    if (pending?.id === id && !data.accepted) finish("failed");
  } catch {
    if (pending?.id === id) finish("failed");
  }
}
useEventListener(window, "realtime-test-received", (event: Event) => {
  if (!pending || (event as CustomEvent<string>).detail !== pending.id) return;
  elapsed.value = Math.round(performance.now() - pending.start);
  finish("received");
});
watch(
  () => connection.connectionId,
  () => finish()
);
function clean() {
  current?.abort();
  status.value = undefined;
  finish();
}
onBeforeUnmount(onSessionReset(clean));
onBeforeUnmount(clean);
onDeactivated(() => {
  active = false;
  clean();
});
onActivated(() => {
  if (!active) {
    active = true;
    void refresh();
  }
});
</script>
<template>
  <el-card shadow="never" class="panel">
    <div class="bar">
      <strong>{{ t("realtimePanel.title") }}</strong>
      <el-button
        :icon="Refresh"
        text
        :loading="loading"
        :aria-label="t('realtimePanel.reload')"
        :title="t('realtimePanel.reload')"
        @click="refresh"
      />
    </div>
    <dl class="metrics">
      <div>
        <dt>{{ t("realtimePanel.server") }}</dt>
        <dd><i :class="server" />{{ t("realtimePanel." + server) }}</dd>
      </div>
      <div>
        <dt>{{ t("realtimePanel.browser") }}</dt>
        <dd>
          <i :class="connection.phase" />{{
            t("realtimePanel." + connection.phase)
          }}
        </dd>
      </div>
      <div>
        <dt>{{ t("realtimePanel.count") }}</dt>
        <dd>
          {{ status?.connections ?? "—" }}
          <small>{{ t("realtimePanel.instance") }}</small>
        </dd>
      </div>
      <div>
        <dt>{{ t("realtimePanel.last") }}</dt>
        <dd>{{ heartbeat }}</dd>
      </div>
    </dl>
    <div class="actions">
      <el-button
        v-perm="permission('platformRealtimeTest')"
        type="primary"
        plain
        :icon="Send"
        :disabled="!ready || !!pending"
        :loading="result === 'pending'"
        @click="test"
        >{{ t("realtimePanel.send") }}</el-button
      >
      <span aria-live="polite" :class="result"
        >{{
          result
            ? t("realtimePanel." + result)
            : t("realtimePanel.description")
        }}<template v-if="result === 'received'">
          · {{ t("realtimePanel.duration", { ms: elapsed }) }}</template
        ></span
      >
    </div>
  </el-card>
</template>
<style scoped lang="scss">
.bar,
.actions,
dd {
  display: flex;
  gap: 10px;
  align-items: center;
}

.bar {
  justify-content: space-between;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 195px), 1fr));
  gap: 18px;
  margin: 16px 0 22px;
}

dt,
small,
.actions {
  font-size: 13px;
  font-weight: 400;
  color: var(--el-text-color-secondary);
}

dd {
  margin: 8px 0 0;
  font-size: 18px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--el-text-color-primary);
}

i {
  width: 9px;
  height: 9px;
  background: var(--el-text-color-placeholder);
  border-radius: 50%;
}

.running,
.connected {
  background: var(--el-color-success);
}

.connecting,
.checking {
  background: var(--el-color-primary);
}

.disconnected,
.unavailable,
.noSub {
  background: var(--el-color-warning);
}

.actions {
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--el-border-color-lighter);
}

.received {
  color: var(--el-color-success);
}

.failed,
.timeout {
  color: var(--el-color-danger);
}
</style>
