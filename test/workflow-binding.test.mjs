import assert from "node:assert/strict";
import test from "node:test";
import {
  workflowBinding,
  needsFormSettings,
  clearFormSettings
} from "../src/views/workflow/binding.ts";
test("单据流程只发送已获授权的来源，不提交旧表单编号或字段值", () => {
  const source = { businessType: "cms/content", fields: [{ field: "title" }] };
  assert.deepEqual(workflowBinding(true, "12", source), {
    businessType: "cms/content"
  });
  assert.equal(workflowBinding(true, "12"), undefined);
  assert.deepEqual(workflowBinding(false, "12", source), {
    formDefinitionId: "12"
  });
  assert.equal(workflowBinding(false, "", source), undefined);
});
test("切换为单据仅清除表单授权和自选人，保留固定审批人", () => {
  const actor = { type: "users", ids: ["8"] };
  const nodes = [
    {
      actor,
      fieldPermissions: { title: "editable" },
      requiredFields: ["title"]
    },
    { actor: { type: "self_select" } }
  ];
  assert.ok(nodes.every(needsFormSettings));
  clearFormSettings(nodes);
  assert.deepEqual(nodes, [{ actor }, {}]);
  assert.ok(!nodes.some(needsFormSettings));
});
