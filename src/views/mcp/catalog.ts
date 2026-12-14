import type { components } from "@/api/schema";

type Config = components["schemas"]["McpConfigResult"];
type Translate = (key: string) => string | undefined;
export type Choice = {
  value: string;
  label: string;
  group: string;
  defaultConfirm?: boolean;
};

export function buildCatalog(config: Config, translate: Translate) {
  const moduleName = (key: string) =>
    translate(`oauth.permissionModules.${key}`) ?? key;
  const resourceName = (key: string) =>
    translate(`mcp.resources.${key.replace(/[.-]/g, "_")}`) ?? key;
  const defaults = new Set(config.defaultConfirmPermissions);
  const writes = new Set(config.writePermissions);
  const group = (key: string) => moduleName(key.split(/[.:]/)[0]);
  const permission = (value: string): Choice => {
    const parts = value.split(":");
    const verb = parts.pop();
    const action =
      translate(`mcp.specific.${value.replace(/[:-]/g, "_")}`) ??
      translate(`mcp.actions.${verb}`);
    const name = resourceName(parts.join("."));
    return {
      value,
      label: action ? `${name} · ${action}` : value,
      group: group(value),
      defaultConfirm: defaults.has(value)
    };
  };
  const resources: Choice[] = [];
  const modules = new Set<string>();
  for (const value of config.resources) {
    const module = value.split(".")[0];
    if (!modules.has(module)) {
      modules.add(module);
      resources.push({
        value: module,
        group: group(value),
        label: `${group(value)} · ${translate("mcp.wholeModule")}`
      });
    }
    if (value !== module)
      resources.push({
        value,
        group: group(value),
        label: resourceName(value)
      });
  }
  // 旧策略可包含已下线资源、只读权限或原先选过的默认确认项。只回显，不静默删除。
  const retain = (
    items: Choice[],
    selected: string[],
    format: (v: string) => string
  ) => {
    const known = new Set(items.map(item => item.value));
    for (const value of selected) {
      if (!known.has(value))
        items.push({
          value,
          label: format(value),
          group: translate("mcp.legacy") ?? value
        });
    }
    return items;
  };
  const actions = Array.from(writes, permission);
  return {
    hasLegacy:
      config.blocked.some(
        value => !resources.some(item => item.value === value)
      ) ||
      config.confirmPermissions.some(
        code => !writes.has(code) || defaults.has(code)
      ),
    resources: retain(resources, config.blocked, resourceName),
    additional: retain(
      actions.filter(item => !item.defaultConfirm),
      config.confirmPermissions,
      code => permission(code).label
    ),
    defaults: actions.filter(item => item.defaultConfirm),
    actions,
    // 旧版可给只读权限设置免确认。仅向对应应用提供仍可撤销的历史项。
    exemptions(
      clientId: string,
      rows: components["schemas"]["McpExemptionResult"][]
    ) {
      const prior = rows
        .filter(
          row =>
            row.enabled &&
            row.clientId === clientId &&
            config.permissions.includes(row.permission)
        )
        .map(row => row.permission);
      return retain(
        [...actions],
        [...new Set(prior)],
        code => permission(code).label
      );
    },
    permission
  };
}

export function groupChoices(items: Choice[], query: string) {
  const groups = new Map<string, Choice[]>();
  const words = query.trim().toLowerCase().split(/\s+/);
  for (const item of items) {
    const terms = `${item.group} ${item.label} ${item.value}`.toLowerCase();
    if (!words.every(word => terms.includes(word))) continue;
    if (!groups.has(item.group)) groups.set(item.group, []);
    groups.get(item.group)!.push(item);
  }
  // SelectV2 也检查顶层分组的 value。分组不参与选择，子项仍使用服务端编码。
  return Array.from(groups, ([label, options]) => ({
    value: `@group/${label}`,
    label,
    options
  }));
}
