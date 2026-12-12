import { useEventListener, useIntervalFn } from "@vueuse/core";
import { onActivated, onDeactivated } from "vue";
export function useTaskRefresh(refresh: () => unknown) {
  let active = true;
  onActivated(() => {
    active = true;
  });
  onDeactivated(() => {
    active = false;
  });
  const load = () => {
    if (active && !document.hidden) void refresh();
  };
  useEventListener(window, "task-refresh", load);
  useIntervalFn(load, 15000);
}
