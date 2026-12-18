import { computed } from "vue";
import type { useCrud } from "./useCrud";
import type { CrudRecord, CrudCell } from "./types";
export function useCrudDetails(
  { editor, schema }: Pick<ReturnType<typeof useCrud>, "editor" | "schema">,
  readCell: (row: CrudRecord, field: string) => CrudCell
) {
  return computed(() => {
    const record = editor.record,
      current = schema.value;
    if (!editor.readOnly || !record || !current) return [];
    const typeOf = (field: string, component?: string) =>
      current.columns.find(column => column.field === field)?.type ??
      (component === "switch"
        ? "boolean"
        : component === "date" || component === "datetime"
          ? component
          : undefined);
    const items: {
      field: string;
      label: string;
      dict?: string;
      type?: string;
      wide: boolean;
    }[] = [];
    const seen = new Set<string>();
    for (const item of current.form) {
      if (readCell(record, item.field).state === "hidden") continue;
      seen.add(item.field);
      items.push({
        field: item.field,
        label: item.label,
        dict: item.dict,
        type: typeOf(item.field, item.component),
        wide: item.component === "textarea"
      });
    }
    for (const column of current.columns)
      if (
        !seen.has(column.field) &&
        readCell(record, column.field).state !== "hidden"
      )
        items.push({
          field: column.field,
          label: column.label,
          dict: column.dict,
          type: column.type,
          wide: false
        });
    return items;
  });
}
/** 头像等图片地址在详情里直接显示图片 */
export function imageUrl(value: unknown) {
  return typeof value === "string" &&
    /^(https?:\/\/|\/|data:image\/)/.test(value) &&
    /(^data:image\/|\.(png|jpe?g|gif|webp|svg)(\?.*)?$)/i.test(value)
    ? value
    : "";
}
