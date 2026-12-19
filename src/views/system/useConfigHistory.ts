import { ref, watch, type Ref } from "vue";
import { api } from "@/api/client";

// 列表与预览分别取消，关闭、换页和重置均丢弃上一轮数据。
export function useConfigHistory(
  selected: Readonly<Ref<string>>,
  fail: (reason: unknown) => void
) {
  const histories = ref<
      { key: string; version: number; date: string; user: string }[]
    >([]),
    historyOpen = ref(false),
    historyPage = ref(1),
    historyTotal = ref(0),
    historyPreview = ref("");
  let list: AbortController | undefined, preview: AbortController | undefined;
  function cancel() {
    list?.abort();
    preview?.abort();
    historyPreview.value = "";
    histories.value = [];
  }
  function resetHistory() {
    cancel();
    historyOpen.value = false;
    historyPage.value = 1;
    historyTotal.value = 0;
  }
  watch(
    historyOpen,
    open => {
      if (!open) cancel();
    },
    { flush: "sync" }
  );
  async function loadHistory() {
    cancel();
    if (!historyOpen.value || !selected.value) return;
    const request = (list = new AbortController());
    try {
      const { data } = await api.systemPageConfigHistory(
        {
          body: { resource: selected.value, page: historyPage.value, size: 20 }
        },
        { signal: request.signal }
      );
      if (request.signal.aborted) return;
      histories.value = data.list.map(item => ({
        key: String(item.id),
        version: Number(item.configVersion),
        user: String(item.createdBy ?? "—"),
        date: String(item.createdAt ?? "")
      }));
      historyTotal.value = Number(data.total) || 0;
    } catch (reason) {
      if (!request.signal.aborted) fail(reason);
    }
  }
  async function previewHistory(id: string) {
    preview?.abort();
    historyPreview.value = "";
    const request = (preview = new AbortController());
    try {
      const result = await api.systemPageConfigHistoryInfo(
        { body: { resource: selected.value, historyId: id } },
        { signal: request.signal }
      );
      if (!request.signal.aborted)
        historyPreview.value = JSON.stringify(result.data, null, 2);
    } catch (reason) {
      if (!request.signal.aborted) fail(reason);
    }
  }
  return {
    histories,
    historyOpen,
    historyPage,
    historyTotal,
    historyPreview,
    resetHistory,
    loadHistory,
    previewHistory
  };
}
