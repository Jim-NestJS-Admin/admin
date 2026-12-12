import test, { after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";
const vite = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, ws: false }
});
after(() => vite.close());
const {
  rememberLoginAccount,
  readLoginAccount,
  secureLoginOrigin,
  offerBrowserPasswordSave
} = await vite.ssrLoadModule("/src/platform/login-preferences.ts");

test("账号只在相同租户回填，取消时清除新旧记录", t => {
  const values = new Map([["jna-remember-account", "legacy"]]);
  const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: k => values.get(k),
      setItem: (k, v) => values.set(k, v),
      removeItem: k => values.delete(k)
    }
  });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, "localStorage", original);
    else delete globalThis.localStorage;
  });
  assert.equal(readLoginAccount("default"), "");
  rememberLoginAccount(" Default ", " tester ");
  assert.equal(readLoginAccount("default"), "tester");
  assert.equal(readLoginAccount("platform"), "");
  assert.deepEqual(
    [...values.values()].map(v => JSON.parse(v)),
    [{ tenant: "default", account: "tester" }]
  );
  rememberLoginAccount("default", "");
  assert.equal(values.size, 0);
  values.set("jna-login-account", "{");
  assert.equal(readLoginAccount("default"), "");
});

test("仅交给浏览器密码管理器，不支持或拒绝保存时仍可登录", async t => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, "window");
  const saved = [];
  const credentials = { store: async value => saved.push(value) };
  const browser = { navigator: { credentials } };
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: browser
  });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, "window", previous);
    else delete globalThis.window;
  });

  const secret = crypto.randomUUID();
  await offerBrowserPasswordSave("tester", secret);
  assert.equal(saved.length, 0);
  browser.PasswordCredential = class {
    constructor(data) {
      this.data = data;
    }
  };
  await offerBrowserPasswordSave("tester", secret);
  assert.equal(saved.length, 1);
  assert.deepEqual(saved[0].data, { id: "tester", password: secret });
  credentials.store = async () => {
    throw new Error("denied");
  };
  await assert.doesNotReject(offerBrowserPasswordSave("tester", secret));
});

test("登录仅允许 HTTPS 或本机 HTTP 回环地址", () => {
  for (const url of [
    "https://admin.example.org",
    "http://localhost:8851",
    "http://127.0.0.1",
    "http://[::1]"
  ])
    assert.equal(secureLoginOrigin(new URL(url)), true);
  for (const url of [
    "http://admin.example.org",
    "http://localhost.example.org",
    "http://192.168.1.1",
    "file:///login"
  ])
    assert.equal(secureLoginOrigin(new URL(url)), false);
});
