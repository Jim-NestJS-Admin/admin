import { onBeforeUnmount, ref } from "vue";
import { onSessionReset } from "@/platform/lifecycle";
import { RequestFailure } from "@/utils/http";

/** 所有弹窗错误留在弹窗；同一内容重试保留幂等键，切组织/登出清空。 */
export function useRequestScope() {
  const busy = ref(false),
    error = ref("");
  const pending = new Set<AbortController>();
  const keys = new Map<string, string>();
  const reset = () => {
    pending.forEach(c => c.abort());
    pending.clear();
    keys.clear();
    busy.value = false;
    error.value = "";
  };
  const stop = onSessionReset(reset);
  onBeforeUnmount(() => {
    stop();
    reset();
  });
  async function run<T>(
    fn: (signal: AbortSignal, key: (payload: unknown) => string) => Promise<T>
  ): Promise<T | undefined> {
    if (busy.value) return;
    const c = new AbortController();
    pending.add(c);
    busy.value = true;
    error.value = "";
    const key = (payload: unknown) => {
      const id = JSON.stringify(payload);
      if (!keys.has(id)) keys.set(id, crypto.randomUUID());
      return keys.get(id)!;
    };
    try {
      const result = await fn(c.signal, key);
      return c.signal.aborted ? undefined : result;
    } catch (reason) {
      if (!c.signal.aborted)
        error.value =
          reason instanceof RequestFailure
            ? reason.message
            : reason instanceof Error
              ? reason.message
              : "crud.requestFailed";
    } finally {
      pending.delete(c);
      if (!c.signal.aborted) busy.value = false;
    }
  }
  return { busy, error, run, reset };
}
