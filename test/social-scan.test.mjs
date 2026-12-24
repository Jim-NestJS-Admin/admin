import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

test("三个平台的内嵌扫码与授权边界", async t => {
  const server = await createServer({
    configFile: false,
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, ws: false }
  });
  try {
    const { createScan } = await server.ssrLoadModule(
      "/src/platform/social-scan.ts"
    );
    const origin = "https://admin.example.com";
    for (const [platform, endpoint] of Object.entries({
      wecom: "https://open.work.weixin.qq.com/wwopen/sso/qrConnect",
      dingtalk: "https://login.dingtalk.com/oauth2/auth",
      feishu: "https://accounts.feishu.cn/open-apis/authen/v1/authorize"
    }))
      for (const flow of ["login", "bind"]) {
        await t.test(platform + " " + flow, () => {
          const callback = origin + "/?social=" + platform + "&flow=" + flow;
          const auth = new URL(endpoint);
          auth.search = new URLSearchParams({
            state: "one-use",
            redirect_uri: callback,
            client_id: "client",
            code_challenge: "proof"
          }).toString();
          const { src, receive } = createScan(
            platform,
            auth.href,
            flow,
            origin
          );
          const frame = new URL(src);
          assert.equal(frame.origin, auth.origin);
          assert.throws(() =>
            createScan(platform, auth.href, flow, "https://other.example")
          );
          assert.throws(() =>
            createScan(
              platform,
              auth.href,
              flow === "bind" ? "login" : "bind",
              origin
            )
          );
          assert.throws(() =>
            createScan(
              platform,
              auth.href.replace(auth.host, "other.example"),
              flow,
              origin
            )
          );
          if (platform === "feishu") {
            assert.equal(frame.searchParams.get("goto"), auth.href);
            const data = { source: "qrcode", tmp_code: "test&state=other" };
            assert.equal(receive(origin, data), undefined);
            const next = new URL(receive(auth.origin, data));
            assert.equal(next.searchParams.get("tmp_code"), data.tmp_code);
            assert.equal(next.searchParams.get("state"), "one-use");
            assert.equal(next.searchParams.get("code_challenge"), "proof");
            return;
          }
          assert.equal(
            frame.searchParams.get(
              platform === "wecom" ? "login_type" : "iframe"
            ),
            platform === "wecom" ? "jssdk" : "true"
          );
          const message = url =>
            platform === "wecom" ? url : { success: true, redirectUrl: url };
          const result =
            callback +
            "&state=one-use&" +
            (platform === "wecom" ? "code" : "authCode") +
            "=result";
          assert.equal(receive(origin, message(result)), undefined);
          for (const bad of [
            result.replace("one-use", "old"),
            result + "&state=old",
            result.replace(origin, "https://other.example"),
            result.replace(flow, "wrong")
          ])
            assert.equal(receive(auth.origin, message(bad)), undefined);
          assert.deepEqual(receive(auth.origin, message(result)), {
            platform,
            state: "one-use",
            code: "result"
          });
        });
      }
  } finally {
    await server.close();
  }
});
