import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";
const panels = new Set([
  "file/storage",
  "mcp/config",
  "ai/config",
  "notify/message",
  "task/composition",
  "task/queue",
  "platform/monitor",
  "platform/realtime",
  "dev/codegen",
  "system/page-config",
  "system/field",
  "system/dict-type",
  "cms/content",
  "cms/channel",
  "workflow/workbench"
]);
await runInBrowser(async (p, go) => {
  const failures = [];
  p.setDefaultTimeout(4500);
  for (const read of [false, true])
    for (const en of [false, true]) {
      await p.setViewportSize({ width: en ? 390 : 1280, height: 860 });
      await go(
        "page-matrix.html?test" + (en ? "&en" : "") + (read ? "&read" : "")
      );
      const picker = p.getByRole("combobox", { name: "页面" });
      await picker.waitFor({ timeout: 45000 });
      for (const name of panels) {
        try {
          await picker.selectOption(name);
          const area = p.locator('section[data-page="' + name + '"]');
          await area.locator(":scope > *").first().waitFor();
          const button = re => area.getByRole("button", { name: re }).first();
          const noWrite = async re => {
            if (read)
              assert.equal(
                await area.getByRole("button", { name: re }).count(),
                0
              );
          };
          const refresh = async (re, api) => {
            const b = button(re);
            await b.waitFor();
            await p.evaluate(() => {
              window.fixtureCalls.length = 0;
            });
            await b.click();
            await p.waitForFunction(
              id => window.fixtureCalls.includes(id),
              api,
              { timeout: 2500 }
            );
          };
          switch (name) {
            case "file/storage":
              await area.locator(".providers .el-radio-button").nth(1).click();
              await area.locator(".el-alert--warning").first().waitFor();
              await noWrite(/保存设置|Save settings/i);
              break;
            case "mcp/config": {
              const toggle = area.locator(".el-switch").first();
              await toggle.waitFor();
              assert.equal(
                await toggle.evaluate(e => e.classList.contains("is-disabled")),
                read
              );
              if (!read) {
                await toggle.click();
                assert.ok(
                  await toggle.evaluate(e => e.classList.contains("is-checked"))
                );
              } else await area.locator(".el-alert--info").first().waitFor();
              break;
            }
            case "ai/config":
              await refresh(/刷新|Refresh/i, "aiConfigRead");
              await noWrite(/^保存$|^Save$/i);
              break;
            case "notify/message":
              await refresh(/刷新|Refresh/i, "notifyMessagePage");
              assert.ok(
                await button(/全部已读|Mark all as read/i).isDisabled()
              );
              break;
            case "task/composition": {
              const toggle = area.locator("button[aria-pressed]").first();
              await toggle.click();
              assert.equal(await toggle.getAttribute("aria-pressed"), "true");
              if (read)
                assert.equal(await area.getByRole("radiogroup").count(), 0);
              break;
            }
            case "task/queue":
            case "cms/channel": {
              const query = area.getByPlaceholder(/账号/).first();
              await query.fill("matrix_user");
              await query.press("Enter");
              assert.equal(await query.inputValue(), "matrix_user");
              assert.ok(await button(/下一页|next page/i).isDisabled());
              await noWrite(/^(新增|Add)$/i);
              break;
            }
            case "platform/monitor":
              if (read) {
                await area.locator(".el-alert").first().waitFor();
                assert.equal(await area.getByRole("button").count(), 0);
              } else await refresh(/刷新|Refresh/i, "platformMonitorInfo");
              break;
            case "platform/realtime": {
              const f = area.locator("fieldset");
              await f.waitFor();
              assert.equal(await f.evaluate(e => e.disabled), true);
              await area.locator(".el-switch").first().click();
              assert.equal(await f.evaluate(e => e.disabled), false);
              await noWrite(/^保存$|^Save$/i);
              break;
            }
            case "dev/codegen":
              await refresh(/重新加载|Reload/i, "devCodegenList");
              await noWrite(/新建模块|New module/i);
              break;
            case "system/page-config":
              await refresh(/刷新|Refresh/i, "systemPageConfigCatalog");
              assert.ok(await button(/重新加载|Reload/i).isDisabled());
              await noWrite(/^保存$|^Save$/i);
              break;
            case "system/field":
              await refresh(/重新加载|Reload/i, "systemFieldOverview");
              await noWrite(/^(保存|Save)/i);
              break;
            case "system/dict-type":
              await refresh(/刷新|Refresh/i, "systemDictTypePage");
              await noWrite(/新增字典|New dictionary|Add dictionary/i);
              break;
            case "cms/content":
              await area.locator(".el-empty button").click();
              await p.waitForFunction(
                () => document.documentElement.dataset.view === "/cms/site"
              );
              break;
            case "workflow/workbench": {
              const tab = area.getByRole("tab").nth(1);
              await tab.focus();
              await p.keyboard.press("Enter");
              if ((await tab.getAttribute("aria-selected")) !== "true")
                await tab.click();
              assert.equal(await tab.getAttribute("aria-selected"), "true");
              await noWrite(/休假委托|Delegation/i);
              break;
            }
          }
          assert.equal(
            await p.evaluate(() => document.documentElement.scrollWidth),
            p.viewportSize().width
          );
        } catch (e) {
          const why = [
            name,
            read,
            en,
            e.message.slice(0, 150),
            await p.evaluate(() => window.fixtureCalls.slice(-3))
          ];
          failures.push(why);
          console.log("FAIL", why);
        }
      }
      console.log("checked", read, en, panels.size);
    }
  assert.equal(failures.length, 0);
});
