// 本机验收使用隔离的合成数据，所有真实请求都由夹具拦截。
import { createApp, h, ref } from "vue";
import { createRouter, createMemoryHistory, RouterView } from "vue-router";
import { useI18n } from "vue-i18n";
import ElementPlus from "element-plus";
import "@/style/reset.scss";
import "@/style/index.scss";
import "@/style/tailwind.css";
import "element-plus/dist/index.css";
import { store } from "@/store";
import { i18n } from "@/plugins/i18n";
import { useUserStoreHook } from "@/store/modules/user";
import { permission } from "@/platform/system/resources";
import { api } from "@/api/client";
import { setup } from "./approval-fixture";
import PluginResource from "@/views/plugin/resource.vue";
import SpecWizard from "@/views/dev/codegen/SpecWizard.vue";
import { emptyDraft, writeSpec } from "@/views/dev/codegen/spec";
import type { Resource } from "@/views/plugin/adapter";
const params = new URLSearchParams(location.search);
const user = useUserStoreHook();
const routes = ["order", "stock"].map(key => ({
  path: "/plugin/fulfillment/" + key,
  component: PluginResource
}));
const router = createRouter({ history: createMemoryHistory(), routes });
const spec = writeSpec({
  ...emptyDraft(),
  moduleName: "fulfillment",
  businessName: "order",
  title: "Order",
  tableName: "fulfillment_order",
  permissionPrefix: "fulfillment:order"
});
const calls = ref<unknown[]>([]);
const app = createApp({
  setup() {
    if (params.has("en")) useI18n().locale.value = "en";
    return () => [
      params.has("export")
        ? h(SpecWizard, {
            record: {
              id: "1",
              version: 1,
              name: "fulfillment/order",
              label: "Order",
              spec,
              status: "notGenerated",
              updatedAt: "2026-01-01T00:00:00Z"
            }
          })
        : h(RouterView),
      h("aside", { hidden: true }, [
        h(
          "button",
          { id: "switch", onClick: () => router.push(routes[1].path) },
          "switch"
        ),
        h(
          "button",
          {
            id: "deny",
            onClick: () => {
              user.permissions = [];
            }
          },
          "deny"
        ),
        h("output", JSON.stringify(calls.value))
      ])
    ];
  }
});
setup(app);
user.userId = "17";
user.tenant = { id: "2", name: "测试", code: "fixture", platform: false };
user.accessToken = crypto.randomUUID();
user.expiresAt = Date.now() + 3600000;
user.permissions = ["page", "add", "info", "update", "delete"].map(
  name => "plugin-fulfillment:order:" + name
);
user.permissions.push("plugin-fulfillment:stock:page");
if (!params.has("deny"))
  user.permissions.push(permission("devCodegenExportPlugin"));
user.menus = ["order", "stock"].map((key, index) => ({
  key,
  title: key,
  kind: "page",
  path: routes[index].path,
  view: "plugin/resource",
  permission: "plugin-fulfillment:" + key + ":page"
}));
const resource: Resource = {
  key: "order",
  title: "Orders",
  search: ["orderNo"],
  fields: [
    { key: "orderNo", title: "Order no", type: "string", required: true },
    { key: "quantity", title: "Quantity", type: "integer", required: true },
    { key: "enabled", title: "Enabled", type: "boolean", required: true }
  ],
  page: params.has("bad")
    ? 'self.onmessage=()=>self.postMessage({url:"invalid"})'
    : 'self.onmessage=({data})=>{if(typeof document==="undefined"&&Object.keys(data).sort().join(",")==="fields,search,title"){self.postMessage({title:data.title+" / Board",description:"Summary",columns:["quantity","orderNo"]})}}'
};
let rows: Record<string, unknown>[] = [
  { id: "1", version: 1, orderNo: "ORD-1", quantity: 2, enabled: true }
];
type Body = {
  id: string;
  version: number;
  ids: string[];
  data: Record<string, unknown>;
};
Object.assign(api, {
  async devCodegenFieldTypes() {
    return { data: [] };
  },
  async devCodegenValidateSpec() {
    return { data: { errors: [], valid: true } };
  },
  async devCodegenPreviewSpec() {
    return {
      data: {
        files: [],
        fingerprint: "fixture",
        manualSteps: [],
        note: "",
        spec,
        sql: [],
        token: ""
      }
    };
  },
  async devCodegenExportPlugin({ body }: { body: { spec: typeof spec } }) {
    calls.value.push(body.spec.moduleName);
    return {
      data: {
        filename: "plugin.json",
        content: JSON.stringify({ id: "fulfillment" })
      }
    };
  },
  async pluginResourceExecute(
    {
      path,
      body
    }: { path: { action: string; id: string; resource: string }; body: Body },
    config: { headers?: Record<string, string> }
  ) {
    const { action } = path;
    calls.value.push({
      ...path,
      body,
      key: config.headers?.["Idempotency-Key"]
    });
    if (path.id !== "fulfillment") throw Error("wrong target");
    if (path.resource === "stock") {
      if (action === "schema")
        return {
          data: {
            key: "stock",
            title: "Stock",
            search: ["sku"],
            fields: [
              { key: "sku", title: "SKU", type: "string", required: true }
            ]
          }
        };
      if (action === "page")
        return {
          data: {
            list: [{ id: "9", version: 1, sku: "SKU-7" }],
            pagination: { total: 1 }
          }
        };
      throw Error("denied");
    }
    if (action === "schema") return { data: resource };
    if (action === "page")
      return {
        data: {
          list: structuredClone(rows),
          pagination: { total: rows.length }
        }
      };
    if (action === "info")
      return { data: rows.find(item => item.id === body.id) };
    if (action === "add") rows.push({ id: "2", version: 1, ...body.data });
    if (action === "update")
      rows = rows.map(item =>
        item.id === body.id
          ? { ...item, ...body.data, version: body.version + 1 }
          : item
      );
    if (action === "delete")
      rows = rows.filter(item => !body.ids.includes(String(item.id)));
    return { data: {} };
  }
});
await router.push(routes[0].path);
app.use(store).use(i18n).use(ElementPlus).use(router);
app.mount("#app");
