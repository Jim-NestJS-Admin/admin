// 仅运行本机测试入口。Playwright 由验收环境提供，不引入应用依赖。
import { createRequire } from "node:module";
import { createServer } from "vite";
import assert from "node:assert/strict";
const { chromium } = createRequire(import.meta.url)("playwright");
export async function runInBrowser(check, { sandboxFrame = false } = {}) {
  const server = await createServer({
    logLevel: "error",
    server: {
      port: 18857,
      host: "127.0.0.1",
      strictPort: true,
      open: false,
      hmr: false,
      watch: null
    },
    plugins: [
      {
        name: "no-test-proxy",
        enforce: "post",
        configResolved(config) {
          config.server.proxy = {};
        }
      }
    ]
  });
  let browser;
  try {
    await server.listen();
    const origin = "http://127.0.0.1:18857";
    browser = await chromium.launch({
      channel: process.env.JNA_BROWSER_CHANNEL || undefined,
      headless: true,
      args: ["--disable-background-networking", "--no-first-run"]
    });
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      serviceWorkers: "block"
    });
    const errors = [];
    await ctx.route("**/*", route => {
      const url = new URL(route.request().url());
      if (
        url.origin !== origin ||
        /^\/(admin|oauth|mcp)(\/|$)/.test(url.pathname)
      ) {
        errors.push("blocked non-fixture request");
        return route.abort();
      }
      return route.continue();
    });
    const p = await ctx.newPage();
    p.setDefaultTimeout(10000);
    p.on("pageerror", e => {
      // Playwright 的 serviceWorkers:block 会在每个框架中注入访问
      // navigator.serviceWorker 的脚本。不透明来源本就禁用该 API。
      if (
        sandboxFrame &&
        e.message.includes(
          "Service worker is disabled because the context is sandboxed"
        ) &&
        e.stack?.includes("at <anonymous>:3:15")
      )
        return;
      console.log("ERR", e.message);
      errors.push(e.message);
    });

    const go = async path => {
      await p.goto(origin + "/test/" + path, {
        timeout: 55000,
        waitUntil: "domcontentloaded"
      });
    };
    await check(p, go);
    assert.deepEqual(errors, []);
  } finally {
    try {
      await browser?.close();
    } finally {
      await server.close();
    }
  }
}
