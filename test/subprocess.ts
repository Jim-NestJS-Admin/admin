// 使用流程设计器与内存路由，只记录测试页中的操作。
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
import { permission } from "@/platform/system/resources";
import { api } from "@/api/client";
import WorkflowEditor from "@/views/workflow/WorkflowEditor.vue";
import { setup } from "./approval-fixture";

const english = new URLSearchParams(location.search).get("lang") === "en";
const step = {
  id: "review",
  type: "approve",
  name: "Review",
  actor: { type: "applicant" },
  mode: "all",
  empty: "stop",
  rejectTo: "applicant",
  skipRepeated: false
};
const workflow = (
  id: string,
  code: string,
  revision: number,
  options: object = {}
) => ({
  id,
  code,
  revision,
  formDefinitionId: "7",
  name: code,
  status: "published",
  designer: { schemaVersion: 1, nodes: [step], ...options }
});
const current = workflow("42", "Contract", 2, {
  subprocessId: "11",
  nodes: [step, { ...step, id: "sub11_0", name: "[Compliance v1] Review" }]
});
const list = [
  workflow("41", "Contract", 1),
  workflow("12", "Compliance", 2),
  workflow("22", "Nested", 1, { subprocessId: "11" }),
  workflow("23", "Branch", 1, { nodes: [{ type: "condition", branches: [] }] }),
  { ...workflow("24", "Private", 1), designer: undefined },
  { ...workflow("25", "Checklist", 1), formDefinitionId: "8" }
];
const forms = [
  {
    id: "7",
    name: "Purchase",
    designer: { linkages: [{ target: "linkedDay" }] },
    revision: 1,
    fields: [
      {
        field: "owner",
        title: "Owner",
        type: "string",
        component: "input",
        visible: true,
        required: true
      },
      {
        field: "fromDay",
        title: "Leave start",
        type: "date",
        required: true,
        visible: true
      },
      {
        field: "toDay",
        title: "Leave end",
        type: "date",
        required: true,
        visible: true
      },
      {
        field: "linkedDay",
        title: "Linked date",
        type: "date",
        required: true,
        visible: true
      },
      {
        field: "optionalDay",
        title: "Optional date",
        type: "date",
        required: false,
        visible: true
      }
    ]
  },
  { id: "8", name: "Expense", revision: 1, fields: [] }
];
const writes = ref<unknown[]>([]);
const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: "/",
      component: {
        render: () =>
          h(WorkflowEditor, {
            mode: "revise",
            record:
              current as unknown as import("@/views/workflow/model").Definition
          })
      }
    }
  ]
});
const app = createApp({
  setup() {
    if (english) useI18n().locale.value = "en";
    return () => [h(RouterView), h("output", JSON.stringify(writes.value))];
  }
});
setup(app);
const user = useUserStoreHook();
user.accessToken = crypto.randomUUID();
user.expiresAt = Date.now() + 3600000;
user.permissions.push(
  permission("workflowDefinitionInfo"),
  permission("workflowDefinitionInspect"),
  permission("workflowDefinitionRevise")
);
Object.assign(api, {
  async workflowDirectoryPage({ body }: { body: { kind: string } }) {
    if (body.kind !== "orgs") throw Error("Expected departments");
    return { data: { list: [{ id: "32", label: "Operations" }], total: 1 } };
  },
  async formDefinitionInfo({ body }: { body: { id: string } }) {
    return { data: forms.find(x => x.id === body.id) };
  },
  async formDefinitionPage() {
    return { data: { list: forms, total: forms.length } };
  },
  async workflowDefinitionInfo({ body }: { body: { id: string } }) {
    if (body.id !== "11") throw Error("分页已有的版本不需要逐个请求详情");
    return { data: workflow("11", "Compliance", 1) };
  },
  async workflowDefinitionPage({
    body
  }: {
    body: { eq: { formDefinitionId: string; status: string } };
  }) {
    if (body.eq.status !== "published") throw Error("只能选择发布版本");
    const rows = !body.eq.formDefinitionId ? list : [];
    return { data: { list: rows, total: rows.length } };
  },
  async workflowDefinitionInspect() {
    return { data: {} };
  },
  async workflowDefinitionRevise({ body }: { body: unknown }) {
    writes.value.push(body);
    return { data: {} };
  }
});
app
  .use(store)
  .use(i18n)
  .use(ElementPlus, { locale: english ? en : zh });
await router.push("/");
app.use(router);
await router.isReady();
app.mount("#app");
