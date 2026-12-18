import { installedViews, installedLabels } from "./installed";
import { i18n } from "@/plugins/i18n";
import {
  missingDocumentLabels,
  documentMenuTitle,
  matchesDefaultTitle
} from "./document-labels.mjs";
import { adaptNavigation } from "./policy.mjs";
import { useUserStoreHook } from "@/store/modules/user";
for (const lang of ["zh", "en"] as const) {
  i18n.global.mergeLocaleMessage(lang, {
    documents: missingDocumentLabels(installedLabels[lang], (key: string) =>
      i18n.global.te(key, lang)
    )
  });
}
// 只注册实际实现的业务页，T14/T13 添加页面时显式扩展，禁止任意组件路径。
export const navigationViews = new Map<string, () => Promise<unknown>>([
  ...installedViews,
  ["file/asset", () => import("@/views/file/asset.vue")],
  ["file/storage", () => import("@/views/file/storage.vue")],
  ["member/account", () => import("@/views/member/account.vue")],
  ["member/client", () => import("@/views/member/client.vue")],
  ["cms/channel", () => import("@/views/cms/channel.vue")],
  ["cms/content", () => import("@/views/cms/content.vue")],
  ["cms/site", () => import("@/views/cms/site.vue")],
  ["cms/locale", () => import("@/views/cms/locale.vue")],
  ["mcp/config", () => import("@/views/mcp/config.vue")],
  ["mcp/operation", () => import("@/views/mcp/operation.vue")],
  ["mcp/event", () => import("@/views/mcp/event.vue")],
  ["oauth/client", () => import("@/views/oauth/client.vue")],
  ["oauth/grant", () => import("@/views/oauth/grant.vue")],
  ["oauth/event", () => import("@/views/oauth/event.vue")],
  ["ai/task", () => import("@/views/ai/task.vue")],
  ["ai/reconciliation", () => import("@/views/ai/reconciliation.vue")],
  ["ai/template", () => import("@/views/ai/template.vue")],
  ["ai/config", () => import("@/views/ai/config.vue")],
  ["notify/message", () => import("@/views/notify/message.vue")],
  ["task/plan", () => import("@/views/task/plan.vue")],
  ["task/composition", () => import("@/views/task/composition.vue")],
  ["task/run", () => import("@/views/task/run.vue")],
  ["task/queue", () => import("@/views/task/queue.vue")],
  ["platform/monitor", () => import("@/views/platform/monitor.vue")],
  ["platform/realtime", () => import("@/views/platform/realtime.vue")],
  ["integration/app", () => import("@/views/integration/app.vue")],
  [
    "purchasing/supplier",
    () => import("@/views/purchasing/supplier/index.vue")
  ],
  ["order/test", () => import("@/views/order/test/index.vue")],
  ["workflow/definition", () => import("@/views/workflow/definition.vue")],
  ["workflow/workbench", () => import("@/views/workflow/workbench.vue")],
  ["form/submission", () => import("@/views/form/submission.vue")],
  ["form/definition", () => import("@/views/form/definition.vue")],
  ["dev/codegen", () => import("@/views/dev/codegen.vue")],

  ["system/page-config", () => import("@/views/system/page-config.vue")],
  ["system/field", () => import("@/views/system/field.vue")],
  ["system/user", () => import("@/views/system/user.vue")],
  ["system/role", () => import("@/views/system/role.vue")],
  ["system/org", () => import("@/views/system/org.vue")],
  ["system/menu", () => import("@/views/system/menu.vue")],
  ["system/user-role", () => import("@/views/system/user-role.vue")],
  [
    "system/user-supervisor",
    () => import("@/views/system/user-supervisor.vue")
  ],
  ["system/dict-type", () => import("@/views/system/dict-type.vue")],
  ["system/dict-item", () => import("@/views/system/dict-item.vue")],
  ["system/parameter", () => import("@/views/system/parameter.vue")],
  ["system/code-rule", () => import("@/views/system/code-rule.vue")],
  ["system/operation-log", () => import("@/views/system/operation-log.vue")],
  ["system/login-log", () => import("@/views/system/login-log.vue")],
  // 平台管理（阶段 2）：只有平台用户的菜单里会出现
  ["platform/tenant", () => import("@/views/platform/tenant.vue")],
  ["platform/package", () => import("@/views/platform/package.vue")]
]);
export async function getAsyncRoutes() {
  const user = useUserStoreHook();
  const data = adaptNavigation(
    user.menus,
    user.permissions,
    new Set(navigationViews.keys()),
    reason => console.warn("导航配置忽略：", reason),
    item =>
      documentMenuTitle(item, (key: string, title: string) =>
        matchesDefaultTitle(i18n.global, key, title)
      )
  );
  return { data };
}
