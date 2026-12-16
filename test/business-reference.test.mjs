import { test } from "node:test";
import assert from "node:assert/strict";
import { toggleFields, canSelect } from "../src/views/form/reference-fields.ts";
test("引用保留首列，勾选顺序不会改变来源列顺序", () => {
  const columns = ["orderNo", "unitPrice", "qty"].map(key => ({ key }));
  const fields = toggleFields(
    columns,
    ["orderNo", "qty", "unknown"],
    "unitPrice",
    true
  );
  assert.deepEqual(fields, ["orderNo", "unitPrice", "qty"]);
  assert.deepEqual(toggleFields(columns, fields, "orderNo", false), fields);
  assert.deepEqual(toggleFields(columns, fields, "qty", false), [
    "orderNo",
    "unitPrice"
  ]);
});
test("无权读取的列不能选入审批，空值和 0 仍是可见列", () => {
  const fields = ["orderNo", "unitPrice", "qty"];
  const cells = { orderNo: "PO-01", qty: "0" };
  assert.equal(canSelect(fields, cells), false);
  assert.equal(canSelect(fields, { ...cells, unitPrice: "" }), true);
  assert.equal(canSelect(["constructor"], cells), false);
  assert.equal(canSelect([], cells), false);
});
