import { onBeforeUnmount, type Ref } from "vue";
import { onSessionReset } from "@/platform/lifecycle";
import { api } from "@/api/client";
import { useI18n } from "vue-i18n";
import { readSpec, type SpecDraft, type SpecError } from "./spec";
import { requestMessage } from "./request";
/** 身份重置或卸载后即使适配器忽略取消信号，也不再返回旧响应。 */
export function useSpecRequests(reset: () => void) {
  const requests = new Set<AbortController>();
  async function track<T>(work: (signal: AbortSignal) => Promise<T>) {
    const request = new AbortController();
    requests.add(request);
    try {
      const result = await work(request.signal);
      request.signal.throwIfAborted();
      return result;
    } finally {
      requests.delete(request);
    }
  }
  function abortAll() {
    requests.forEach(request => request.abort());
    requests.clear();
  }
  const stop = onSessionReset(() => {
    abortAll();
    reset();
  });
  onBeforeUnmount(() => {
    stop();
    abortAll();
  });
  return track;
}
export function useTableImport(
  track: ReturnType<typeof useSpecRequests>,
  picked: Ref<string[]>,
  draft: SpecDraft,
  specText: Readonly<Ref<string>>,
  busy: Ref<string>,
  error: Ref<string>,
  apply: (errors: SpecError[]) => void
) {
  const { t } = useI18n();
  return async function importTables() {
    if (busy.value || !picked.value.length) return;
    const initial = specText.value,
      selection = JSON.stringify(picked.value);
    const current = () =>
      selection === JSON.stringify(picked.value) && initial === specText.value;
    busy.value = "import";
    error.value = "";
    try {
      const response = await track(signal =>
        api.devCodegenImportSpec(
          { body: { tables: [...picked.value] } },
          { signal }
        )
      );
      if (!current()) return;
      Object.assign(draft, readSpec(response.data.spec));
      apply(response.data.errors ?? []);
    } catch (reason) {
      if (
        current() &&
        !(reason instanceof DOMException && reason.name === "AbortError")
      )
        error.value = requestMessage(reason, t);
    } finally {
      busy.value = "";
    }
  };
}
