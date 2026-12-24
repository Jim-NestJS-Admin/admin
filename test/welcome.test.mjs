import test from "node:test";
import assert from "node:assert/strict";
import {
  layout,
  overview,
  pageGroups,
  recentEvents
} from "../src/views/welcome/overview.ts";

const now = new Date(2026, 11, 22, 11);
const row = (day, extra = {}) => ({
  createdAt: new Date(2026, 11, day, 10).toISOString(),
  action: "system:user:create",
  durationMs: 25,
  recordCount: 2,
  success: true,
  ...extra
});

test("工作台按本地自然日筛选，耗时和成功率按操作加权，排除未来时间", () => {
  const sample = [
    row(22),
    row(22),
    row(16, { durationMs: 10, success: false }),
    row(15),
    row(23)
  ];
  const report = overview(sample, 7, now);
  assert.deepEqual(report.values, [3, 6, 20, 66.7]);
  assert.deepEqual(report.series[0], [1, 0, 0, 0, 0, 0, 2]);
  assert.deepEqual(report.parts, [["create", 3]]);
  assert.equal(overview(sample, 14, now).rows.length, 4);
  assert.deepEqual(overview([], 7, now).values, [0, 0, null, null]);
});

test("隐藏或脱敏的日志字段不参与统计，不产生虚假的成功率", () => {
  const result = overview(
    [
      row(21, {
        _fieldState: {
          success: "hidden",
          recordCount: "masked",
          action: "hidden"
        },
        durationMs: undefined
      }),
      row(20, { _fieldState: { createdAt: "hidden" } })
    ],
    7,
    now
  );
  assert.deepEqual(result.values, [1, null, null, null]);
  assert.ok(result.series[1].every(value => value === null));
  assert.deepEqual(result.parts, [["unknown", 1]]);
});

test("工作台布局只读取合法顺序与可见性，损坏或全隐藏时恢复默认", () => {
  const order = layout().reverse();
  order[0].visible = false;
  assert.deepEqual(layout(JSON.stringify(order)), order);
  for (const saved of [
    "{",
    "[]",
    JSON.stringify(order.map(x => ({ ...x, visible: false }))),
    JSON.stringify(order.map(() => order[0]))
  ]) {
    assert.deepEqual(layout(saved), layout());
  }
});

test("工作台只计已注册的可见页面，跳过隐藏目录、重复项和未授权路由", () => {
  const page = path => ({ path, kind: "page" });
  const result = pageGroups(
    [
      { kind: "directory", children: [page("/a"), page("/a"), page("/b")] },
      { kind: "directory", hidden: true, children: [page("/c")] },
      page("/d")
    ],
    new Set(["/a", "/c", "/d"])
  );
  assert.equal(result.total, 2);
  assert.deepEqual(
    result.groups.map(g => g.value),
    [1, 1]
  );
});
test("动态按时间合并登录与操作日志，排除未来和不可见时间，尊重脱敏", () => {
  const events = recentEvents(
    [row(20, { resource: "hidden", _fieldState: { resource: "masked" } })],
    [
      {
        id: "1",
        createdAt: row(21).createdAt,
        event: "login",
        username: "private",
        success: true,
        _fieldState: { username: "hidden", success: "masked" }
      },
      { id: "2", createdAt: row(23).createdAt },
      {
        id: "3",
        createdAt: row(22).createdAt,
        _fieldState: { createdAt: "hidden" }
      }
    ],
    now
  );
  assert.equal(events.length, 2);
  assert.equal(events[0].action, "login");
  assert.equal(events[0].success, undefined);
  assert.ok(events.every(item => !item.detail));
});
