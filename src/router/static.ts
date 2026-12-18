import type { RouteComponent, RouteRecordRaw } from "vue-router";
import { cloneDeep, isAllEmpty } from "@pureadmin/utils";
import { buildHierarchyTree } from "@/utils/tree";
import { visibleTree } from "./menu";
import remainingRouter from "./modules/remaining";

function handRank(routeInfo: any) {
  const { name, path, parentId, meta } = routeInfo;
  return isAllEmpty(parentId)
    ? isAllEmpty(meta?.rank) ||
      (meta?.rank === 0 && name !== "Home" && path !== "/")
      ? true
      : false
    : false;
}

/** 按照路由中meta下的rank等级升序来排序路由 */
function ascending(arr: any[]) {
  arr.forEach((v, index) => {
    // 当rank不存在时，根据顺序自动创建，首页路由永远在第一位
    if (handRank(v)) v.meta.rank = index + 2;
  });
  return arr.sort(
    (a: { meta: { rank: number } }, b: { meta: { rank: number } }) => {
      return a?.meta.rank - b?.meta.rank;
    }
  );
}

/** 菜单与原始路由分开，隐藏页保留直达能力。 */
function filterTree(data: RouteComponent[]) {
  return visibleTree(cloneDeep(data) as RouteRecordRaw[]);
}

/**
 * 将多级嵌套路由处理成一维数组
 * @param routesList 传入路由
 * @returns 返回处理后的一维路由
 */
function formatFlatteningRoutes(routesList: RouteRecordRaw[]) {
  if (routesList.length === 0) return routesList;
  const result: RouteRecordRaw[] = [];
  function visit(nodes: RouteRecordRaw[]) {
    for (const node of nodes) {
      result.push(node);
      if (node.children?.length) visit(node.children);
    }
  }
  visit(buildHierarchyTree(routesList));
  return result;
}

/**
 * 一维数组处理成多级嵌套数组（三级及以上的路由全部拍成二级，keep-alive 只支持到二级缓存）
 * https://github.com/pure-admin/vue-pure-admin/issues/67
 * @param routesList 处理后的一维路由菜单数组
 * @returns 返回将一维数组重新处理成规定路由的格式
 */
function formatTwoStageRoutes(routesList: RouteRecordRaw[]) {
  if (routesList.length === 0) return routesList;
  const newRoutesList: RouteRecordRaw[] = [];
  routesList.forEach((v: RouteRecordRaw) => {
    if (v.path === "/") {
      newRoutesList.push({
        component: v.component,
        name: v.name,
        path: v.path,
        redirect: v.redirect,
        meta: v.meta,
        children: []
      });
    } else {
      newRoutesList[0]?.children.push({ ...v });
    }
  });
  return newRoutesList;
}

export { ascending, filterTree, formatFlatteningRoutes, formatTwoStageRoutes };
const modules = import.meta.glob(
  ["./modules/**/*.ts", "!./modules/**/remaining.ts"],
  { eager: true }
);
const routes = Object.values(modules).flatMap((module: any) => module.default);
export const constantRoutes: RouteRecordRaw[] = formatTwoStageRoutes(
  formatFlatteningRoutes(buildHierarchyTree(ascending(routes)))
);
export const constantMenus: RouteComponent[] = ascending(routes).concat(
  ...remainingRouter
);
