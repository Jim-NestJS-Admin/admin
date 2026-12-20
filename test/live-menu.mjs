// 仅连接由验收者预先启动的本地隔离环境，不属于模拟接口的 browser 组。
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { setTimeout as pause } from "node:timers/promises";

const uiPort = Number(process.env.JIM_LIVE_PORT ?? 18859);
assert(Number.isInteger(uiPort) && uiPort >= 1024 && uiPort <= 65535);
const tls = process.env.JIM_LIVE_TLS === "1";
const origin = (tls ? "https://localhost:" : "http://127.0.0.1:") + uiPort;
const env = process.env;
const port = Number(env.REDIS_PORT);
if (
  env.JIM_LIVE_MENU !== "1" ||
  env.DB_HOST !== "127.0.0.1" ||
  (tls
    ? env.DB_NAME !== "jim_admin" ||
      !env.PLATFORM_PASSWORD ||
      !env.REDIS_KEY_PREFIX?.startsWith("stack")
    : env.DB_NAME !== "jim_admin_local") ||
  env.REDIS_HOST !== "127.0.0.1" ||
  !Number.isInteger(port) ||
  port < 1024 ||
  port > 65535 ||
  !env.REDIS_KEY_PREFIX ||
  !env.BOOTSTRAP_PASSWORD
)
  throw Error("需要显式启用本地空库验收，并提供隔离的 Redis 和引导账号配置");

const { chromium } = createRequire(import.meta.url)("playwright");
const Redis = createRequire(
  new URL("../../server/package.json", import.meta.url)
)("ioredis");
const redis = new Redis({
  host: "127.0.0.1",
  port,
  password: env.REDIS_PASSWORD || undefined,
  lazyConnect: true,
  retryStrategy: () => null
});
const pagesOf = items =>
  items.flatMap(item =>
    item.type === "page" ? [item] : pagesOf(item.children ?? [])
  );

async function login(page, tenant, id, english) {
  await page.goto(origin, { waitUntil: "domcontentloaded" });
  await page.locator("#account").waitFor({ timeout: 60000 });
  if (english) {
    await page.locator(".login-language").click();
    await page.getByText("English", { exact: true }).first().click();
  }
  await page.locator("#tenant-code").fill(tenant);
  const captcha = page.waitForResponse(
    r => new URL(r.url()).pathname === "/admin/auth/captcha" && r.ok()
  );
  await page.locator("#account").fill(env.BOOTSTRAP_USERNAME || "admin");
  await page
    .locator("#password")
    .fill(
      tls && tenant === "platform"
        ? env.PLATFORM_PASSWORD
        : env.BOOTSTRAP_PASSWORD
    );
  const { data } = await (await captcha).json();
  // 只读取本次新签发的挑战，登录、租户识别和下发菜单均走实际接口。
  const challenge = await redis.get(
    env.REDIS_KEY_PREFIX + "t:" + id + ":auth:captcha:" + data.captchaId
  );
  assert.ok(challenge, "captcha");
  await page.locator(".captcha-input input").fill(JSON.parse(challenge).answer);
  await page.locator('button[type="submit"]').click();
  await page.locator("#account").waitFor({ state: "hidden" });
  await page.locator(".app-main").first().waitFor();
}

async function inspect(browser, tenant, id, count, english) {
  const viewport = english
    ? { width: 390, height: 844 }
    : { width: 1440, height: 960 };
  const ctx = await browser.newContext({
    viewport,
    serviceWorkers: "block",
    ignoreHTTPSErrors: tls
  });
  let step = "login";
  try {
    await ctx.route("**/*", r =>
      new URL(r.request().url()).origin === origin ? r.continue() : r.abort()
    );
    const page = await ctx.newPage();
    let menus,
      failures = 0;
    const paths = [];
    const nodes = new Set();
    page.on("pageerror", () => failures++);
    page.on("response", async response => {
      const path = new URL(response.url()).pathname;
      if (!path.startsWith("/admin/")) return;
      paths.push(path);
      if (response.ok() && env.JIM_LIVE_NODES === "2") {
        const node = response.headers()["x-jim-test-node"];
        if (node === "a" || node === "b") nodes.add(node);
      }
      if (
        response.status() >= 400 &&
        !(
          step === "login" &&
          path === "/admin/auth/refresh" &&
          response.status() === 401
        )
      )
        failures++;
      if (!menus && response.ok()) {
        const json = await response.json().catch(() => null);
        if (json?.data?.menus) menus = pagesOf(json.data.menus);
      }
    });
    await login(page, tenant, id, english);
    assert.ok(
      menus &&
        menus.length === count &&
        (!tls || !menus.some(m => m.path === "/order/test")) &&
        new Set(menus.map(m => m.path)).size === count,
      "menu count " + menus?.length
    );
    for (const { path } of menus) {
      step = path;
      const start = paths.length;
      await page.evaluate(path => {
        location.hash = "#" + path;
      }, path);
      await page.waitForURL(url => url.hash.split("?")[0] === "#" + path);
      for (let retry = 0; paths.length === start && retry < 100; retry++)
        await pause(100);
      await page.waitForFunction(
        () =>
          document
            .querySelector(".app-main")
            ?.innerText.replace(/Copyright[\s\S]*/, "")
            .trim().length > 0
      );
      // 路由异步加载结束后再核对重定向及接口，避免读到上一个页面。
      let last;
      const deadline = Date.now() + 15000;
      do {
        last = paths.length;
        await pause(650);
        assert.ok(Date.now() < deadline, "API did not settle");
      } while (paths.length !== last);
      const calls = paths.slice(start);
      assert.ok(calls.length > 0, "missing API");
      assert.ok(
        new URL(page.url()).hash.split("?")[0] === "#" + path,
        "redirect"
      );
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth
        ),
        "overflow"
      );
      const area = page.locator(".app-main").first();
      const content = await area.innerText();
      assert.ok(content.replace(/Copyright[\s\S]*/, "").trim(), "empty");
      if (path === "/system/org") {
        assert.ok(
          content.includes(english ? "Organizations" : "组织") &&
            content.includes(english ? "Organization name" : "组织名称"),
          "org labels"
        );
      }
      if (path === "/ai/task") {
        assert.ok(
          calls.includes("/admin/ai/task/usage") === (tenant !== "platform"),
          "usage boundary"
        );
        assert.ok(
          content.includes(english ? "My AI tasks" : "我的AI任务"),
          "AI title"
        );
      }
      assert.ok(!failures, "HTTP or page error");
    }
    if (env.JIM_LIVE_NODES === "2")
      assert.equal(nodes.size, 2, "missing API peer");
    console.log(
      JSON.stringify({
        tenant,
        ...(nodes.size ? { nodes: nodes.size } : {}),
        width: viewport.width,
        passed: menus.length,
        hidden: menus.filter(m => m.hidden).length
      })
    );
  } catch (error) {
    // 不打印来自页面的文案、请求、凭据或 Playwright 调用栈。
    const reason = error.code === "ERR_ASSERTION" ? error.message : error.name;
    throw Error([tenant, viewport.width, step, reason].join(" "));
  } finally {
    await ctx.close();
  }
}
let browser;
try {
  await redis.connect();
  browser = await chromium.launch({
    channel: env.JNA_BROWSER_CHANNEL || undefined,
    headless: true,
    args: ["--disable-background-networking", "--no-first-run"]
  });
  for (const english of [true, false]) {
    for (const [tenant, id, count] of [
      ["default", 1, tls ? 42 : 44],
      ["platform", 0, tls ? 47 : 49],
      ...(tls ? [] : [["demo", 2, 6]])
    ]) {
      await inspect(browser, tenant, id, count, english);
    }
  }
} finally {
  redis.disconnect();
  await browser?.close();
}
