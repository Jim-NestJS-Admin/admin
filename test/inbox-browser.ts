// 使用内存消息源，所有已读操作只在本页生效。
import { createApp } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";

import ElementPlus from "element-plus";
import "@/style/reset.scss";
import "@/style/index.scss";
import "@/style/tailwind.css";
import "element-plus/dist/index.css";
import { store } from "@/store";
import { i18n } from "@/plugins/i18n";
import { getPlatformConfig } from "@/config";
import { injectResponsiveStorage } from "@/utils/responsive";
import Harness from "./InboxHarness.vue";

const app = createApp(Harness);
const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: "/:pathMatch(.*)*", component: Harness }]
});
getPlatformConfig(app).then(async config => {
  app.use(store).use(router).use(i18n).use(ElementPlus);
  await router.isReady();
  injectResponsiveStorage(app, config);
  document.body.setAttribute("layout", "vertical");
  document.documentElement.dataset.theme = "light";
  app.mount("#app");
});
