import { generatedCrud } from "@/platform/generated-crud";
import type { CrudPort } from "@/components/Crud/types";
import { approvalQuery, type ApprovalFolder } from "./approval-list";

export function approvalPort(folder: ApprovalFolder, userId: string): CrudPort {
  const { port } = generatedCrud(
    folder === "mine" ? "workflowInstance" : "workflowTask"
  );
  return {
    describe: port.describe,
    detail: port.detail,
    preferences: port.preferences,
    list: (query, signal) =>
      port.list(approvalQuery(folder, userId, query), signal)
  };
}
