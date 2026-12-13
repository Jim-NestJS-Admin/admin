import test from "node:test";
import assert from "node:assert/strict";
import { inboxFilter, messageView } from "../src/views/notify/inbox.ts";

test("全部和未读独立筛选，审批催办只进待办", () => {
  assert.equal(inboxFilter("all"), undefined);
  assert.deepEqual(inboxFilter("all", true).items, [
    { field: "readAt", op: "isNull" }
  ]);
  assert.ok(inboxFilter("todo").items[0].value.includes("task.reminder"));
  assert.ok(!inboxFilter("message").items[0].value.includes("task.reminder"));
  assert.equal(inboxFilter("notice", true).items[1].field, "readAt");
});
test("仅使用可读的事件和合法编号决定消息去向", () => {
  const row = {
    id: "9",
    event: "task.created",
    instanceId: "31",
    taskId: "8",
    readAt: null
  };
  assert.deepEqual(messageView(row).destination, {
    kind: "workflow",
    instanceId: "31",
    taskId: "8"
  });
  assert.deepEqual(messageView({ ...row, event: "mcp.exempt" }).destination, {
    kind: "mcp",
    instanceId: "31"
  });
  assert.equal(
    messageView({ ...row, instanceId: "-1" }).destination,
    undefined
  );
  assert.equal(
    messageView({ ...row, event: "task.failed" }).destination,
    undefined
  );
  assert.equal(
    messageView({ ...row, _fieldState: { instanceId: "masked" } }).destination,
    undefined
  );
  const hidden = messageView({
    ...row,
    title: "隐藏消息",
    _fieldState: { title: "hidden", event: "hidden", readAt: "hidden" }
  });
  assert.equal(hidden.title, undefined);
  assert.equal(hidden.destination, undefined);
  assert.equal(hidden.unread, false);
});
