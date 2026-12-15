import test from "node:test";
import assert from "node:assert/strict";
import { clientIssue, clientBody } from "../src/views/member/config.ts";

const client = {
  name: "  Test  ",
  code: "au",
  channel: "web",
  origin: "https://au.example.com",
  siteId: "9",
  enabled: false,
  signup: false,
  appId: ""
};
test("网站需要站点，移动入口不携带网站信息", () => {
  assert.equal(
    clientIssue({ ...client, siteId: undefined }),
    "members.required"
  );
  for (const channel of ["mini", "app"]) {
    const f = clientBody({ ...client, channel });
    assert.equal(f.siteId, undefined);
    assert.equal(f.origin, "");
    assert.equal(clientIssue(f), "");
    assert.equal(clientIssue({ ...f, code: "A" }), "members.requiredMobile");
  }
});
test("登录配置不回传空密钥，启用入口必须有完整短信配置", () => {
  assert.equal(
    clientIssue({ ...client, enabled: true }),
    "members.incompleteSms"
  );
  assert.equal(clientIssue({ ...client, id: "1", enabled: true }), "");
  assert.equal(
    clientIssue({ ...client, sender: "+000" }),
    "members.incompleteSms"
  );
  assert.equal(
    clientIssue({ ...client, appId: "wx-test" }),
    "members.missingWechat"
  );
  const body = clientBody({ ...client, appSecret: "ignored", token: "" });
  assert.equal(body.appSecret, undefined);
  assert.equal(body.token, undefined);
  assert.equal(body.name, "Test");
});
