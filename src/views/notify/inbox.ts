import { defaultCell } from "../../components/Crud/model.mjs";
import type { components } from "@/api/schema";

export const inboxTabs = [
  { key: "notice", label: "status.pureNotify", empty: "status.pureNoNotify" },
  {
    key: "message",
    label: "status.pureMessage",
    empty: "status.pureNoMessage"
  },
  { key: "todo", label: "status.pureTodo", empty: "status.pureNoTodo" }
] as const;
export type InboxTab = (typeof inboxTabs)[number]["key"];

export type MailFolder = InboxTab | "all" | "security";
const securityEvent = "mcp.exempt";
export const notificationEventLabels = new Map<string, string>([
  ["task.failed", "scheduler.failure"],
  ["task.created", "notifications.event.taskCreated"],
  ["task.reminder", "notifications.event.taskReminder"],
  ["task.cancelled", "notifications.event.taskCancelled"],
  ["task.copied", "notifications.event.taskCopied"],
  ["instance.approved", "notifications.event.instanceApproved"],
  ["instance.returned", "notifications.event.instanceReturned"],
  ["instance.withdrawn", "notifications.event.instanceWithdrawn"],
  [securityEvent, "notifications.event.mcpExempt"]
]);
const workflowEvents = [...notificationEventLabels.keys()].filter(
  event => event !== securityEvent && event !== "task.failed"
);
const todoEvents = ["task.created", "task.reminder"];
const eventFilters = {
  notice: { op: "notIn", events: workflowEvents },
  security: { op: "in", events: [securityEvent] },
  message: {
    op: "in",
    events: workflowEvents.filter(event => !todoEvents.includes(event))
  },
  todo: { op: "in", events: todoEvents }
} as const;

export type Message = components["schemas"]["NotifyMessageRow"];

// 权限隐藏或脱敏的字段不能用于判断业务跳转。
export function messageView(row: Message) {
  function value<K extends keyof Message>(field: K): Message[K] | undefined {
    const cell = defaultCell(row, field);
    return cell.state === "visible" || cell.state === "readonly"
      ? row[field]
      : undefined;
  }
  const event = value("event");
  return {
    id: row.id,
    title: value("title"),
    event,
    eventLabel:
      notificationEventLabels.get(event) ?? "notifications.event.other",
    unread: value("readAt") === null,
    createdAt: value("createdAt"),
    instanceId: value("instanceId"),
    destination: messageDestination({
      event,
      instanceId: value("instanceId"),
      taskId: value("taskId")
    })
  };
}

export interface InboxSource {
  page: (
    body: components["schemas"]["NotifyMessagePageBody"],
    signal: AbortSignal
  ) => Promise<components["schemas"]["NotifyMessagePageResult"]>;
  info: (id: string, signal: AbortSignal) => Promise<Message>;
  read: (id: string | null, signal: AbortSignal, key: string) => Promise<void>;
}

export type InboxItem = ReturnType<typeof messageView>;

// 消息可读不代表能读审批单。带任务的通知还需要任务详情权限。
export function approvalTarget(
  item: InboxItem | undefined,
  canView: boolean,
  canTaskInfo: boolean
) {
  const target = item?.destination;
  if (
    target?.kind !== "workflow" ||
    !canView ||
    (target.taskId && !canTaskInfo)
  )
    return;
  return target;
}

export function inboxFilter(
  tab: MailFolder,
  unread = false,
  splitSecurity = false
) {
  if (tab === "all") {
    return unread
      ? {
          op: "and" as const,
          items: [{ field: "readAt", op: "isNull" as const }]
        }
      : undefined;
  }
  const { op, events } = eventFilters[tab];
  const values =
    splitSecurity && tab === "notice" ? [...events, securityEvent] : events;
  const items: components["schemas"]["QueryGroupDto"]["items"] = [
    {
      field: "event",
      op,
      // 接口的通用查询 DTO 运行时允许 in / notIn 接收数组。
      value:
        values as unknown as components["schemas"]["QueryConditionDto"]["value"]
    }
  ];
  if (unread) items.push({ field: "readAt", op: "isNull" });
  return { op: "and", items } as const;
}

export function messageDestination(row: {
  instanceId?: unknown;
  taskId?: unknown;
  event?: unknown;
}) {
  if (
    typeof row.instanceId !== "string" ||
    !/^[1-9]\d{0,19}$/.test(row.instanceId)
  )
    return;
  if (row.event === securityEvent)
    return { kind: "mcp", instanceId: row.instanceId } as const;
  if (!workflowEvents.some(event => event === row.event)) return;
  return {
    kind: "workflow",
    instanceId: row.instanceId,
    ...(typeof row.taskId === "string" && /^[1-9]\d{0,19}$/.test(row.taskId)
      ? { taskId: row.taskId }
      : {})
  } as const;
}
