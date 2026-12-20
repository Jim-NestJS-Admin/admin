import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeFailure,
  retryRealtimeTicket
} from "../src/platform/policy.mjs";

test("实时取票只在网络和网关临时故障后退避重试", () => {
  const retry = error => retryRealtimeTicket(normalizeFailure(error));
  assert.equal(retry({ code: "ERR_NETWORK" }), true);
  for (const status of [502, 503, 504])
    assert.equal(retry({ response: { status } }), true);
  for (const status of [400, 401, 403, 404, 409, 429, 500])
    assert.equal(retry({ response: { status } }), false);
  assert.equal(retry({ code: "ERR_CANCELED" }), false);
});
