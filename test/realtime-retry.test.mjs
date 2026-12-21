import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeFailure,
  retryRealtimeTicket,
  watchRealtimeHandshake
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

test("握手超时关闭，已认证和已关闭连接不受旧计时器影响", t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const sockets = Array.from({ length: 3 }, () => {
    const socket = Object.assign(new EventTarget(), { close: t.mock.fn() });
    watchRealtimeHandshake(socket);
    return socket;
  });
  sockets[0].dispatchEvent(new MessageEvent("message", { data: "heartbeat" }));
  sockets[1].dispatchEvent(new MessageEvent("message", { data: "ready" }));
  sockets[2].dispatchEvent(new Event("close"));
  t.mock.timers.tick(9999);
  assert.equal(sockets[0].close.mock.callCount(), 0);
  t.mock.timers.tick(1);
  assert.deepEqual(
    sockets.map(s => s.close.mock.callCount()),
    [1, 0, 0]
  );
});
