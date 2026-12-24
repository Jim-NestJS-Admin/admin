import type { NavigationItem } from "@/platform/contracts";
import type { components } from "@/api/schema";
export type Log = components["schemas"]["SystemOperationLogRow"];
export const sections = ["metrics", "charts", "activity", "links"] as const;
export type Section = (typeof sections)[number];
export function layout(value?: string | null) {
  const defaults = sections.map(id => ({ id, visible: true }));
  try {
    const saved: typeof defaults = JSON.parse(value ?? "null");
    if (
      Array.isArray(saved) &&
      saved.length === sections.length &&
      sections.every(id =>
        saved.some(item => item.id === id && typeof item.visible === "boolean")
      ) &&
      saved.some(item => item.visible)
    ) {
      return saved.map(({ id, visible }) => ({ id, visible }));
    }
  } catch {
    /* 损坏的偏好不影响工作台。 */
  }
  return defaults;
}
export function field<K extends keyof Log>(row: Log, key: K) {
  const state = row._fieldState?.[key];
  return state === "masked" || state === "hidden" ? undefined : row[key];
}
export function actionName(row: Log) {
  const action = field(row, "action");
  return action?.split(":").pop() || "unknown";
}
function metrics(rows: Log[]) {
  const records = rows.map(row => field(row, "recordCount"));
  const durations = rows.map(row => field(row, "durationMs"));
  const results = rows.map(row => field(row, "success"));
  const sum = (values: (number | undefined)[]) =>
    values.every(v => typeof v === "number" && Number.isFinite(v))
      ? values.reduce((a, b) => a + b, 0)
      : null;
  const ms = sum(durations);
  return [
    rows.length,
    sum(records),
    ms !== null && rows.length ? Math.round(ms / rows.length) : null,
    rows.length && results.every(v => typeof v === "boolean")
      ? Math.round((results.filter(Boolean).length * 1000) / rows.length) / 10
      : null
  ];
}
// 按浏览器本地自然日划分，跨夏令时也不按固定的 24 小时回退。
export function overview(sample: Log[], days: number, now: Date) {
  const buckets = Array.from({ length: days }, (_, i) => {
    const date = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - days + 1 + i
    );
    return { date, items: [] as Log[] };
  });
  const byTime = new Map(buckets.map(b => [b.date.getTime(), b.items]));
  const rows = sample.filter(row => {
    const time = field(row, "createdAt");
    if (!time) return false;
    const dt = new Date(time);
    if (dt > now) return false;
    const group = byTime.get(dt.setHours(0, 0, 0, 0));
    group?.push(row);
    return !!group;
  });
  const groups = new Map<string, number>();
  for (const row of rows) {
    const key = actionName(row);
    groups.set(key, (groups.get(key) ?? 0) + 1);
  }
  const sorted = [...groups].sort((a, b) => b[1] - a[1]);
  const parts = sorted.slice(0, sorted.length > 5 ? 4 : 5);
  if (sorted.length > 5)
    parts.push(["other", sorted.slice(4).reduce((a, b) => a + b[1], 0)]);
  const daily = buckets.map(bucket => metrics(bucket.items));
  const values = metrics(rows);
  return {
    rows,
    parts,
    values,
    labels: buckets.map(
      ({ date }) => date.getMonth() + 1 + "/" + date.getDate()
    ),
    series: values.map((v, i) => daily.map(m => (v === null ? null : m[i])))
  };
}

export type Login = components["schemas"]["SystemLoginLogRow"];

export function pageGroups(menus: NavigationItem[], paths: Set<string>) {
  const seen = new Set<string>();
  function count(item: NavigationItem): number {
    if (item.hidden) return 0;
    if (item.kind === "directory")
      return (item.children ?? []).reduce((n, child) => n + count(child), 0);
    if (!paths.has(item.path) || seen.has(item.path)) return 0;
    seen.add(item.path);
    return 1;
  }
  const groups = menus
    .map(item => ({ item, value: count(item) }))
    .filter(group => group.value)
    .sort((a, b) => b.value - a.value);
  return { total: seen.size, groups };
}

export function recentEvents(
  operations: Log[],
  logins: Login[],
  now: Date,
  limit = 4
) {
  const events = operations.map(row => ({
    key: "op-" + row.id,
    login: false,
    actor: field(row, "createdBy") ? row._display?.createdBy : undefined,
    actorId: field(row, "createdBy"),
    action: actionName(row),
    detail: field(row, "resource"),
    time: field(row, "createdAt"),
    success: field(row, "success")
  }));
  for (const row of logins) {
    const visible = (key: keyof Login) =>
      !["hidden", "masked"].includes(row._fieldState?.[key] ?? "");
    events.push({
      key: "auth-" + row.id,
      login: true,
      actor: undefined,
      actorId: undefined,
      action: visible("event") && row.event ? row.event : "unknown",
      detail:
        visible("username") && typeof row.username === "string"
          ? row.username
          : undefined,
      time: visible("createdAt") ? row.createdAt : undefined,
      success: visible("success") ? row.success : undefined
    });
  }
  return events
    .filter(e => e.time && Date.parse(e.time) <= now.getTime())
    .sort((a, b) => Date.parse(b.time!) - Date.parse(a.time!))
    .slice(0, limit);
}
