import type { Field } from "./model";
export type Column = NonNullable<Field["columns"]>[number];
export type Line = Record<string, string | number | null>;

export function lineCents(row: Line, columns: Column[]) {
  const q = columns.find(c => c.kind === "quantity"),
    p = columns.find(c => c.kind === "price");
  if (!q || !p) return;
  const qty = row[q.field],
    price = row[p.field];
  if (
    typeof qty !== "number" ||
    !Number.isInteger(qty) ||
    qty < 1 ||
    qty > 99999 ||
    typeof price !== "number" ||
    price < 0 ||
    price > 1e8 ||
    Number(price.toFixed(2)) !== price
  )
    return;
  return BigInt(qty) * BigInt(price.toFixed(2).replace(".", ""));
}

export function money(cents?: bigint) {
  if (cents === undefined) return "—";
  const value = cents.toString().padStart(3, "0");
  return value.slice(0, -2) + "." + value.slice(-2);
}

export function lineIssue(rows: Line[], columns: Column[]) {
  for (const [i, row] of rows.entries()) {
    let empty = true;
    for (const col of columns) {
      const value = row[col.field];
      if (value == null || String(value).trim() === "") {
        if (!col.required) continue;
      } else {
        empty = false;
        if (
          col.kind === "text"
            ? typeof value === "string" && value.length <= 200
            : typeof value === "number" &&
              Number.isFinite(value) &&
              Math.abs(value) <= 1e8 &&
              (col.kind === "quantity"
                ? Number.isInteger(value) && value >= 1 && value <= 99999
                : col.kind !== "price" ||
                  (value >= 0 && Number(value.toFixed(2)) === value))
        )
          continue;
      }
      return { row: i + 1, column: col.title };
    }
    if (empty) return { row: i + 1, column: columns[0]?.title };
  }
}
