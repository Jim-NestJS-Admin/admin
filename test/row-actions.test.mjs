import test from "node:test";
import assert from "node:assert/strict";
import { splitRowActions } from "../src/components/Crud/row-actions.mjs";
import { rowActionLayout } from "../src/components/Crud/model.mjs";

const info = { key: "info", placement: "primary" };
const edit = { key: "edit", permission: "write" };
const remove = { key: "delete", danger: true, permission: "write" };
const submit = { key: "submit", placement: "primary" };
const progress = { key: "progress", placement: "primary" };

test("T203 普通表和虚拟表共用两列直达操作，额外操作不改变列宽", () => {
  for (const count of [2, 3, 8]) {
    assert.equal(rowActionLayout(false, count, undefined, false).width, 160);
    assert.equal(rowActionLayout(false, count, undefined, true).width, 224);
  }
  assert.deepEqual(
    splitRowActions([info, edit, remove], false, () => true),
    { inline: [info, edit], more: [remove] }
  );
});
test("T203 审批优先，重提仍能查看原流程，危险操作始终置底", () => {
  const actions = [info, edit, remove, submit, progress];
  assert.deepEqual(
    splitRowActions(actions, false, () => true),
    { inline: [info, submit], more: [edit, progress, remove] }
  );
  assert.deepEqual(
    splitRowActions([info, progress], false, () => true),
    { inline: [info, progress], more: [] }
  );
  assert.deepEqual(
    splitRowActions(actions, true, () => true),
    { inline: [info], more: [edit, submit, progress, remove] }
  );
});
test("T203 无权及隐藏项不占位，禁用项保留，空菜单消失", () => {
  const check = () => false;
  const copy = { key: "copy", placement: "more" };
  const busy = { ...progress, disabled: true };
  assert.deepEqual(
    splitRowActions(
      [info, edit, remove, { ...submit, visible: false }, busy],
      false,
      check
    ),
    { inline: [info, busy], more: [] }
  );
  assert.deepEqual(splitRowActions([edit, remove], false, check), {
    inline: [],
    more: []
  });
  assert.deepEqual(
    splitRowActions([remove, copy], false, () => true),
    { inline: [], more: [copy, remove] }
  );
});
