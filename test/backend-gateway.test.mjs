import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";
import { fileURLToPath } from "node:url";

test("正式生成客户端的认证适配与会话边界", async t => {
  const server = await createServer({
    configFile: false,
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, ws: false },
    resolve: {
      alias: { "@": fileURLToPath(new URL("../src", import.meta.url)) }
    }
  });
  try {
    const { createBackendGateway } = await server.ssrLoadModule(
      "/src/platform/backend-gateway.ts"
    );
    const { writeTenantCode } = await server.ssrLoadModule(
      "/src/platform/tenant-code.ts"
    );
    const { useUserStoreHook } = await server.ssrLoadModule(
      "/src/store/modules/user.ts"
    );
    await t.test(
      "旧菜单仅对能访问企微的用户补充第三方登录，兼容隐藏和自定义菜单",
      async () => {
        const { withSocialLoginMenu } = await server.ssrLoadModule(
          "/src/platform/social-login-menu.ts"
        );
        const permission = "integration:app:page";
        const entry = {
          kind: "page",
          path: "/integration/app",
          view: "integration/app",
          permission
        };
        const connections = {
          kind: "directory",
          path: "/connections",
          children: [entry]
        };
        const parent = {
          kind: "directory",
          path: "/authorization",
          children: []
        };
        const items = [connections, parent];
        assert.equal(withSocialLoginMenu(items, []), items);
        assert.equal(withSocialLoginMenu([parent], [permission]).length, 1);
        const result = withSocialLoginMenu(items, [permission]);
        assert.equal(result[1].children[0].path, "/authorization/social");
        assert.equal(result[1].children[0].permission, permission);
        assert.equal(parent.children.length, 0);
        assert.equal(withSocialLoginMenu(result, [permission]), result);
        assert.equal(
          withSocialLoginMenu([connections], [permission])[1].path,
          parent.path
        );
        const hidden = [
          connections,
          {
            ...parent,
            children: [
              { ...result[1].children[0], hidden: true, path: "/custom" }
            ]
          }
        ];
        assert.equal(withSocialLoginMenu(hidden, [permission]), hidden);
        assert.equal(
          withSocialLoginMenu([{ ...connections, hidden: true }], [permission])
            .length,
          1
        );
      }
    );
    const calls = [];
    let unauthorized = false;
    let profileFails = false;
    const token = {
      accessToken: "测试访问凭据",
      tokenType: "Bearer",
      expiresIn: 60
    };
    let secondFactor = false;
    const gateway = createBackendGateway(() => "切组织前凭据", {
      async request(config) {
        calls.push(config);
        if (config.signal?.aborted) throw { code: "ERR_CANCELED" };
        if (unauthorized)
          throw {
            response: { status: 401, data: { code: 4001, message: "登录失效" } }
          };
        let data = token;
        if (config.url.endsWith("/tenant-hint"))
          return {
            data: {
              code: 1000,
              data: { mode: "code", secondFactor, rememberDays: [1, 7, 30, 90] }
            }
          };
        if (config.url.endsWith("/captcha"))
          return {
            data: {
              code: 1000,
              data: {
                captchaId: "image-id",
                image: "data:image/svg+xml;base64,PHN2Zy8+"
              },
              message: "成功"
            }
          };
        if (config.url.endsWith("/profile")) {
          if (profileFails)
            throw {
              response: {
                status: 503,
                data: { code: 5003, message: "服务不可用" }
              }
            };
          data = {
            tenant: {
              id: "2",
              code: "demo",
              name: "演示租户",
              platform: false
            },
            superAdmin: true,
            user: { id: "1", username: "tester", nickname: "测试" },
            currentOrg: null,
            orgs: [],
            locale: "zh-CN"
          };
        }
        if (config.url.endsWith("/menu"))
          data = {
            authVersion: 2,
            permissions: ["system:user:page"],
            menus: [
              {
                id: "9007199254740993",
                path: "/system/users",
                title: "用户管理",
                type: "page",
                component: "system/users",
                permission: "system:user:page"
              }
            ]
          };
        return { data: { code: 1000, data, message: "成功" } };
      }
    });
    await t.test(
      "登录映射正式 DTO，资料请求携带新令牌并允许无当前组织",
      async () => {
        const snapshot = await gateway.signIn({
          account: "tester",
          password: "仅测试输入",
          captchaId: "image-id",
          captchaCode: "aB12"
        });
        assert.deepEqual(calls[0].data, {
          username: "tester",
          password: "仅测试输入",
          captchaId: "image-id",
          captchaCode: "aB12"
        });
        assert.equal(calls[0].headers.get("Authorization"), undefined);
        assert.equal(
          calls[1].headers.get("Authorization"),
          "Bearer 测试访问凭据"
        );
        assert.ok(calls.every(call => call.withCredentials));
        assert.equal(snapshot.organizationId, "");
        assert.equal(snapshot.menus[0].key, "menu-9007199254740993");
        const user = useUserStoreHook();
        user.applySession(snapshot);
        const epoch = user.epoch;
        user.applySession({ ...snapshot, authVersion: 3 });
        assert.equal(user.epoch, epoch + 1);
        user.clearSession(false);
      }
    );
    await t.test("登录策略缺失或格式错误时不能回退到普通登录", async () => {
      const hint = data =>
        createBackendGateway(() => "", {
          async request() {
            return { data: { code: 1000, data } };
          }
        }).tenantHint();
      for (const data of [
        null,
        { mode: "other", rememberDays: [] },
        { mode: "code", rememberDays: [], secondFactor: "false" },
        { mode: "domain", rememberDays: [] },
        {
          mode: "domain",
          rememberDays: [],
          tenant: { code: " ", name: "站点" }
        }
      ])
        await assert.rejects(hint(data));
      const bound = {
        mode: "domain",
        rememberDays: [1],
        secondFactor: true,
        tenant: { code: "fixture", name: "站点" }
      };
      assert.deepEqual(await hint(bound), bound);
    });
    await t.test("二次验证提示与动态码只用于登录请求", async () => {
      secondFactor = true;
      try {
        assert.equal((await gateway.tenantHint()).secondFactor, true);
        const start = calls.length;
        const snapshot = await gateway.signIn({
          account: "tester",
          password: "仅测试输入",
          captchaId: "image-id",
          captchaCode: "aB12",
          oneTimePassword: "test-only-factor"
        });
        assert.equal(calls[start].data.oneTimePassword, "test-only-factor");
        assert.ok(
          calls.slice(start + 1).every(item => !item.data?.oneTimePassword)
        );
        assert.ok(!JSON.stringify(snapshot).includes("test-only-factor"));
      } finally {
        secondFactor = false;
      }
    });
    await t.test("图形验证码解包成功信封、绑定账号并支持取消", async () => {
      assert.deepEqual(
        await gateway.challenge(
          "tester",
          "zh-CN",
          new AbortController().signal
        ),
        { id: "image-id", image: "data:image/svg+xml;base64,PHN2Zy8+" }
      );
      assert.deepEqual(calls.at(-1).params, {
        purpose: "login",
        account: "tester"
      });
      const controller = new AbortController();
      controller.abort();
      await assert.rejects(
        gateway.challenge("tester", "en", controller.signal),
        error => error.message === "admin.requestCanceled"
      );
    });
    await t.test(
      "期限只展示服务端和客户端共同支持的选项，按选择提交",
      async () => {
        assert.deepEqual(await gateway.tenantHint(), {
          mode: "code",
          rememberDays: [1, 7, 30]
        });
        const index = calls.length;
        await gateway.signIn({
          account: "tester",
          password: "仅测试输入",
          captchaId: "image-id",
          captchaCode: "aB12",
          rememberDays: 30
        });
        assert.equal(calls[index].data.rememberDays, 30);
      }
    );
    await t.test(
      "刷新失效只请求一次；退出携带现有令牌或明确使用Cookie",
      async () => {
        unauthorized = true;
        const count = calls.length;
        assert.equal(await gateway.resume(), null);
        assert.equal(calls.length, count + 1);
        unauthorized = false;
        await gateway.signOut();
        assert.equal(calls.at(-1).url, "/admin/auth/logout");
        assert.equal(
          calls.at(-1).headers.get("Authorization"),
          "Bearer 切组织前凭据"
        );
        await gateway.signOut("");
        assert.equal(calls.at(-1).headers.get("Authorization"), undefined);
      }
    );
    await t.test(
      "租户编码绑定出题、登录、刷新和退出；资料保留租户超管身份",
      async () => {
        writeTenantCode(" DEMO ");
        const start = calls.length;
        await gateway.challenge("tester", "zh-CN");
        const snapshot = await gateway.signIn({
          account: "tester",
          password: "仅测试输入",
          captchaId: "image-id",
          captchaCode: "aB12"
        });
        await gateway.refresh();
        await gateway.signOut();
        assert.ok(
          calls
            .slice(start)
            .every(call => call.headers.get("X-Tenant-Code") === "demo")
        );
        assert.deepEqual(snapshot.tenant, {
          id: "2",
          code: "demo",
          name: "演示租户",
          platform: false
        });
        assert.equal(snapshot.superAdmin, true);
        writeTenantCode("");
        await gateway.challenge("tester", "zh-CN");
        assert.equal(calls.at(-1).headers.get("X-Tenant-Code"), undefined);
      }
    );
    await t.test(
      "platform 企微选项、发起和回调走同一租户且不携带旧账号令牌",
      async () => {
        writeTenantCode(" PLATFORM ");
        const start = calls.length;
        try {
          const signal = new AbortController().signal;
          await gateway.socialLoginOptions(signal);
          await gateway.socialLoginStart({
            platform: "wecom",
            embedded: false
          });
          await gateway.signInSocial({
            platform: "wecom",
            code: "fixture",
            state: "fixture"
          });
          const requests = calls.slice(start, start + 3);
          assert.deepEqual(
            requests.map(req => req.url),
            [
              "/admin/social/login/options",
              "/admin/social/login/start",
              "/admin/social/login/exchange"
            ]
          );
          assert.equal(requests[0].signal, signal);
          assert.deepEqual(requests[1].data, {
            platform: "wecom",
            embedded: false
          });
          for (const req of requests) {
            assert.equal(req.headers.get("X-Tenant-Code"), "platform");
            assert.equal(req.headers.get("Authorization"), undefined);
            assert.equal(req.withCredentials, true);
          }
        } finally {
          writeTenantCode("");
        }
      }
    );
    await t.test("切组织使用现有令牌；资料失败不返回部分会话", async () => {
      const count = calls.length;
      await gateway.switchOrganization("org-two");
      assert.deepEqual(calls[count].data, { orgId: "org-two" });
      assert.equal(
        calls[count].headers.get("Authorization"),
        "Bearer 切组织前凭据"
      );
      profileFails = true;
      await assert.rejects(
        gateway.refresh(),
        error => error.failure.code === 5003
      );
    });
  } finally {
    await server.close();
  }
});
