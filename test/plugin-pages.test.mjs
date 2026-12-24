import test from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { pluginTarget, adaptNavigation } from "../src/platform/policy.mjs";

const order = {
  kind: "page",
  title: "Order",
  key: "order",
  path: "/plugin/fulfillment/order",
  view: "plugin/resource",
  permission: "plugin-fulfillment:order:page",
  keepAlive: true
};
const stock = {
  ...order,
  key: "stock",
  title: "Stock",
  path: "/plugin/fulfillment/stock",
  permission: "plugin-fulfillment:stock:page"
};
test("插件动态路由只能对应已授权资源和固定的宿主组件，忽略旧模块菜单", () => {
  const views = new Set([
    "plugin/resource",
    "platform/plugins",
    "platform/modules"
  ]);
  const nav = (...items) =>
    adaptNavigation(items, [order.permission, stock.permission], views);
  assert.equal(nav(order, stock).length, 2);
  assert.equal(nav(order)[0].meta.keepAlive, false);
  assert.deepEqual(
    adaptNavigation([order, stock], [order.permission], views).map(r => r.path),
    [order.path]
  );
  for (const item of [
    { ...order, permission: stock.permission },
    { ...order, permission: "" },
    { ...order, path: "/plugin/fulfillment/../order" },
    { ...order, path: "/platform/plugins" },
    { ...order, view: "platform/plugins" },
    { ...order, path: "/platform/modules", view: "platform/modules" },
    {
      ...order,
      path: "/plugin/constructor/order",
      permission: "plugin-constructor:order:page"
    }
  ]) {
    assert.equal(pluginTarget(item), undefined);
    assert.deepEqual(nav(item), []);
  }
});

test("资源类型、保留字段、搜索范围和插件视图返回值按白名单校验", async () => {
  const vite = await createServer({
    configFile: false,
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, ws: false },
    resolve: {
      alias: { "@": fileURLToPath(new URL("../src", import.meta.url)) }
    }
  });
  try {
    const { parseResource, findTarget } = await vite.ssrLoadModule(
      "/src/views/plugin/adapter.ts"
    );
    const { validateView } = await vite.ssrLoadModule(
      "/src/views/plugin/view-sandbox.ts"
    );
    assert.deepEqual(
      findTarget([{ kind: "directory", children: [order, stock] }], stock.path),
      pluginTarget(stock)
    );
    assert.equal(findTarget([order], stock.path), undefined);
    const no = { key: "orderNo", type: "string", required: true, title: "No" };
    const qty = {
      key: "quantity",
      type: "integer",
      required: false,
      title: "Quantity"
    };
    const schema = {
      key: "order",
      title: "Order",
      fields: [no, qty],
      search: ["orderNo"]
    };
    assert.deepEqual(parseResource(schema, "order"), schema);
    for (const bad of [
      { key: "stock" },
      { fields: [] },
      { fields: [no, { ...no, key: "orderNO" }] },
      { fields: [no, { ...qty, type: "component" }] },
      { search: ["quantity"] },
      { search: ["orderNo", "orderNo"] },
      { page: "x".repeat(65537) },
      ...[
        "version",
        "orgId",
        "toJSON",
        "tenantId",
        "then",
        "constructor",
        "__proto__"
      ].map(key => ({ fields: [no, { ...qty, key }] }))
    ]) {
      assert.throws(
        () => parseResource({ ...schema, ...bad }, "order"),
        /schemaError/
      );
    }
    const keys = ["orderNo", "quantity"];
    const custom = {
      title: "Board",
      description: "Summary",
      columns: ["quantity", "orderNo"]
    };
    assert.deepEqual(validateView(custom, keys), custom);
    for (const invalid of [
      null,
      [],
      {},
      { title: " " },
      { description: "x".repeat(241) },
      { columns: [] },
      { columns: ["quantity", "quantity"] },
      { columns: ["version"] },
      { html: "<b>" },
      { action: "delete" },
      { url: "/plugin/order" },
      { title: "ok", data: [] }
    ])
      assert.throws(() => validateView(invalid, keys), /invalidView/);
  } finally {
    await vite.close();
  }
});
