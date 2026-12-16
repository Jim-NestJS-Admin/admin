// 仅供收件箱和审批工作台隔离测试使用，阻断所有真实接口请求。
import type { App } from "vue";
import { api } from "@/api/client";
import { useWorkflowCounts } from "@/store/modules/workflow-counts";
import type { components } from "@/api/schema";
import { perm } from "@/directives/perm";
import { useUserStoreHook } from "@/store/modules/user";
import { permission } from "@/platform/system/resources";

export function setup(app: App) {
  app.directive("perm", perm);
  for (const key of Object.keys(api)) {
    Object.assign(api, {
      [key]: async () => {
        throw Error("隔离验收未配置此操作");
      }
    });
  }
  const user = useUserStoreHook();
  user.userId = "17";
  user.permissions = [
    permission("notifyMessagePage"),
    permission("notifyMessageRead"),
    permission("workflowTaskPage"),
    permission("workflowTaskInfo"),
    permission("workflowInstanceDocument"),
    permission("workflowInstancePage"),
    permission("workflowInstanceStart"),
    permission("workflowTaskApprove"),
    permission("workflowTaskReject")
  ];
  const tasks = ["采购申请", "差旅申请"].map((name, i) => ({
    id: String(21 + i),
    instanceId: String(301 + i),
    name,
    kind: "approve",
    status: "pending",
    round: 1,
    version: 1,
    deadline: new Date(Date.now() + (i ? -1 : 15) * 60000).toISOString(),
    createdAt: new Date().toISOString()
  }));
  const messages = tasks.map(task => ({
    id: task.id,
    title: task.name,
    event: "task.created",
    instanceId: task.instanceId,
    taskId: task.id,
    createdAt: task.createdAt,
    readAt: null as string | null
  }));
  for (const [index, event] of [
    "task.failed",
    "mcp.exempt",
    "instance.approved"
  ].entries())
    messages.push({
      ...messages[0],
      id: String(30 + index),
      title: ["定时任务执行失败", "免确认操作通知", "采购审批结果"][index],
      event
    });
  const counts = useWorkflowCounts();
  counts.refreshUnread = async () => {
    counts.unread = messages.filter(item => !item.readAt).length;
  };
  void counts.refreshUnread();
  const page = (list: unknown[]) => ({ data: { list, total: list.length } });
  Object.assign(api, {
    async workflowTaskPage({
      body
    }: {
      body: { eq: { status?: string }; keyword?: string };
    }) {
      return page(
        tasks.filter(
          task =>
            task.status === (body.eq.status ?? "approved") &&
            task.name.includes(body.keyword ?? "")
        )
      );
    },
    async workflowTaskInfo({ body }: { body: { id: string } }) {
      return { data: { ...tasks.find(task => task.id === body.id) } };
    },
    async workflowInstanceDocument({
      body
    }: {
      body: { id: string; taskId: string };
    }) {
      const task = tasks.find(
        task => task.id === body.taskId && task.instanceId === body.id
      );
      if (!task) throw Error("任务与申请不匹配");
      return {
        data: {
          instance: {
            id: body.id,
            applicantId: "18",
            status: task.status === "pending" ? "running" : "approved",
            round: 1,
            version: 1
          },
          progress: [],
          form: {
            name: "隔离验收 · " + task.name,
            fields: [{ field: "reason", title: "事由", options: [] }],
            fieldStates: { reason: "readonly" },
            values: { reason: "仅使用内存样例，未连接业务接口" }
          }
        }
      };
    },
    async workflowTaskApprove(
      { body }: { body: { id: string; version: number } },
      config: { headers: Record<string, string> }
    ) {
      const task = tasks.find(item => item.id === body.id);
      if (
        !task ||
        task.status !== "pending" ||
        body.version !== task.version ||
        !config.headers["Idempotency-Key"]
      )
        throw Error("重复提交或缺少审批凭证");
      task.status = "approved";
      return { data: {} };
    },
    async notifyMessagePage({
      body
    }: {
      body: components["schemas"]["NotifyMessagePageBody"];
    }) {
      return page(
        messages.filter(
          item =>
            (!body.keyword || item.title.includes(body.keyword)) &&
            (body.where?.items ?? []).every(rule => {
              if (!("field" in rule)) return true;
              if (rule.field === "readAt") return !item.readAt;
              return (
                Array.isArray(rule.value) &&
                rule.value.includes(item.event) === (rule.op === "in")
              );
            })
        )
      );
    },
    async notifyMessageRead({ body }: { body: { id: string } }) {
      const item = messages.find(item => item.id === body.id);
      if (!item) throw Error("消息不存在");
      item.readAt = new Date().toISOString();
      return { data: {} };
    },
    async notifyMessageReadAll() {
      for (const item of messages) item.readAt ??= new Date().toISOString();
      return { data: {} };
    },
    async notifyMessageInfo({ body }: { body: { id: string } }) {
      return { data: messages.find(m => m.id === body.id) };
    },
    async workflowInstancePage() {
      return page([]);
    },
    async workflowInstanceDraftPage() {
      return page([]);
    }
  });
}
