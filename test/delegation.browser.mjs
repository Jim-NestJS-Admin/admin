import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";

await runInBrowser(async (p, go) => {
  const dialogs = p.getByRole("dialog", { name: /休假委托|Leave delegation/ });
  const form = dialogs.first();
  const confirm = dialogs.nth(1);
  const trigger = p.locator("#app .el-button");
  const writes = p.locator("output");
  const closed = () => form.waitFor({ state: "hidden" });
  const open = async () => {
    await trigger.click();
    await form.getByText("Test member").waitFor();
    assert.doesNotMatch(await form.innerText(), /workflow\.|crud\./);
  };
  const button = (container, name) =>
    container.getByRole("button", { name, exact: true });
  const now = new Date(2026, 11, 17, 9).getTime();
  for (const lang of ["zh", "en"]) {
    const [save, stop, cancel, accept] =
      lang === "en"
        ? ["Save delegation", "Stop delegation", "Cancel", "Confirm"]
        : ["保存委托", "停止委托", "取消", "确定"];
    const visit = async (days = 1) => {
      await go("delegation-browser.html?lang=" + lang + "&days=" + days);
      await p.clock.setFixedTime(now);
      await open();
    };
    await p.setViewportSize({ width: 390, height: 844 });
    await go("delegation-browser.html?blank&lang=" + lang);
    await p.clock.setFixedTime(now);
    await trigger.click();
    assert.ok(await button(form, save).isDisabled());
    await form.locator(".resource-select .el-button").click();
    await p.getByText("Test member").first().click();
    await p
      .locator(".member-confirm-actions .el-button--primary:visible")
      .click();
    const fields = form.locator(".el-date-editor input");
    const fill = async (index, value) => {
      await fields.nth(index).fill(value);
      await fields.nth(index).press("Enter");
      await p
        .locator(".el-picker-panel:visible")
        .first()
        .waitFor({ state: "hidden" });
    };
    await fill(0, "2026-12-18 09:00");
    await fill(1, "2026-12-18 08:00");
    await form.locator(".period-error").waitFor();
    assert.ok(await button(form, save).isDisabled());
    await fill(1, "2026-12-18 18:00");
    await button(form, save).click();
    await button(confirm, accept).click();
    await closed();
    assert.deepEqual(JSON.parse(await writes.getAttribute("data-body")), {
      version: 0,
      enabled: true,
      delegateId: "24",
      startsAt: new Date(2026, 11, 18, 9).getTime(),
      endsAt: new Date(2026, 11, 18, 18).getTime()
    });
    await visit();
    for (const index of [0, 1]) {
      await fields.nth(index).click();
      const panel = p.locator(".el-picker-panel:visible").first();
      await panel.waitFor();
      await p
        .waitForFunction(
          () => {
            const el = [...document.querySelectorAll(".el-picker-panel")].find(
              x => x.clientWidth
            );
            if (!el) return false;
            const rect = el.getBoundingClientRect();
            return (
              rect.left >= 0 &&
              rect.top >= 0 &&
              rect.right <= innerWidth &&
              rect.bottom <= innerHeight
            );
          },
          null,
          { timeout: 3000 }
        )
        .catch(async () => {
          throw Error(
            "日期面板超出屏幕 " + JSON.stringify(await panel.boundingBox())
          );
        });
      await p.keyboard.press("Escape");
      await panel.waitFor({ state: "hidden" });
    }
    // 在确认之前切换组织，关闭弹窗并丢弃旧操作。
    for (const name of [save, stop]) {
      await button(form, name).click();
      await button(confirm, accept).waitFor();
      await p.locator("#reset").dispatchEvent("click");
      await closed();
      assert.equal(await writes.innerText(), "");
      await open();
    }
    await button(form, save).click();
    await button(confirm, cancel).click();
    await confirm.waitFor({ state: "hidden" });
    assert.equal(await writes.innerText(), "");
    await button(form, save).click();
    await button(confirm, accept).waitFor();
    await p.clock.setFixedTime(now + 600000);
    await button(confirm, accept).click();
    await form.locator(".period-error").waitFor();
    assert.equal(await writes.innerText(), "");
    assert.ok(await button(form, save).isDisabled());
    await button(form, stop).click();
    await button(confirm, accept).click();
    await closed();
    assert.equal(await writes.innerText(), "stop");
    await visit(91);
    await form.locator(".period-error").waitFor();
    assert.ok(await button(form, save).isDisabled());
    assert.equal(await writes.innerText(), "");
    await visit(90);
    await p.setViewportSize({ width: 1040, height: 780 });
    await form.locator(".el-range-editor").waitFor();
    await button(form, save).click();
    await button(confirm, accept).click();
    await closed();
    assert.equal(await writes.innerText(), "save");
    await open();
    await button(form, stop).click();
    await button(confirm, accept).waitFor();
    await p.locator("#unmount").dispatchEvent("click");
    await closed();
    assert.equal(await writes.innerText(), "save");
    console.log("PASS", lang, "委托、停止、切组织、卸载、时间范围、手机与桌面");
  }
});
