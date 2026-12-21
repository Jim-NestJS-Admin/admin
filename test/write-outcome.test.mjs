import test from "node:test";
import assert from "node:assert/strict";
import { writeOutcome } from "../src/views/dev/codegen/writeOutcome.ts";

test("手改保护和写入失败优先于已写入数量", () => {
  const result = { written: [], skipped: [], failed: [] };
  assert.equal(writeOutcome(result).type, "info");
  result.written.push("a");
  assert.equal(writeOutcome(result).type, "success");
  result.skipped.push("b");
  assert.deepEqual(writeOutcome(result), {
    type: "warning",
    key: "codegen.writeProtected"
  });
  result.written = [];
  assert.equal(writeOutcome(result).type, "warning");
  result.failed.push({ path: "c", message: "error" });
  assert.equal(writeOutcome(result).type, "error");
});
