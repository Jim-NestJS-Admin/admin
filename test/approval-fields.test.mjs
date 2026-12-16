import { test } from "node:test";
import assert from "node:assert/strict";
import { lineCents, money, lineIssue } from "../src/views/form/detail.ts";

const columns = [
  { field: "item", title: "商品", kind: "text", required: true },
  { field: "qty", title: "数量", kind: "quantity", required: true },
  { field: "price", title: "单价", kind: "price", required: true }
];
const row = { item: "样品", qty: 3, price: 0.1 };

test("审批明细按分合计，保留两位小数，大额不丢失精度", () => {
  assert.equal(money(lineCents(row, columns)), "0.30");
  assert.equal(money(lineCents({ ...row, price: 0 }, columns)), "0.00");
  assert.equal(
    money(100n * lineCents({ qty: 99999, price: 99999999.99 }, columns)),
    "999989999900001.00"
  );
  assert.equal(money(lineCents(row, columns.slice(0, 2))), "—");
  assert.equal(lineIssue([row], columns), undefined);
});

test("审批明细定位错误行和列，拒绝空行、不合法数量和单价", () => {
  for (const [field, value, column] of [
    ["item", " ", "商品"],
    ["item", "a".repeat(201), "商品"],
    ["qty", 0, "数量"],
    ["qty", 1.5, "数量"],
    ["qty", 100000, "数量"],
    ["price", -1, "单价"],
    ["price", 1.001, "单价"],
    ["price", Infinity, "单价"]
  ]) {
    const invalid = { ...row, [field]: value };
    assert.deepEqual(lineIssue([row, invalid], columns), { row: 2, column });
    if (field !== "item") assert.equal(lineCents(invalid, columns), undefined);
  }
  assert.equal(
    lineIssue(
      [{}],
      columns.map(c => ({ ...c, required: false }))
    ).row,
    1
  );
});
