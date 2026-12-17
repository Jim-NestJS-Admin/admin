// 使用审批工作台和内存路由，只记录测试页中的操作。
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
import { useWorkflowCounts } from "@/store/modules/workflow-counts";
import { useUserStoreHook } from "@/store/modules/user";
import { permission } from "@/platform/system/resources";
import { api } from "@/api/client";
import { resetSessionViews } from "@/platform/lifecycle";
import Workbench from "@/views/workflow/workbench.vue";
import schema from "./fixtures/t03-user-schema.json";
import { setup } from "./approval-fixture";
const english = new URLSearchParams(location.search).get("lang") === "en";
const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: "/workflow/instance", component: Workbench }]
});
const writes = ref<unknown[]>([]);
const user = useUserStoreHook();
const open = (id: number) =>
  router.push({
    path: "/workflow/instance",
    query: {
      instanceId: String(300 + id),
      ...(id < 5 || id >= 8 ? { taskId: String(20 + id) } : {})
    }
  });
const app = createApp({
  setup() {
    const { locale } = useI18n();
    if (english) locale.value = "en";
    return () => [
      ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(id =>
        h("button", { id: "task" + id, onClick: () => open(id) }, "切换" + id)
      ),
      h("button", { id: "reset", onClick: resetSessionViews }, "切组织"),
      h(
        "button",
        {
          id: "revokeRecall",
          onClick: () => {
            user.permissions = user.permissions.filter(
              p => p !== permission("workflowTaskRecall")
            );
          }
        },
        "收回权限"
      ),
      h(
        "button",
        {
          id: "revoke",
          onClick: () =>
            (user.permissions = user.permissions.filter(
              p => p !== permission("workflowTaskApprove")
            ))
        },
        "收回同意权限"
      ),
      h(
        "button",
        {
          id: "grant",
          onClick: () =>
            user.permissions.push(permission("workflowTaskApprove"))
        },
        "恢复同意权限"
      ),
      h(
        "button",
        {
          id: "readOnly",
          onClick: () => {
            user.permissions = user.permissions.filter(
              p => p !== permission("workflowInstanceResubmit")
            );
          }
        },
        "收回重提权限"
      ),
      h(
        "button",
        {
          id: "restore",
          onClick: () =>
            user.permissions.push(permission("workflowInstanceResubmit"))
        },
        "恢复重提权限"
      ),
      h("output", JSON.stringify(writes.value)),
      h(RouterView)
    ];
  }
});
setup(app);
user.permissions.push(
  permission("workflowTaskTransfer"),
  permission("workflowTaskRecall"),
  permission("workflowTaskRework"),
  permission("workflowInstanceResubmit"),
  permission("workflowInstanceWithdraw")
);
useWorkflowCounts().refreshPending = async () => {};
const record =
  (action: string) =>
  async (
    { body }: { body: unknown },
    config: { headers: Record<string, string> }
  ) => {
    if (!config.headers["Idempotency-Key"]) throw Error("缺少审批凭证");
    writes.value.push({ action, body });
    return { data: {} };
  };
const returnedForm = (id: string, values: Record<string, unknown> = {}) => ({
  name: "Approval " + id,
  fields: [
    {
      field: "memo",
      title: "Memo",
      type: "string",
      required: true,
      validation: {},
      options: []
    }
  ],
  fieldStates: { memo: "editable" },
  values: { memo: "Travel", ...values }
});
let leaveChecks = 0;
Object.assign(api, {
  workflowInstanceResubmit: record("resubmit"),
  workflowInstanceWithdraw: record("withdraw"),
  async workflowInstancePreview({
    body
  }: {
    body: { id: string; values: Record<string, unknown> };
  }) {
    if (body.values.memo === "offline") throw Error("crud.requestFailed");
    return { data: { form: returnedForm(body.id, body.values) } };
  },
  async sessionPreferenceGet() {
    return { data: { value: null } };
  },
  async workflowTaskSchema() {
    return {
      data: {
        ...schema,
        permPrefix: "workflow:task",
        actions: { page: schema.actions.page }
      }
    };
  },
  async workflowTaskPage() {
    return { data: { list: [], total: 0 } };
  },
  async workflowTaskInfo({ body }: { body: { id: string } }) {
    return {
      data: {
        id: body.id,
        kind: "approve",
        deadline: new Date(
          Date.now() + (body.id === "21" ? 15 : -1) * 60000
        ).toISOString(),
        status: ["28", "30"].includes(body.id) ? "approved" : "pending",
        round: 1,
        version: 1,
        instanceId: String(280 + Number(body.id))
      }
    };
  },
  async workflowInstanceDocument({ body }: { body: { id: string } }) {
    if (body.id === "307") {
      leaveChecks++;
      if (leaveChecks === 2) throw new Error("fixture");
      return {
        data: {
          instance: {
            id: body.id,
            applicantId: "17",
            status: "approved",
            round: 1,
            version: 2,
            businessType: "form/submission"
          },
          form: {
            name: "Approval 307",
            fields: [],
            fieldStates: {},
            values: {}
          },
          progress: [],
          attendanceStatus: leaveChecks < 3 ? "pending" : "recorded"
        }
      };
    }
    if (body.id === "305" || body.id === "306")
      return {
        data: {
          instance: {
            id: body.id,
            applicantId: "17",
            status: "returned",
            round: 2,
            version: 7,
            businessType: "form/submission"
          },
          form: returnedForm(body.id),
          progress: [],
          resumeRejected: body.id === "305"
        }
      };
    return {
      data: {
        instance: {
          id: body.id,
          applicantId: "18",
          status: "running",
          round: 1,
          version: 1
        },
        progress: [],
        form: {
          name: "Approval " + body.id,
          fields: [],
          fieldStates: {},
          values: {}
        },
        recallUntil:
          body.id === "308"
            ? new Date(Date.now() + 600000).toISOString()
            : body.id === "310"
              ? new Date(Date.now() - 60000).toISOString()
              : undefined,
        reworkTarget: body.id === "309" ? "Financial review" : undefined,
        allowTransfer: body.id === "301",
        allowCollaboration: body.id === "301",
        requireRejectComment: true,
        collaboration:
          body.id === "303" ? "consult" : body.id === "304" ? "sign" : undefined
      }
    };
  },
  async workflowDirectoryOrganizations() {
    return { data: { list: [] } };
  },
  async workflowDirectoryPage() {
    return {
      data: {
        list: [
          { id: "17", label: "Reviewer 17" },
          { id: "18", label: "Applicant 18" },
          { id: "24", label: "Reviewer 24" }
        ],
        total: 3
      }
    };
  },
  workflowTaskApprove: record("approve"),
  workflowTaskRecall: record("recall"),
  workflowTaskRework: record("rework"),
  workflowTaskReject: record("reject"),
  workflowTaskTransfer: record("transfer")
});
app
  .use(store)
  .use(i18n)
  .use(ElementPlus, { locale: english ? en : zh })
  .use(router);
await open(1);
await router.isReady();
app.mount("#app");
