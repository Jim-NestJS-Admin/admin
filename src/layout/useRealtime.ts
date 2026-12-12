import { onBeforeUnmount, watch } from "vue";
import { useEventListener, useIntervalFn } from "@vueuse/core";
import { api } from "@/api/client";
import { useUserStoreHook } from "@/store/modules/user";
import { useWorkflowCounts } from "@/store/modules/workflow-counts";
import { onSessionReset } from "@/platform/lifecycle";

export function useRealtime() {
  const user = useUserStoreHook(),
    counts = useWorkflowCounts();
  let request: AbortController | undefined, socket: WebSocket | undefined;
  let messages = false,
    approvals = false,
    retryAt = 0,
    delay = 3000;
  function stop() {
    request?.abort();
    request = undefined;
    const previous = socket;
    socket = undefined;
    previous?.close();
    messages = approvals = false;
    retryAt = Infinity;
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
        retryAt = Date.now() + 60000;
        return;
      }
      const url = new URL("/admin/realtime/ws", location.origin);
      url.protocol = location.protocol === "https:" ? "wss:" : "ws:";
      const ws = new WebSocket(url);
      socket = ws;
      ws.onopen = () => {
        if (ws === socket) ws.send(data.ticket);
      };
      ws.onmessage = event => {
        if (ws !== socket) return;
        if (event.data === "ready") {
          messages = data.messages;
          approvals = data.approvals;
          delay = 3000;
          counts.refresh();
        } else if (event.data === "counts") {
          if (messages) void counts.refreshUnread();
          if (approvals) void counts.refreshPending();
        } else if (event.data === "tasks")
          window.dispatchEvent(new Event("task-refresh"));
      };
      ws.onclose = () => {
        if (ws !== socket) return;
        socket = undefined;
        messages = approvals = false;
        retryAt = data.reconnect ? Date.now() + delay : Infinity;
        delay = Math.min(60000, delay * 2);
      };
    } catch {
      if (!controller.signal.aborted) retryAt = Date.now() + 60000;
    } finally {
      if (request === controller) request = undefined;
    }
  }
  function reset() {
    stop();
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
