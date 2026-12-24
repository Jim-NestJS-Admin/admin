import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";
await runInBrowser(async (p, go) => {
  const failures = [];
  p.on("requestfailed", r => {
    if (new URL(r.url()).pathname.startsWith("/admin/"))
      console.log("未配置测试操作", new URL(r.url()).pathname);
  });
  const panels = new Set([
    "oauth/social",
    "file/storage",
    "mcp/config",
    "notify/message",
    "task/composition",
    "task/queue",
    "platform/monitor",
    "platform/plugins",
    "platform/realtime",
    "dev/codegen",
    "system/page-config",
    "system/field",
    "system/dict-type",
    "cms/content",
    "cms/channel",
    "workflow/workbench"
  ]);

  for (const lang of ["zh", "en"])
    for (const width of [1280, 390])
      for (const read of [false, true])
        for (const mode of ["normal", "virtual"]) {
          await p.setViewportSize({ width, height: 844 });
          await go(
            "page-matrix.html?test" +
              (lang === "en" ? "&en" : "") +
              (read ? "&read" : "") +
              (mode === "virtual" ? "&virtual" : "")
          );
          const picker = p.getByRole("combobox", { name: "页面" });
          await picker.waitFor({ timeout: 45000 });
          const pages = await picker
            .locator("option[value]")
            .evaluateAll(options => options.map(o => o.value));
          assert.ok(pages.length >= 49);
          for (const name of pages) {
            try {
              await picker.selectOption(name);
              const area = p.locator('section[data-page="' + name + '"]');
              const table = area.locator(".crud-table").first();
              if (panels.has(name)) {
                await area
                  .locator(":scope > *")
                  .first()
                  .waitFor({ timeout: 12000 });
              } else
                await table
                  .getByText("matrix_user", { exact: true })
                  .first()
                  .waitFor({ timeout: 12000 });
              await p.evaluate(
                () =>
                  new Promise(resolve =>
                    requestAnimationFrame(() =>
                      requestAnimationFrame(() => resolve(true))
                    )
                  )
              );
              assert.equal(
                await p.evaluate(() => document.documentElement.scrollWidth),
                width,
                "页面横向溢出"
              );
              if (panels.has(name)) {
                assert.ok((await area.innerText()).trim().length > 0, "空面板");
                if (name === "dev/codegen" && !read) {
                  await area
                    .locator(".spec-toolbar .el-button--primary")
                    .first()
                    .click();
                  await area.locator(".source-cards button").last().click();
                  await area
                    .locator(".import-panel input")
                    .first()
                    .fill("warehouse");
                  await area
                    .getByText("Warehouse_Log", { exact: true })
                    .waitFor();
                  assert.equal(
                    await area.getByText("stock_item", { exact: true }).count(),
                    0
                  );
                }
                continue;
              }
              assert.equal(
                (await table.locator(".el-table-v2").count()) > 0,
                mode === "virtual" && name !== "plugin/resource",
                "表格模式"
              );
              const box = await table.boundingBox();
              assert.ok(
                box &&
                  box.x >= -1 &&
                  box.x + box.width <= width + 1 &&
                  box.height > 50,
                "表格边界"
              );
              if (read) {
                const writes = area.getByRole("button", {
                  name: /^(新增|编辑|删除|批量删除|送审|Add|Edit|Delete|Delete selected|Submit)$/
                });
                assert.equal(await writes.count(), 0, "只读角色出现修改入口");
              }
            } catch (error) {
              const why = [
                read,
                mode,
                name,
                lang,
                width,
                error.message.split("\n")[0],
                (await p.locator("section[data-page]").innerText()).slice(0, 90)
              ];
              failures.push(why);
              console.log("FAIL", why);
            }
          }
          console.log("checked", lang, width, read, mode, pages.length);
        }
  assert.deepEqual(failures, []);
});
