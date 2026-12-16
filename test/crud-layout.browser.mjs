// 仅运行本机测试入口。Playwright 由验收环境提供，不引入应用依赖。
import { createRequire } from "node:module";
import { createServer } from "vite";
import assert from "node:assert/strict";
const { chromium } = createRequire(import.meta.url)("playwright");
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
    console.log("ERR", e.message);
    errors.push(e.message);
  });

  const go = async path => {
    await p.goto(origin + "/test/" + path, {
      timeout: 55000,
      waitUntil: "domcontentloaded"
    });
  };
  // 覆盖普通表和虚拟表的手机、拖窄分栏两种布局。
  for (const mode of ["normal", "virtual"]) {
    for (const lang of ["zh", "en"]) {
      const [actions, detail, edit, remove, confirm, cancel] =
        lang === "en"
          ? ["Actions", "Details", "Edit", "Delete", "Confirm", "Cancel"]
          : ["操作", "详情", "编辑", "删除", "确定", "取消"];
      const button = (name, scope = p) =>
        scope.getByRole("button", { name, exact: true });
      const menu = p.locator(".el-dropdown-menu:visible");
      const dialog = p.locator(".el-message-box");
      const table = p.locator(".crud-table");
      const first = p.getByText("member_01", { exact: true }).first();
      const rowActions = button(actions, table);
      const pop = async () => {
        await rowActions.first().click();
        await menu.getByText(remove, { exact: true }).waitFor();
      };
      const requestDelete = async () => {
        await pop();
        await menu.getByText(remove, { exact: true }).click();
        await button(confirm, dialog).waitFor();
      };
      const closeDialog = async label => {
        await button(label, dialog).click();
        await dialog.waitFor({ state: "hidden" });
      };
      console.log("Start", mode, lang);
      await p.setViewportSize({ width: 390, height: 844 });
      await go("crud-browser.html?changes&mode=" + mode + "&lang=" + lang);
      await first.waitFor({ timeout: 30000 });
      await rowActions.first().waitFor();
      assert.equal(
        (await p.locator(".el-table-v2").count()) > 0,
        mode === "virtual"
      );
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        390
      );
      assert.equal(await p.locator(".crud-tree:visible").count(), 0);
      const bounds = await rowActions.first().boundingBox();
      assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 390);
      const footer = await p.locator(".el-pagination").boundingBox();
      assert.ok(
        footer.y + footer.height <= 844 && footer.x + footer.width <= 390
      );
      await pop();
      assert.deepEqual(
        (await menu.locator(".el-dropdown-menu__item").allTextContents()).map(
          t => t.trim()
        ),
        [detail, edit, remove]
      );
      const box = await table.boundingBox();
      await p.mouse.move(box.x + 100, box.y + 140);
      await p.mouse.wheel(0, 920);
      await menu.waitFor({ state: "hidden" });
      const last = p.getByText("member_20", { exact: true }).first();
      await last.waitFor();
      // 首行已滚出视野，最后一行操作应当绑定当前记录。
      await rowActions.last().click();
      await menu.getByText(remove, { exact: true }).click();
      await closeDialog(cancel);
      assert.equal(await last.count(), 1);
      await rowActions.last().click();
      await menu.getByText(remove, { exact: true }).click();
      await closeDialog(confirm);
      await last.waitFor({ state: "detached" });
      await first.waitFor();
      // 确认框显示期间收到列表刷新，即使相同 ID 仍存在也不得提交旧请求。
      await requestDelete();
      await button("刷新行").dispatchEvent("click");
      await closeDialog(confirm);
      await first.waitFor();
      await requestDelete();
      await button("仅可查看").dispatchEvent("click");
      await closeDialog(confirm);
      await first.waitFor();
      await button(detail, table).first().waitFor();
      assert.equal(await rowActions.count(), 0);
      assert.equal(await button(remove, table).count(), 0);
      await p.setViewportSize({ width: 1040, height: 780 });
      await go("crud-browser.html?mode=" + mode + "&lang=" + lang);
      await p.locator(".crud-tree").waitFor();
      await button(edit, table).first().waitFor();
      const bar = await p
        .locator(".el-splitter-bar__dragger")
        .first()
        .boundingBox();
      await p.mouse.move(bar.x + bar.width / 2, bar.y + 60);
      await p.mouse.down();
      await p.mouse.move(bar.x + 182, bar.y + 60, { steps: 15 });
      await p.mouse.up();
      await rowActions.first().waitFor();
      assert.ok((await table.boundingBox()).width < 640);
      await pop();
      await button("正常").click();
      await first.waitFor({ state: "detached" });
      await menu.waitFor({ state: "hidden" });
      await p.getByText("member_02", { exact: true }).first().waitFor();
      console.log("PASS", mode, lang);
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  await server.close();
}
