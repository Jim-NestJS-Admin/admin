// 使用内存路由和本地计数，点击徽标不会进入真实审批页。
import { createApp } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
import VueTippy from "vue-tippy";
import ElementPlus from "element-plus";
import "@/style/reset.scss";
import "@/style/index.scss";
import "@/style/tailwind.css";
import "element-plus/dist/index.css";
import { store } from "@/store";
import { i18n } from "@/plugins/i18n";
import { getPlatformConfig } from "@/config";
import { injectResponsiveStorage } from "@/utils/responsive";
import Harness from "./MenuHarness.vue";

const app = createApp(Harness);
const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: "/:pathMatch(.*)*", component: Harness }]
});
getPlatformConfig(app).then(async config => {
  app.use(store).use(router).use(i18n).use(ElementPlus).use(VueTippy);
  await router.isReady();
  injectResponsiveStorage(app, config);
  document.body.setAttribute("layout", "vertical");
  app.mount("#app");
});
