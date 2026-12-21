import test from "node:test";
import assert from "node:assert/strict";
import {
  lineAmount,
  reviewRows,
  exactSum
} from "../src/components/Crud/document-values.mjs";
const config = { resource: "items", quantity: "qty", unitPrice: "price" };
test("金额按分计算，隐藏数量时禁止反推小计", () => {
  assert.equal(lineAmount(3, "0.10"), "0.30");
  for (const v of ["", 0, 1.5, -3]) assert.equal(lineAmount(v, "1"), undefined);
  const row = { qty: 4, price: "28.50", _fieldState: { qty: "masked" } };
  const rows = reviewRows({ children: { items: [row] } }, config, false);
  assert.equal(rows[0].lineAmount, undefined);
  assert.equal(
    exactSum(rows, { field: "lineAmount", kind: "money" }, "en"),
    "—"
  );
});
test("历史快照不可读时绝不混入今日明细", () => {
  const record = {
    children: { items: [{ qty: 4, price: "28.50" }] },
    _reviewLines: JSON.stringify([{ qty: "5", price: "28.50" }])
  };
  assert.equal(reviewRows(record, config, true)[0].lineAmount, "142.50");
  assert.equal(reviewRows(record, config, false)[0].lineAmount, "114.00");
  assert.deepEqual(
    reviewRows({ ...record, _reviewLines: "bad" }, config, true),
    []
  );
});

test("采购核价上限和历史小计遵守快照权限", () => {
  assert.equal(lineAmount(1, "99999999999999.99"), "99999999999999.99");
  assert.equal(lineAmount(2, "50000000000000.00"), undefined);
  assert.equal(
    exactSum(
      [{ amount: "99999999999999.99" }, { amount: "0.01" }],
      { field: "amount", kind: "money" },
      "en",
      9999999999999999n
    ),
    "—"
  );
  for (const row of [
    { lineAmount: "0.01" },
    { _fieldState: { lineAmount: "hidden" } }
  ]) {
    const record = {
      _reviewLines: JSON.stringify([{ qty: "2", price: "1.25", ...row }])
    };
    assert.equal(reviewRows(record, config, true)[0].lineAmount, undefined);
  }
});
test("非金额明细只呈现巡检字段，不补小计", () => {
  const items = [{ item: "开关", result: "正常" }];
  const record = { children: { items }, _reviewLines: JSON.stringify(items) };
  for (const history of [false, true])
    assert.deepEqual(reviewRows(record, { resource: "items" }, history), items);
});
