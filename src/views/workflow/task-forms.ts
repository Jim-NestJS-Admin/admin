import type { Document, Node } from "./model";

// 绑定后每个待办都必须由人办理，解绑不恢复旧的自动通过策略。
export function taskFormBinding(
  id: string,
  empty: Node["empty"]
): Partial<Node> {
  return id
    ? {
        taskFormId: id,
        skipRepeated: false,
        empty: empty === "pass" ? "stop" : empty
      }
    : { taskFormId: undefined };
}

export function editableAnswers(form: NonNullable<Document["taskForm"]>) {
  return Object.fromEntries(
    Object.entries(form.values).filter(
      ([key]) => form.fieldStates[key] === "editable"
    )
  );
}

export function issueTitle(doc: Document | undefined, path: string) {
  const [scope, key] = path.split(".");
  if (scope !== "taskValues" && scope !== "data" && scope !== "values") return;
  const form = scope === "taskValues" ? doc?.taskForm : doc?.form;
  return form?.fields.find(field => field.field === key)?.title ?? form?.name;
}
