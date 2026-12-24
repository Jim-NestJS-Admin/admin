import { ref, onBeforeUnmount, onDeactivated } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { api } from "@/api/client";
import { hasPerms } from "@/utils/auth";
import { permission } from "@/platform/system/resources";
import { onSessionReset } from "@/platform/lifecycle";
import { useUserStoreHook } from "@/store/modules/user";
import { defaultCell } from "@/components/Crud/model.mjs";
import type { CrudRecord } from "@/components/Crud/types";
import type { ViewerItem } from "@/components/JimFileViewer/model";
import { downloadTarget } from "./stream-download";
import { canPreviewSize, previewType } from "./model";

export function scope() {
  const user = useUserStoreHook();
  return JSON.stringify([user.tenant?.id, user.organizationId, user.userId]);
}
export function category(item: ViewerItem) {
  const kind = canPreviewSize(item.bytes) && previewType(item.mime, true);
  return kind === "office" || kind === "pdf"
    ? "document"
    : kind === "video" || kind === "audio"
      ? "media"
      : kind;
}
export function locationFor(id: string) {
  return { name: "FilePreview", params: { id } };
}
export function describe(row: CrudRecord): ViewerItem {
  const value = (key: string) => {
    const c = defaultCell(row, key);
    return ["visible", "readonly"].includes(c.state) ? c.display : undefined;
  };
  return {
    id: String(row.id),
    name: String(value("name") ?? "—"),
    mime: String(value("mime") ?? ""),
    bytes: Number(value("bytes"))
  };
}
export function load(item: ViewerItem, signal: AbortSignal) {
  return api.fileAssetDownload(
    { body: { id: item.id } },
    { signal, timeout: 1800000 }
  );
}
export function useDownload() {
  const { t } = useI18n();
  const pending = ref("");
  let downloadRequest: AbortController | undefined;
  function cancel() {
    downloadRequest?.abort();
    pending.value = "";
  }
  const stop = onSessionReset(cancel);
  onDeactivated(cancel);
  onBeforeUnmount(() => {
    stop();
    cancel();
  });
  async function download({ id, name, bytes }: ViewerItem, cached?: Blob) {
    if (!hasPerms(permission("fileAssetDownload"))) return;
    downloadRequest?.abort();
    const controller = (downloadRequest = new AbortController());
    const { signal } = controller;
    pending.value = id;
    try {
      const adapter = cached
        ? undefined
        : await downloadTarget(name, bytes, signal);
      if (signal.aborted) return;
      const data =
        cached ??
        (await api.fileAssetDownload(
          { body: { id } },
          { signal, timeout: 1800000, ...(adapter ? { adapter } : {}) }
        ));
      if (signal.aborted || adapter) return;
      const link = document.createElement("a");
      const url = URL.createObjectURL(data);
      link.href = url;
      link.download = name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      if (!signal.aborted) ElMessage.error(t("crud.requestFailed"));
    } finally {
      if (!signal.aborted) pending.value = "";
    }
  }
  return { pending, download };
}
