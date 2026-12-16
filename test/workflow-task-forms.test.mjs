import assert from "node:assert/strict";
import test from "node:test";
import {
  editableAnswers,
  issueTitle,
  taskFormBinding
} from "../src/views/workflow/task-forms.ts";

test("绑定办理表单会关闭跳过策略，保留已有的兜底人", () => {
  assert.deepEqual(taskFormBinding("5", "pass"), {
    taskFormId: "5",
    skipRepeated: false,
    empty: "stop"
  });
  assert.equal(taskFormBinding("5", "administrator").empty, "administrator");
  assert.equal(JSON.stringify(taskFormBinding("", "stop")), "{}");
});
test("联动刷新后不回传脱敏、隐藏或不可编辑的字段，保留布尔和数字", () => {
  assert.deepEqual(
    editableAnswers({
      values: { a: 0, b: false, c: "***", d: "旧值", e: "编号" },
      fieldStates: { a: "editable", b: "editable", c: "masked", e: "readonly" }
    }),
    { a: 0, b: false }
  );
});
test("主表和办理表单的同名字段分别显示各自的错误标题", () => {
  const doc = {
    form: { fields: [{ field: "note", title: "采购事由" }] },
    taskForm: { fields: [{ field: "note", title: "预算科目" }] }
  };
  assert.equal(issueTitle(doc, "taskValues.note"), "预算科目");
  assert.equal(issueTitle(doc, "data.note"), "采购事由");
  assert.equal(issueTitle(doc, "values.note"), "采购事由");
});
