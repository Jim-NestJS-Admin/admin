import {
  onBeforeUnmount,
  watch,
  provide,
  inject,
  reactive,
  readonly,
  type InjectionKey
} from "vue";
import { useEventListener, useIntervalFn } from "@vueuse/core";
import { api } from "@/api/client";
import { RequestFailure } from "@/utils/http";
import {
  retryRealtimeTicket,
  watchRealtimeHandshake
} from "@/platform/policy.mjs";
import { useUserStoreHook } from "@/store/modules/user";
import { useWorkflowCounts } from "@/store/modules/workflow-counts";
import { onSessionReset } from "@/platform/lifecycle";

interface Connection {
  phase: "checking" | "disabled" | "connecting" | "connected" | "disconnected";
  connectionId: string;
  lastHeartbeat: number | null;
}
const connectionKey: InjectionKey<Readonly<Connection>> = Symbol("realtime");
export function useRealtimeConnection() {
  const state = inject(connectionKey);
  if (!state) throw new Error("实时通信需要后台布局");
  return state;
}
export function useRealtime() {
  const state = reactive<Connection>({
    phase: "checking",
    connectionId: "",
    lastHeartbeat: null
  });
  provide(connectionKey, readonly(state));
  function clear(phase: Connection["phase"]) {
    state.phase = phase;
    state.connectionId = "";
    state.lastHeartbeat = null;
  }
  const user = useUserStoreHook(),
    counts = useWorkflowCounts();
  let request: AbortController | undefined, socket: WebSocket | undefined;
  let retryTimer: ReturnType<typeof setTimeout> | undefined;
  let messages = false,
    approvals = false,
    retryAt = 0,
    delay = 3000;
  function stop() {
    clearTimeout(retryTimer);
    request?.abort();
    request = undefined;
    const previous = socket;
    socket = undefined;
    previous?.close();
    clear("disconnected");
    messages = approvals = false;
    retryAt = Infinity;
  }
  // 连接关闭和网关短暂不可用共用退避，每次重新申请一次性票据。
  function retry() {
    const wait = delay + Math.floor(Math.random() * 1000);
    retryAt = Date.now() + wait;
    clearTimeout(retryTimer);
    retryTimer = setTimeout(() => {
      if (!document.hidden) void connect();
    }, wait);
    delay = Math.min(60000, delay * 2);
  }
  async function connect() {
    if (
      !user.isAuthenticated ||
      user.transitioning ||
      socket ||
      request ||
      Date.now() < retryAt
    )
      return;
    const controller = new AbortController();
    request = controller;
    try {
      const { data } = await api.realtimeTicket(
        {},
        {
          signal: controller.signal,
          headers: { "Idempotency-Key": crypto.randomUUID() }
        }
      );
      if (controller.signal.aborted) return;
      if (!data.ticket) {
        clear("disabled");
        retryAt = Date.now() + 60000;
        return;
      }
      const url = new URL("/admin/realtime/ws", location.origin);
      url.protocol = location.protocol === "https:" ? "wss:" : "ws:";
      state.phase = "connecting";
      const ws = new WebSocket(url);
      socket = ws;
      watchRealtimeHandshake(ws);
      ws.onopen = () => {
        if (ws === socket) ws.send(data.ticket);
      };
      ws.onmessage = event => {
        if (ws !== socket) return;
        if (event.data === "ready") {
          state.phase = "connected";
          state.connectionId = data.connectionId;
          messages = data.messages;
          approvals = data.approvals;
          delay = 3000;
          counts.refresh();
          window.dispatchEvent(new Event("delivery-refresh"));
        } else if (event.data === "heartbeat") {
          state.lastHeartbeat = Date.now();
        } else if (
          typeof event.data === "string" &&
          event.data.startsWith("test:")
        ) {
          window.dispatchEvent(
            new CustomEvent("realtime-test-received", {
              detail: event.data.slice(5)
            })
          );
        } else if (event.data === "counts") {
          if (messages) void counts.refreshUnread();
          if (approvals) void counts.refreshPending();
        } else if (event.data === "tasks")
          window.dispatchEvent(new Event("task-refresh"));
      };
      ws.onclose = () => {
        if (ws !== socket) return;
        socket = undefined;
        clear("disconnected");
        messages = approvals = false;
        if (data.reconnect) retry();
        else retryAt = Infinity;
      };
    } catch (error) {
      if (!controller.signal.aborted) {
        clear("disconnected");
        if (
          error instanceof RequestFailure &&
          retryRealtimeTicket(error.failure)
        )
          retry();
        else retryAt = Date.now() + 60000;
      }
    } finally {
      if (request === controller) request = undefined;
    }
  }
  function reset() {
    stop();
    state.phase = "checking";
    retryAt = 0;
    delay = 3000;
    if (user.isAuthenticated && !user.transitioning) {
      counts.refresh();
      void connect();
    }
  }
  watch(
    () => [user.epoch, user.userId, user.organizationId, user.transitioning],
    reset,
    { immediate: true }
  );
  useEventListener(window, "realtime-change", reset);
  useEventListener(window, "focus", () => {
    counts.refresh();
    void connect();
  });
  useIntervalFn(() => {
    if (document.hidden) return;
    void connect();
    if (!messages) void counts.refreshUnread();
    if (!approvals) void counts.refreshPending();
  }, 15000);
  // 丢失推送时也能校准角标。
  useIntervalFn(() => {
    if (!document.hidden && (messages || approvals)) counts.refresh();
  }, 120000);
  onBeforeUnmount(onSessionReset(stop));
  onBeforeUnmount(stop);
}
