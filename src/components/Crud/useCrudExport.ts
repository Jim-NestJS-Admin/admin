import { ref, onBeforeUnmount } from "vue";
import type { CrudPort, CrudExportFormat } from "./types";
import type { useCrud } from "./useCrud";
import { onSessionReset } from "@/platform/lifecycle";
export function useCrudExport(
  {
    schema,
    query,
    error,
    visibleColumns
  }: Pick<
    ReturnType<typeof useCrud>,
    "schema" | "query" | "error" | "visibleColumns"
  >,
  props: { port: CrudPort }
) {
  const exporting = ref(false);
  let exportRequest: AbortController | undefined;
  const stopExport = onSessionReset(() => exportRequest?.abort());
  onBeforeUnmount(() => {
    stopExport();
    exportRequest?.abort();
  });
  /** 按当前查询条件和可见列（显示顺序）导出；文件名用「页面名_年月日_时分」 */
  async function exportRows(format: CrudExportFormat) {
    if (!props.port.export || exporting.value) return;
    exportRequest = new AbortController();
    const request = exportRequest;
    exporting.value = true;
    try {
      const file = await props.port.export(
        JSON.parse(JSON.stringify(query)),
        request.signal,
        {
          format,
          columns: visibleColumns.value
            .map(column => column.field)
            .filter((field): field is string => typeof field === "string")
        }
      );
      if (request.signal.aborted) return;
      const url = URL.createObjectURL(file),
        link = document.createElement("a");
      link.href = url;
      const title = (schema.value.label || schema.value.resource).replace(
        /[\\/:*?"<>|\s]+/g,
        "-"
      );
      const now = new Date(),
        pad = (value: number) => String(value).padStart(2, "0");
      const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}`;
      link.download = `${title}_${stamp}.${format}`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (reason) {
      if (!request.signal.aborted)
        error.value =
          reason instanceof Error ? reason.message : "crud.requestFailed";
    } finally {
      exporting.value = false;
    }
  }
  return { exporting, exportRows };
}
