// 仅供测试页面使用。所有委托数据和操作仅保留在当前页面内。
import { createApp, h, ref } from "vue";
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
import { api, type OperationBody } from "@/api/client";
import { resetSessionViews } from "@/platform/lifecycle";
import DelegationSettings from "@/views/workflow/DelegationSettings.vue";
const params = new URLSearchParams(location.search);
const english = params.get("lang") === "en";
const saves = ref<string[]>([]);
const mounted = ref(true);
const last = ref<OperationBody<"workflowTaskSaveDelegation">>();
for (const key of Object.keys(api))
  Object.assign(api, {
    [key]: async () => {
      throw Error("本机组件测试禁止调用实际服务");
    }
  });
Object.assign(api, {
  async workflowTaskDelegation() {
    if (params.has("blank")) return { data: { version: 0 } };
    const now = Date.now();
    return {
      data: {
        version: 1,
        delegateId: "24",
        startsAt: now + 30000,
        endsAt: now + Number(params.get("days") ?? 1) * 86400000
      }
    };
  },
  async workflowDirectoryOrganizations() {
    return { data: { list: [] } };
  },
  async workflowDirectoryPage() {
    return { data: { list: [{ id: "24", label: "Test member" }], total: 1 } };
  },
  async workflowTaskSaveDelegation({
    body
  }: {
    body: OperationBody<"workflowTaskSaveDelegation">;
  }) {
    last.value = body;
    saves.value.push(body.enabled ? "save" : "stop");
    return { data: { version: 2 } };
  }
});
createApp({
  setup() {
    const { locale } = useI18n();
    if (english) locale.value = "en";
    return () => [
      mounted.value ? h(DelegationSettings) : null,
      h("button", { id: "reset", onClick: resetSessionViews }, "切换组织"),
      h(
        "button",
        { id: "unmount", onClick: () => (mounted.value = false) },
        "离开工作台"
      ),
      h(
        "output",
        { "data-body": JSON.stringify(last.value) },
        saves.value.join(",")
      )
    ];
  }
})
  .use(store)
  .use(i18n)
  .use(ElementPlus, { locale: english ? en : zh })
  .mount("#app");
