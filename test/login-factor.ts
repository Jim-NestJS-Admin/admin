// 独立入口仅记录请求次数和动态码处理结果，不保留登录凭据。
import { createApp, h, ref } from "vue";
import { createMemoryHistory, createRouter, RouterView } from "vue-router";
import ElementPlus from "element-plus";
import "@/style/reset.scss";
import "@/style/index.scss";
import "@/style/tailwind.css";
import "element-plus/dist/index.css";
import { store } from "@/store";
import { i18n } from "@/plugins/i18n";
import { getPlatformConfig } from "@/config";
import { injectResponsiveStorage } from "@/utils/responsive";
import { IconifyIconOffline } from "@/components/ReIcon";
import { configureAdminGateway } from "@/platform/gateway";
import { createBackendGateway } from "@/platform/backend-gateway";
import "@/router";
import Login from "@/views/login/index.vue";

const params = new URLSearchParams(location.search);
let release: (() => void) | undefined;
const calls = ref({
  hint: 0,
  options: 0,
  social: 0,
  signIn: 0,
  trimmed: false,
  omitted: false,
  challenge: 0
});
async function rejectSocial(): Promise<never> {
  calls.value.social++;
  throw new Error("fixture");
}
configureAdminGateway({
  ...createBackendGateway(() => ""),
  async tenantHint() {
    calls.value.hint++;
    if (params.has("slow"))
      await new Promise<void>(resolve => {
        release = resolve;
      });
    if (params.has("fail") && calls.value.hint === 1)
      throw new Error("fixture");
    if (params.has("domain"))
      return {
        mode: "domain",
        tenant: { code: "bound", name: "绑定租户" },
        secondFactor: true,
        rememberDays: [1]
      };
    return {
      mode: "code",
      secondFactor: params.has("otp"),
      authenticatorAvailable: params.has("optional"),
      rememberDays: [1, 7]
    };
  },
  async challenge() {
    calls.value.challenge++;
    return {
      id: crypto.randomUUID(),
      image:
        "data:image/svg+xml;base64," +
        btoa(
          '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="40"/>'
        )
    };
  },
  async signIn(input) {
    calls.value.signIn++;
    if (params.has("pauseLogin"))
      await new Promise<void>(resolve => {
        release = resolve;
      });
    calls.value.trimmed = input.oneTimePassword === "987123";
    calls.value.omitted = !("oneTimePassword" in input);
    throw new Error("fixture");
  },
  signInWecom: rejectSocial,
  signInSocial: rejectSocial,
  wecomStart: rejectSocial,
  async socialLoginOptions() {
    calls.value.options++;
    return {
      platforms: ["wecom", "dingtalk", "feishu"],
      legacyWecom: false
    };
  },
  socialLoginStart: rejectSocial
});
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: "/login",
      name: "Login",
      component: Login,
      meta: { title: "Login" }
    }
  ]
});
const app = createApp({
  render: () =>
    h("div", [
      h(RouterView),
      h("aside", { hidden: true }, [
        h("button", { id: "release", onClick: () => release?.() }),
        h("output", JSON.stringify(calls.value))
      ])
    ])
});
app.component("IconifyIconOffline", IconifyIconOffline);
const config = await getPlatformConfig(app);
injectResponsiveStorage(app, config);
await router.push("/login");
app.use(store).use(i18n).use(ElementPlus).use(router);
await router.isReady();
app.mount("#app");
