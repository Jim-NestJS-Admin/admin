import type { components } from "@/api/schema";
import type { Node } from "./model";

export type Source = components["schemas"]["WorkflowSource"];

export function workflowBinding(
  business: boolean,
  formDefinitionId: string,
  source?: Source
) {
  if (business)
    return source ? { businessType: source.businessType } : undefined;
  return formDefinitionId ? { formDefinitionId } : undefined;
}

export function needsFormSettings(node: Node) {
  return (
    node.actor?.type === "self_select" ||
    !!Object.keys(node.fieldPermissions ?? {}).length
  );
}
export function clearFormSettings(nodes: Node[]) {
  for (const node of nodes) {
    delete node.fieldPermissions;
    if (node.actor?.type === "self_select") delete node.actor;
  }
}
