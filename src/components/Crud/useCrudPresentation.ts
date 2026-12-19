import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { cellText, defaultCell } from "./model.mjs";
import type { useCrud } from "./useCrud";
import type { CrudRecord, CrudSchema, CrudCell } from "./types";

/** 普通表、虚拟表和详情共用同一次字段权限解析。 */
export function useCrudPresentation(
  {
    schema,
    selected,
    editor
  }: Pick<ReturnType<typeof useCrud>, "schema" | "selected" | "editor">,
  props: { cell?: (row: CrudRecord, field: string) => CrudCell }
) {
  const { t } = useI18n();
  const selectedIds = computed(() => new Set(selected.value));
  function rowClass({ row }: { row: CrudRecord }) {
    return selectedIds.value.has(String(row.id)) ? "crud-selected" : "";
  }
  function batchActionLabel(action: string) {
    const label = t(action);
    return selected.value.length
      ? t("crud.batchActionCount", {
          action: label,
          count: selected.value.length
        })
      : label;
  }
  function readCell(row: CrudRecord, field: string) {
    return (props.cell ?? defaultCell)(row, field);
  }
  function writable(item: CrudSchema["form"][number]): boolean {
    return (
      !editor.readOnly &&
      !!schema.value?.actions[editor.mode]?.writable.includes(item.field) &&
      (item.edit === "both" ||
        (item.edit === "add" && editor.mode === "add")) &&
      (!editor.record ||
        readCell(editor.record, item.field).state === "visible")
    );
  }
  function display(
    row: CrudRecord,
    column: { field: string; dict?: string; type?: string }
  ) {
    const cell = readCell(row, column.field);
    if (
      column.type === "boolean" &&
      cell.state === "visible" &&
      typeof cell.display === "boolean"
    )
      return t(cell.display ? "crud.booleanYes" : "crud.booleanNo");
    return cellText(
      cell,
      column.dict ? schema.value?.dictionaries[column.dict] : undefined,
      column.type
    );
  }
  function columnAlign(column: { type?: string }) {
    return ["boolean", "datetime", "date", "number"].includes(column.type ?? "")
      ? "center"
      : "left";
  }
  return {
    rowClass,
    batchActionLabel,
    readCell,
    writable,
    display,
    columnAlign
  };
}
