import {
  type RouterHistory,
  type RouteRecordRaw,
  type RouteComponent,
  createWebHistory,
  createWebHashHistory
} from "vue-router";
import { router } from "./index";
import { firstPage, restoreTabs, visibleTree } from "./menu";
import { isProxy, toRaw } from "vue";
import { useTimeoutFn } from "@vueuse/core";
import { cloneDeep, isAllEmpty, intersection } from "@pureadmin/utils";
import { buildHierarchyTree } from "@/utils/tree";
import { hasPerms } from "@/utils/auth";
import { useUserStoreHook } from "@/store/modules/user";
import { navigationViews } from "@/platform/navigation";
import { type menuType, routerArrays } from "@/layout/types";
import { useMultiTagsStoreHook } from "@/store/modules/multiTags";
import { usePermissionStoreHook } from "@/store/modules/permission";

// https://cn.vitejs.dev/guide/features.html#glob-import

// 动态路由
import { getAsyncRoutes } from "@/platform/navigation";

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

/** 判断两个数组彼此是否存在相同值 */
function isOneOfArray(a: Array<string>, b: Array<string>) {
  return Array.isArray(a) && Array.isArray(b)
    ? intersection(a, b).length > 0
      ? true
      : false
    : true;
}

/** 通过指定 `key` 获取父级路径集合，默认 `key` 为 `path` */
function getParentPaths(value: string, routes: RouteRecordRaw[], key = "path") {
  // 深度遍历查找
  function dfs(routes: RouteRecordRaw[], value: string, parents: string[]) {
    for (let i = 0; i < routes.length; i++) {
      const item = routes[i];
      // 返回父级path
      if (item[key] === value) return parents;
      // children不存在或为空则不递归
      if (!item.children || !item.children.length) continue;
      // 往下查找时将当前path入栈
      parents.push(item.path);

      if (dfs(item.children, value, parents).length) return parents;
      // 深度遍历查找未找到时当前path 出栈
      parents.pop();
    }
    // 未找到时返回空数组
    return [];
  }

  return dfs(routes, value, []);
}

/** 查找对应 `path` 的路由信息 */
function findRouteByPath(path: string, routes: RouteRecordRaw[]) {
  let res = routes.find((item: { path: string }) => item.path == path);
  if (res) {
    return isProxy(res) ? toRaw(res) : res;
  } else {
    for (let i = 0; i < routes.length; i++) {
      if (
        routes[i].children instanceof Array &&
        routes[i].children.length > 0
      ) {
        res = findRouteByPath(path, routes[i].children);
        if (res) {
          return isProxy(res) ? toRaw(res) : res;
        }
      }
    }
    return null;
  }
}

/** 处理动态路由（后端返回的路由） */
function handleAsyncRoutes(routeList) {
  const permissions = usePermissionStoreHook();
  const tags = useMultiTagsStoreHook();
  const routes = addAsyncRoutes(routeList);
  // 菜单保留层级，实际页面只挂在 Home 下，避免反复重建整个布局。
  const registered = new Set(router.getRoutes().map(route => route.path));
  for (const route of formatFlatteningRoutes(routes)) {
    if (registered.has(route.path)) {
      // 站内信等静态页面同时有菜单入口，复用已注册的名称和守卫。
      route.name = router.resolve(route.path).name;
      continue;
    }
    if (router.hasRoute(route.name)) continue;
    const record = { ...route };
    delete record.children;
    router.addRoute("Home", record);
    registered.add(route.path);
  }
  permissions.handleWholeMenus(routes);
  const fixed = [
    ...routerArrays,
    ...permissions.flatteningRoutes.filter(route => route.meta?.fixedTag)
  ];
  tags.handleTags(
    "equal",
    restoreTabs(
      fixed,
      tags.getMultiTagsCache ? tags.multiTags : [],
      permissions.wholeMenus
    )
  );
}

/** 初始化路由（`new Promise` 写法防止在异步请求中造成无限循环）*/
async function initRouter() {
  const { data } = await getAsyncRoutes();
  handleAsyncRoutes(cloneDeep(data));
  return router;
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

/** 处理缓存路由（添加、删除、刷新） */
function handleAliveRoute({ name }: ToRouteType, mode?: string) {
  switch (mode) {
    case "add":
      usePermissionStoreHook().cacheOperate({
        mode: "add",
        name
      });
      break;
    case "delete":
      usePermissionStoreHook().cacheOperate({
        mode: "delete",
        name
      });
      break;
    case "refresh":
      usePermissionStoreHook().cacheOperate({
        mode: "refresh",
        name
      });
      break;
    default:
      usePermissionStoreHook().cacheOperate({
        mode: "delete",
        name
      });
      useTimeoutFn(() => {
        usePermissionStoreHook().cacheOperate({
          mode: "add",
          name
        });
      }, 100);
  }
}

/** 过滤后端传来的动态路由 重新生成规范路由 */
function addAsyncRoutes(arrRoutes: Array<RouteRecordRaw>) {
  for (const route of arrRoutes ?? []) {
    route.meta ??= { title: "" };
    route.meta.backstage = true;
    if (route.children?.length) {
      // 目录只分组，不渲染RouterView；由布局的插槽直接缓存、过渡实际业务页。
      delete route.component;
      route.redirect ??= firstPage(route)?.path ?? route.children[0].path;
      addAsyncRoutes(route.children);
    } else {
      route.component = navigationViews.get(
        route.component as unknown as string
      ) as any;
    }
  }
  return arrRoutes;
}

/** 获取路由历史模式 https://next.router.vuejs.org/zh/guide/essentials/history-mode.html */
function getHistoryMode(routerHistory): RouterHistory {
  // len为1 代表只有历史模式 为2 代表历史模式中存在base参数 https://next.router.vuejs.org/zh/api/#%E5%8F%82%E6%95%B0-1
  const historyMode = routerHistory.split(",");
  const leftMode = historyMode[0];
  const rightMode = historyMode[1];
  // no param
  if (historyMode.length === 1) {
    if (leftMode === "hash") {
      return createWebHashHistory("");
    } else if (leftMode === "h5") {
      return createWebHistory("");
    }
  } //has param
  else if (historyMode.length === 2) {
    if (leftMode === "hash") {
      return createWebHashHistory(rightMode);
    } else if (leftMode === "h5") {
      return createWebHistory(rightMode);
    }
  }
}

/** 获取当前页面按钮级别的权限 */
function getAuths(): Array<string> {
  return useUserStoreHook().permissions;
}

/** 是否有按钮级别的权限（根据路由`meta`中的`auths`字段进行判断）*/
function hasAuth(value: string | Array<string>): boolean {
  return hasPerms(value);
}

/** 获取所有菜单中的第一个可见页面 */
function getTopMenu(tag = false): menuType {
  const topMenu = firstPage(usePermissionStoreHook().wholeMenus[0]) as menuType;
  if (tag && topMenu) useMultiTagsStoreHook().handleTags("push", topMenu);
  return topMenu;
}

export {
  hasAuth,
  getAuths,
  ascending,
  filterTree,
  initRouter,
  getTopMenu,
  isOneOfArray,
  getHistoryMode,
  addAsyncRoutes,
  getParentPaths,
  findRouteByPath,
  handleAliveRoute,
  formatTwoStageRoutes,
  formatFlatteningRoutes
};
