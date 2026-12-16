import assert from "node:assert/strict";
import test from "node:test";
import {
  approvalItem,
  approvalQuery
} from "../src/views/workflow/approval-list.ts";
import { inboxFilter } from "../src/views/notify/inbox.ts";
const base = {
  pageNumber: 2,
  pageSize: 20,
  search: "请假",
  sorting: [],
  equality: {}
};
test("工作台和消息中心共用真实任务范围，不根据未读通知推导待办", () => {
  const pending = approvalQuery("pending", "5", {
    ...base,
    equality: { status: "approved" }
  });
  assert.deepEqual(pending.equality, { kind: "approve", status: "pending" });
  assert.equal(pending.search, "请假");
  assert.equal(pending.pageNumber, 2);
  assert.deepEqual(approvalQuery("copy", "5", base).equality, {
    kind: "copy",
    status: "copied"
  });
  assert.deepEqual(
    approvalQuery("mine", "5", { ...base, equality: { applicantId: "6" } })
      .equality,
    { applicantId: "5" }
  );
});
test("已办限定同意、驳回和转交，保留附加筛选", () => {
  const filter = {
    op: "and",
    items: [{ field: "name", op: "eq", value: "报销" }]
  };
  const { advanced, equality } = approvalQuery("processed", "5", {
    ...base,
    advanced: filter
  });
  assert.deepEqual(equality, { kind: "approve" });
  assert.equal(advanced.op, "and");
  assert.equal(advanced.items[0].op, "or");
  assert.deepEqual(
    advanced.items[0].items.map(x => x.value),
    ["approved", "rejected", "transferred"]
  );
  assert.deepEqual(advanced.items[1], filter);
});
test("任务使用任务与实例双编号，申请只使用实例编号，隐藏或脱敏不可用于导航", () => {
  const row = {
    id: "27",
    instanceId: "93",
    name: "采购",
    createdAt: "2026-12-12",
    completedAt: "2026-12-13"
  };
  assert.deepEqual(approvalItem(row, "pending").target, {
    instanceId: "93",
    taskId: "27"
  });
  assert.deepEqual(approvalItem(row, "mine").target, { instanceId: "27" });
  assert.equal(approvalItem(row, "processed").time, row.completedAt);
  for (const state of ["hidden", "masked"]) {
    const item = approvalItem(
      { ...row, _fieldState: { name: state, instanceId: state } },
      "copy"
    );
    assert.equal(item.name, undefined);
    assert.equal(item.target, undefined);
  }
  assert.equal(approvalItem({ ...row, id: "-2" }, "pending").target, undefined);
  assert.equal(
    approvalItem({ ...row, instanceId: undefined }, "pending").target,
    undefined
  );
});
test("消息中心安全通知与系统通知分开，铃铛兼容原有分类", () => {
  const security = inboxFilter("security", true, true);
  assert.deepEqual(security.items[0].value, ["mcp.exempt"]);
  assert.equal(security.items[1].field, "readAt");
  assert.ok(
    inboxFilter("notice", false, true).items[0].value.includes("mcp.exempt")
  );
  assert.ok(!inboxFilter("notice").items[0].value.includes("mcp.exempt"));
});

test("待办才显示可读的截止时间，已办不能保留超时标记", () => {
  const item = {
    id: "123",
    instanceId: "9",
    status: "pending",
    deadline: "2026-12-17T15:00:00Z"
  };
  assert.equal(approvalItem(item, "pending").deadline, item.deadline);
  assert.equal(
    approvalItem({ ...item, status: "cancelled" }, "pending").deadline,
    undefined
  );
  assert.equal(approvalItem(item, "processed").deadline, undefined);
});
