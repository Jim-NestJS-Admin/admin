// 只供隔离浏览器。使用真实页面、授权指令和生成的客户端方法名，数据固定，不连接后端。
import { createApp, nextTick, h, shallowRef, ref, type Component } from "vue";
import { createRouter, createMemoryHistory, RouterView } from "vue-router";
import { useI18n } from "vue-i18n";
import ElementPlus from "element-plus";
import zh from "element-plus/es/locale/lang/zh-cn";
import en from "element-plus/es/locale/lang/en";
import "@/style/reset.scss";
import "@/style/index.scss";
import "@/style/tailwind.css";
import "element-plus/dist/index.css";
import { store } from "@/store";
import { i18n } from "@/plugins/i18n";
import { api } from "@/api/client";
import { OPERATION_PERMISSIONS } from "@/api/constants";
import { perm } from "@/directives/perm";
import { useUserStoreHook } from "@/store/modules/user";
import description from "./fixtures/t03-user-schema.json";

import { useRealtime } from "@/layout/useRealtime";
import { navigationViews } from "@/platform/navigation";
import { installedViews } from "@/platform/installed";
// 用户后装的业务模块需要自己的夹具，不自动加载。
const pages = new Map(navigationViews);
for (const [name] of installedViews) pages.delete(name);
const params = new URLSearchParams(location.search);
const english = params.has("en");
const schema = {
  ...description,
  label: english ? "Directory and permissions" : "目录与权限",
  defaultTableMode: params.has("virtual") ? "virtual" : "normal",
  columns: description.columns.filter(c =>
    ["username", "nickname", "status"].includes(c.field)
  )
};
const row = {
  id: "42",
  version: 1,
  username: "matrix_user",
  name: "Test",
  code: "en",
  nickname: "Test",
  enabled: true,
  status: "enabled",
  approvalStatus: "draft",
  active: true,
  scopes: [],
  permissions: [],
  createdAt: "2026-01-01T00:00:00Z"
};
const fixtures: Record<string, unknown> = {
  platformPluginsList: { configured: true, items: [] },
  sessionPreferenceGet: { value: null },
  platformPackageMenus: [],
  socialConfigList: { list: [] },
  oauthScopes: { list: [] },
  oauthStatus: { enabled: true },
  cmsSiteTimeZones: { list: [] },
  realtimeTicket: { ticket: null },
  workflowDocumentLabels: [],
  workflowSources: [],
  devCodegenFieldTypes: [],
  devCodegenTables: [
    { table: "Warehouse_Log", comment: "巡检" },
    { table: "stock_item", comment: "库存" }
  ],
  devCodegenList: [],
  devCodegenPlugins: [],
  systemFieldOverview: { fields: [] },
  systemPageConfigCatalog: { menus: [] },
  codeRuleTimeZones: { list: [] },
  codeRuleUsageList: { list: [] },
  fileStorageInfo: { provider: "local", revision: 1 },
  platformMonitorInfo: {
    sampledAt: "2026-12-17T00:00:00Z",
    uptimeSeconds: 3600,
    rssBytes: 20000000,
    heapUsedBytes: 120,
    heapTotalBytes: 400,
    database: true,
    redis: true,
    elapsedMs: 4
  },
  platformRealtimeInfo: {
    enabled: false,
    heartbeat: 20,
    reconnect: true,
    version: 1
  },
  platformRealtimeStatus: { running: false, subscribed: false },
  mcpConfiguration: {
    enabled: false,
    blocked: [],
    confirmPermissions: [],
    resources: [],
    writePermissions: [],
    defaultConfirmPermissions: []
  },
  taskRunStats: { queued: 0, running: 0, succeeded: 1, failed: 0, skipped: 0 },
  taskCompositionPage: { list: [], total: 0, alerts: 0 },
  cmsChannelTree: { list: [] },
  cmsContentPage: { list: [], total: 0 },
  notifyMessagePage: { list: [], total: 0 },
  notifyMessageUnread: { count: 0 }
};
const calls: string[] = [];
Object.assign(window, { fixtureCalls: calls });
for (const name of Object.keys(api)) {
  const data = Object.hasOwn(fixtures, name)
    ? fixtures[name]
    : name.endsWith("Schema")
      ? schema
      : name.endsWith("Page")
        ? { list: [row], total: 1 }
        : undefined;
  if (data !== undefined)
    Object.assign(api, {
      [name]: async () => {
        calls.push(name);
        return { data: structuredClone(data) };
      }
    });
}
if (params.has("socialTest")) {
  const origin = "https://admin.example.com";
  const app = {
    platform: "wecom",
    companyId: "demo-corp",
    clientId: "demo-app",
    origin,
    enabled: true,
    version: 1,
    callback: origin + "/?social=wecom&flow=login",
    bindCallback: origin + "/?social=wecom&flow=bind"
  };
  Object.assign(api, {
    socialConfigList: async () => {
      calls.push("socialConfigList");
      return { data: { list: [{ ...app }] } };
    },
    socialConfigSave: async ({
      body
    }: {
      body: typeof app & { secret?: string };
    }) => {
      if (
        body.version !== app.version ||
        body.secret !== undefined ||
        body.platform !== app.platform
      )
        throw new Error("版本或凭据异常");
      calls.push("socialConfigSave");
      app.enabled = body.enabled;
      app.version++;
      return { data: { ok: true } };
    }
  });
}
if (params.has("configRace")) {
  let version = 1,
    config = {};
  let release: () => void;
  const pending = new Promise<void>(resolve => {
    release = resolve;
  });
  Object.assign(window, {
    releaseHistory: () => release(),
    resetConfig: () => useUserStoreHook().clearSession(false)
  });
  Object.assign(api, {
    systemPageConfigCatalog: async () => ({
      data: {
        menus: ["user", "role"].map((key, i) => ({
          id: String(i + 1),
          resource: "system:" + key,
          title: "配置" + key,
          selectable: true
        }))
      }
    }),
    systemPageConfigInfo: async () => {
      calls.push("load");
      return { data: { version, config } };
    },
    systemPageConfigSave: async ({ body }) => {
      calls.push("save:" + body.version);
      config = body.config;
      version++;
      return { data: {} };
    },
    systemPageConfigRestore: async ({ body }) => {
      calls.push("restore:" + body.historyId);
      config = {};
      version++;
      return { data: {} };
    },
    systemPageConfigHistory: async () => ({
      data: {
        list: ["1", "2"].map(id => ({ id, configVersion: Number(id) })),
        total: 2
      }
    }),
    systemPageConfigHistoryInfo: async ({ body }) => {
      if (body.historyId === "1") await pending;
      calls.push("preview:" + body.historyId);
      return { data: { entry: "snapshot-" + body.historyId } };
    }
  });
}
const pluginPath = "/plugin/matrix/users";
const pluginPermission = "plugin-matrix:users:page";
Object.assign(api, {
  async pluginResourceExecute({ path }: { path: { action: string } }) {
    if (path.action === "schema")
      return {
        data: {
          key: "users",
          title: schema.label,
          search: ["username"],
          fields: [
            { key: "username", title: "Name", type: "string", required: true }
          ]
        }
      };
    if (path.action === "page")
      return { data: { list: [row], pagination: { total: 1 } } };
    throw Error("未配置插件写操作");
  }
});
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: "/system/page-config",
      component: () => import("@/views/system/page-config.vue")
    },
    { path: "/cms/site", component: { render: () => null } },
    { path: pluginPath, component: { render: () => null } },
    { path: "/", component: { render: () => null } }
  ]
});
if (params.has("configRace"))
  Object.assign(window, { leaveConfig: () => router.push("/") });
router.afterEach((to, from, failure) => {
  if (!failure) document.documentElement.dataset.view = to.path;
});
const app = createApp({
  setup() {
    useI18n().locale.value = english ? "en" : "zh";
    const user = useUserStoreHook();

    const active = shallowRef<Component>();
    const current = ref("");
    const permissions = Object.values(OPERATION_PERMISSIONS)
      .flat()
      .filter(p => !params.has("read") || /:(page|info)$/.test(p));
    user.applySession({
      accessToken: "synthetic-browser-only",
      expiresAt: Date.now() + 3600000,
      user: { id: "test", username: "fixture" },
      organizationId: "test",
      permissions: [...permissions, pluginPermission],
      menus: [
        {
          key: "matrixUsers",
          kind: "page",
          path: pluginPath,
          title: schema.label,
          view: "plugin/resource",
          permission: pluginPermission
        }
      ]
    });
    useRealtime();
    const show = async (name: string) => {
      current.value = "";
      active.value = undefined;
      await nextTick();
      user.tenant = {
        id: "1",
        code: "fixture",
        name: "Fixture",
        platform:
          (name === "oauth/social" && params.has("platform")) ||
          (name.startsWith("platform/") &&
            !(name === "platform/monitor" && params.has("read")))
      };
      user.superAdmin = name === "mcp/config" && !params.has("read");
      if (params.has("configRace")) {
        await router.push("/" + name);
        active.value = RouterView;
        current.value = name;
        return;
      }
      if (name === "plugin/resource") await router.push(pluginPath);
      else if (router.currentRoute.value.path === pluginPath)
        await router.push("/");
      const load = pages.get(name);
      if (load)
        active.value = ((await load()) as { default: Component }).default;
      current.value = name;
    };
    return () =>
      h("main", { style: "height:100vh;padding:8px;box-sizing:border-box" }, [
        h(
          "select",
          {
            "aria-label": "页面",
            style: "max-width:100%;height:28px",
            onChange: (e: Event) =>
              show((e.target as HTMLSelectElement).value as string)
          },
          [
            h("option", { disabled: true, selected: true }, "选择页面"),
            ...Array.from(pages.keys()).map(name =>
              h("option", { value: name }, name)
            )
          ]
        ),
        h(
          "section",
          {
            "data-page": current.value,
            style: "height:calc(100% - 28px);min-width:0"
          },
          active.value ? [h(active.value, { key: current.value })] : []
        )
      ]);
  }
});
app
  .use(store)
  .use(i18n)
  .use(router)
  .use(ElementPlus, { locale: english ? en : zh })
  .directive("perm", perm)
  .mount("#app");
