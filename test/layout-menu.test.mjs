import test from "node:test";
import assert from "node:assert/strict";
import { firstPage, restoreTabs, visibleTree } from "../src/router/menu.ts";

const hidden = { path: "/hidden", meta: { showLink: false } };
const empty = { path: "/empty", children: [hidden] };
const page = { path: "/task/plan", name: "Plan", meta: { title: "定时任务" } };
const group = { path: "/task", children: [empty, page] };

test("隐藏深层末级菜单会清理空目录，原路由仍可直达", () => {
  assert.deepEqual(visibleTree([hidden, empty, group]), [
    { path: "/task", children: [page] }
  ]);
  assert.deepEqual(group.children, [empty, page]);
});

test("混合导航和目录重定向跳过隐藏项，支持独立页面和多层目录", () => {
  assert.equal(firstPage(page), page);
  assert.equal(firstPage({ path: "/", children: [hidden, group] }), page);
  assert.equal(firstPage(empty), undefined);
  assert.equal(firstPage(), undefined);
});

test("恢复页签按当前菜单重建，过滤旧权限、目录、重复项和缓存里的旧名称", () => {
  const home = { path: "/welcome" };
  const cache = [
    home,
    { path: "/task" },
    { path: "/old" },
    { path: "/task/plan", name: "Old", query: { pending: "1" } },
    page,
    hidden,
    { path: "/no-tag" }
  ];
  const menus = visibleTree([
    group,
    { path: "/no-tag", meta: { hiddenTag: true } }
  ]);
  assert.deepEqual(restoreTabs([home], cache, menus), [home, page]);
  assert.deepEqual(restoreTabs([home], null, menus), [home]);
  assert.deepEqual(restoreTabs([], cache, menus), [page]);
});
