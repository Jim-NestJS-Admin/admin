// 一次性生成项目专用入口。使用正式登录网关、生成页面及工作流办理组件。
import { createApp, h, ref, markRaw } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
import ElementPlus from "element-plus";
import Table from "@pureadmin/table";
import "@/style/reset.scss";
import "@/style/index.scss";
import "@/style/tailwind.css";
import "element-plus/dist/index.css";
import { store } from "@/store";
import { useUserStoreHook } from "@/store/modules/user";
import { i18n } from "@/plugins/i18n";
import { getPlatformConfig } from "@/config";
import { injectResponsiveStorage } from "@/utils/responsive";
import { perm } from "@/directives/perm";
import { IconifyIconOffline } from "@/components/ReIcon";
import { configureAdminGateway } from "@/platform/gateway";
import { createBackendGateway } from "@/platform/backend-gateway";
import { writeTenantCode } from "@/platform/tenant-code";
import WorkflowDocument from "@/views/workflow/WorkflowDocument.vue";

const pages = import.meta.glob("../src/views/*/*/index.vue");
const page = markRaw(
  (
    (await pages["../src/views/equipment/inspection/index.vue"]()) as {
      default: object;
    }
  ).default
);
const view = ref<{ instanceId: string; taskId?: string }>(),
  revision = ref(0);
const app = createApp({
  render: () =>
    useUserStoreHook().isAuthenticated
      ? view.value
        ? h(WorkflowDocument, {
            ...view.value,
            key: view.value.instanceId,
            onClose: () => (view.value = undefined)
          })
        : h("section", { style: "height:95vh;padding:10px" }, [
            h(page, { key: revision.value })
          ])
      : h("p", "登录验证")
});
const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: "/", component: page }]
});
const config = await getPlatformConfig(app);
app.component("IconifyIconOffline", IconifyIconOffline);
app.directive("perm", perm);
app.use(store).use(router).use(i18n).use(ElementPlus).use(Table);
await router.isReady();
injectResponsiveStorage(app, config);
document.body.setAttribute("layout", "vertical");
const user = useUserStoreHook();
const gateway = createBackendGateway(() => user.accessToken);
configureAdminGateway(gateway);
app.mount("#app");
Object.assign(window, {
  inspection: {
    challenge: async (tenant: string, account: string, lang: string) => {
      writeTenantCode(tenant);
      i18n.global.locale.value = lang === "en" ? "en" : "zh";
      return (
        await gateway.challenge(account, lang, new AbortController().signal)
      ).id;
    },
    login: (input: Parameters<typeof user.loginByUsername>[0]) =>
      user.loginByUsername(input),
    reload: () => {
      view.value = undefined;
      revision.value++;
    },
    open: (instanceId: string, taskId?: string) =>
      (view.value = { instanceId, taskId }),
    switchOrg: (org: string) => user.switchOrganization(org),
    authenticated: () => user.isAuthenticated
  }
});
