import type { components } from "@/api/schema";
type Column = components["schemas"]["ReferenceColumn"];

export function toggleFields(
  columns: Column[],
  selected: string[],
  key: string,
  checked: boolean
) {
  return columns
    .map(c => c.key)
    .filter(
      (field, i) =>
        i === 0 || (key === field ? checked : selected.includes(field))
    );
}

export function canSelect(fields: string[], cells: Record<string, string>) {
  return fields.length > 0 && fields.every(k => Object.hasOwn(cells, k));
}
