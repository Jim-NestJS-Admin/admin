import type { CrudQuery, CrudRecord } from "@/components/Crud/types";
import { defaultCell } from "../../components/Crud/model.mjs";

export type ApprovalFolder = "pending" | "mine" | "processed" | "copy";
export interface ApprovalTarget {
  instanceId: string;
  taskId?: string;
}

// 与工作台共享查询范围。待办按真实任务取数，催办通知不会重复计入。
export function approvalQuery(
  folder: ApprovalFolder,
  userId: string,
  query: CrudQuery
): CrudQuery {
  const scope =
    folder === "mine"
      ? { applicantId: userId }
      : folder === "pending"
        ? { kind: "approve", status: "pending" }
        : folder === "copy"
          ? { kind: "copy", status: "copied" }
          : { kind: "approve" };
  return {
    ...query,
    equality: { ...query.equality, ...scope },
    ...(folder === "processed"
      ? {
          advanced: {
            op: "and",
            items: [
              {
                op: "or",
                items: ["approved", "rejected", "transferred"].map(value => ({
                  field: "status",
                  op: "eq",
                  value
                }))
              },
              ...(query.advanced ? [query.advanced] : [])
            ]
          }
        }
      : {})
  };
}

export function approvalItem(row: CrudRecord, folder: ApprovalFolder) {
  function read(field: string) {
    const { state } = defaultCell(row, field);
    const value = row[field];
    return (state === "visible" || state === "readonly") &&
      typeof value === "string"
      ? value
      : undefined;
  }
  const id = read("id");
  const mine = folder === "mine";
  const instanceId = mine ? id : read("instanceId");
  const valid = (value?: string): value is string =>
    !!value && /^[1-9]\d{0,19}$/.test(value);
  const target: ApprovalTarget | undefined =
    valid(id) && valid(instanceId)
      ? { instanceId, ...(!mine ? { taskId: id } : {}) }
      : undefined;
  return {
    id,
    target,
    name: read("name"),
    deadline:
      folder === "pending" && read("status") === "pending"
        ? read("deadline")
        : undefined,
    status: read("status"),
    time: (folder === "processed" && read("completedAt")) || read("createdAt")
  };
}
