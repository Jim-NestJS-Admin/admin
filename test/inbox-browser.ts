// 使用内存消息源，所有已读操作只在本页生效。
import { createApp, h } from "vue";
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
import Harness from "./InboxHarness.vue";
import LayNotice from "@/layout/components/lay-notice/index.vue";
import { IconifyIconOffline } from "@/components/ReIcon";

const workflow = new URLSearchParams(location.search).has("workflow");
const app = createApp(
  workflow
    ? {
        render: () => [
          h(
            "header",
            {
              style: "display:flex;justify-content:flex-end;align-items:center"
            },
            ["隔离消息", h(LayNotice)]
          ),
          h(RouterView)
        ]
      }
    : Harness
);
app.component("IconifyIconOffline", IconifyIconOffline);
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: "/:pathMatch(.*)*",
      component: workflow ? () => import("@/views/notify/message.vue") : Harness
    }
  ]
});
getPlatformConfig(app).then(async config => {
  if (workflow) {
    const { setup } = await import("./approval-fixture");
    setup(app);
    await router.push("/notify/message?tab=pending");
  }
  app.use(store).use(router).use(i18n).use(ElementPlus);
  await router.isReady();
  injectResponsiveStorage(app, config);
  document.body.setAttribute("layout", "vertical");
  document.documentElement.dataset.theme = "light";
  app.mount("#app");
});
