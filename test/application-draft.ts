// 使用申请草稿与内存路由，所有操作仅在当前测试页面生效。
import { createApp, h, ref } from "vue";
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

import { useUserStoreHook } from "@/store/modules/user";
import { api } from "@/api/client";
import { RequestFailure } from "@/utils/http";
import { permission } from "@/platform/system/resources";
import { resetSessionViews } from "@/platform/lifecycle";
import StartApplication from "@/views/workflow/StartApplication.vue";
import { setup } from "./approval-fixture";

const params = new URLSearchParams(location.search);
const english = params.get("lang") === "en";
const legacy = params.get("legacy");
const routing = params.has("routing");
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      name: "WorkflowApplicationDraft",
      path: "/workflow/apply/draft/:id",
      component: StartApplication
    },
    { path: "/workflow/instance", component: { render: () => h("p", "Done") } }
  ]
});
const user = useUserStoreHook();
const writes = ref<unknown[]>([]);
const mode = ref("normal");
let release: (() => void) | undefined;
const app = createApp({
  setup() {
    const { locale } = useI18n();
    if (english) locale.value = "en";
    return () => [
      ...["normal", "few", "error", "hold", "empty"].map(value =>
        h("button", { id: value, onClick: () => (mode.value = value) }, value)
      ),
      h("button", { id: "release", onClick: () => release?.() }, "返回旧预览"),
      h("button", { id: "reset", onClick: resetSessionViews }, "切换组织"),
      h(
        "button",
        {
          id: "revoke",
          onClick: () =>
            (user.permissions = user.permissions.filter(
              id => id !== permission("workflowInstanceStartApplication")
            ))
        },
        "撤销权限"
      ),
      h("output", JSON.stringify(writes.value)),
      h(RouterView)
    ];
  }
});
setup(app);
const draft = {
  id: "52",
  definitionId: "29",
  version: 3,
  selections: routing ? {} : { panel: legacy ? ["1", "1"] : ["1", "4"] },
  values: { reason: "Draft note" }
};
const record =
  (action: string) =>
  async (
    { body }: { body: unknown },
    config: { headers: Record<string, string> }
  ) => {
    if (!config.headers["Idempotency-Key"]) throw Error("缺少幂等键");
    writes.value.push({ action, body });
    return {
      data: action === "draft" ? { ...draft, version: 4 } : { id: "876" }
    };
  };
Object.assign(api, {
  async workflowInstanceDraftInfo() {
    return { data: structuredClone(draft) };
  },
  async workflowDefinitionAvailable({
    body
  }: {
    body: { selections?: { panel?: string[] } };
  }) {
    if (legacy && body.selections?.panel?.join() === "1,1")
      throw new RequestFailure({
        status: Number(legacy),
        code: null,
        message: "crud.recordUnavailable",
        data: null
      });
    const state = mode.value;
    if (state === "error") throw Error("crud.requestFailed");
    if (state === "hold")
      await new Promise<void>(resolve => {
        release = resolve;
      });
    if (state === "empty") return { data: { list: [], total: 0 } };
    const candidates = (
      state === "few" || state === "hold" ? ["1"] : ["1", "2", "3"]
    ).map(id => ({ id, name: "Reviewer " + id }));
    const field = {
      field: "reason",
      component: "input",
      title: "Note",
      type: "string",
      validation: {},
      visible: true,
      options: []
    };
    const routedFields = routing
      ? ["owner", "department"].map((key, i) => ({
          ...field,
          field: key,
          required: true,
          title: english
            ? ["Reviewer", "Department"][i]
            : ["项目负责人", "申请部门"][i]
        }))
      : [];
    return {
      data: {
        list: [
          {
            id: "29",
            formDefinitionId: "17",
            name: "Panel review",
            progress: [],
            form: {
              fields: [field, ...routedFields],
              designer: {
                rule: [
                  { field: "reason", type: "input", title: "Note" },
                  ...routedFields.map(f => ({
                    field: f.field,
                    type: "input",
                    title: f.title
                  }))
                ]
              }
            },
            selections: routing
              ? [
                  {
                    id: "member",
                    field: "owner",
                    name: "Person",
                    candidates: [
                      { id: "21", name: english ? "Alex Chen" : "陈小满" }
                    ]
                  },
                  {
                    id: "leader",
                    field: "department",
                    name: "Leader",
                    candidates: [
                      { id: "32", name: english ? "Operations" : "运营部" }
                    ]
                  }
                ]
              : [{ id: "panel", name: "Review", minApprovals: 2, candidates }]
          }
        ],
        total: 1
      }
    };
  },
  workflowInstanceDraftSave: record("draft"),
  workflowInstanceStartApplication: record("start")
});
app
  .use(store)
  .use(i18n)
  .use(ElementPlus, { locale: english ? en : zh });
await router.push("/workflow/apply/draft/52");
app.use(router);
await router.isReady();
app.mount("#app");
