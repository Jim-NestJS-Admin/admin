import type { NavigationItem } from "./contracts";
import { OPERATION_PERMISSIONS } from "@/api/constants";

// 未同步新菜单的旧库沿用原企业微信入口的授权。已下发的菜单含隐藏项都以服务端为准。
export function withSocialLoginMenu(items: NavigationItem[], grants: string[]) {
  const permission = OPERATION_PERMISSIONS.socialConfigList[0];
  if (!grants.includes(permission)) return items;
  const path = "/authorization/social";
  const containsPage = (nodes: NavigationItem[]): boolean =>
    nodes.some(
      item =>
        item.view === "oauth/social" ||
        item.path === path ||
        (item.children && containsPage(item.children))
    );
  if (containsPage(items)) return items;
  const connections = items.find(
    item => item.kind === "directory" && item.path === "/connections"
  );
  if (
    !connections ||
    connections.hidden ||
    !connections.children?.some(
      item =>
        item.kind === "page" &&
        !item.hidden &&
        item.view === "integration/app" &&
        item.path === "/integration/app" &&
        item.permission === permission
    )
  )
    return items;

  const page: NavigationItem = {
    key: "social-login",
    title: "第三方登录",
    path,
    kind: "page",
    view: "oauth/social",
    permission,
    rank: 40
  };
  const parent = items.find(item => item.path === "/authorization");
  if (!parent)
    return [
      ...items,
      {
        kind: "directory" as const,
        key: "social-auth",
        path: "/authorization",
        title: "应用与授权",
        icon: "ri/shield-keyhole-line",
        rank: connections.rank,
        children: [page]
      }
    ];
  if (parent.hidden || parent.kind !== "directory") return items;
  return items.map(item =>
    item === parent
      ? { ...item, children: [...(item.children ?? []), page] }
      : item
  );
}
