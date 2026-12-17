import test from "node:test";
import assert from "node:assert/strict";
import { computed, reactive } from "vue";
import { childValue } from "../src/components/Crud/children.mjs";
test("明细合计响应首次写入与清空", () => {
  const row = reactive({ values: {} });
  const sum = computed(
    () => childValue(row, "quantity") * childValue(row, "price")
  );
  assert.ok(Number.isNaN(sum.value));
  row.values.quantity = 5;
  row.values.price = 28.5;
  assert.equal(sum.value, 142.5);
  row.values.quantity = 2;
  assert.equal(sum.value, 57);
  delete row.values.price;
  assert.ok(Number.isNaN(sum.value));
});
