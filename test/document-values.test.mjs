import test from "node:test";
import assert from "node:assert/strict";
import {
  displayValue,
  exactSum
} from "../src/components/Crud/document-values.mjs";
const price = { field: "amount", kind: "money" };
test("金额和汇总保留分，不用浮点数累计", () => {
  assert.equal(
    exactSum([{ amount: "0.10" }, { amount: "0.20" }], price, "en"),
    "0.30"
  );
  assert.equal(
    exactSum(
      [{ amount: "99999999999999.99" }, { amount: "0.02" }],
      price,
      "en"
    ),
    "100,000,000,000,000.01"
  );
});
test("隐藏、脱敏或缺失的金额不能通过合计反推", () => {
  for (const state of ["hidden", "masked", "unknown"]) {
    const row = { amount: "123.45", _fieldState: { amount: state } };
    assert.doesNotMatch(displayValue(row, price, "en"), /123/);
    assert.equal(exactSum([row], price, "en"), "—");
  }
  assert.equal(exactSum([{}], price, "en"), "—");
});
