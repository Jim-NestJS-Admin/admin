import { defaultCell } from "./model.mjs";
function raw(row, field) {
  const cell = defaultCell(row, field);
  return ["visible", "readonly"].includes(cell.state)
    ? cell.display
    : undefined;
}
export function displayValue(row, col, locale, currency) {
  const cell = defaultCell(row, col.field);
  if (cell.state === "masked") return "••••";
  const value = raw(row, col.field);
  if (value == null || value === "" || typeof value === "object") return "—";
  if (col.kind === "money" && /^-?\d+(\.\d{1,2})?$/.test(String(value))) {
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      ...(currency ? { style: "currency", currency } : {})
    }).format(String(value));
  }
  return String(value);
}
export function exactSum(lines, col, locale) {
  let sum = 0n;
  for (const row of lines) {
    const v = String(raw(row, col.field));
    if (!/^-?\d+(\.\d{1,2})?$/.test(v)) return "—";
    const [n, f = ""] = v.replace(/^-/, "").split(".");
    sum += BigInt(n + f.padEnd(2, "0")) * (v.startsWith("-") ? -1n : 1n);
  }
  const digits = (sum < 0n ? -sum : sum).toString().padStart(3, "0");
  const value =
    (sum < 0n ? "-" : "") + digits.slice(0, -2) + "." + digits.slice(-2);
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: col.kind === "money" ? 2 : 0,
    maximumFractionDigits: 2
  }).format(value);
}

// 只从可读值计算小计，快照缺失时不能用当前行补齐。
export function lineAmount(quantity, price) {
  if (
    !/^[1-9]\d{0,9}$/.test(String(quantity)) ||
    !/^\d{1,14}(?:\.\d{1,2})?$/.test(String(price))
  )
    return;
  const [units, fraction = ""] = String(price).split(".");
  const cents = BigInt(quantity) * BigInt(units + fraction.padEnd(2, "0"));
  const s = cents.toString().padStart(3, "0");
  return s.slice(0, -2) + "." + s.slice(-2);
}
export function reviewRows(record, config, historical) {
  if (!config) return [];
  let rows;
  try {
    rows = historical
      ? JSON.parse(raw(record, "_reviewLines"))
      : record.children?.[config.resource];
  } catch {
    return [];
  }
  if (
    !Array.isArray(rows) ||
    !rows.every(r => r && typeof r === "object" && !Array.isArray(r))
  )
    return [];
  if (!config.quantity || !config.unitPrice) return rows;
  return rows.map(row => ({
    ...row,
    lineAmount: lineAmount(
      raw(row, config.quantity),
      raw(row, config.unitPrice)
    )
  }));
}

export function reviewDisplay(instance, field) {
  const value = raw(instance, field);
  return typeof value === "string" && value.trim() && value !== instance[field]
    ? value
    : undefined;
}
