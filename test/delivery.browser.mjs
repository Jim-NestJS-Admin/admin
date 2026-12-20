import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";
await runInBrowser(async (p, go) => {
  await go("delivery.html?zh");
  const other = await p.context().newPage();
  other.setDefaultTimeout(12000);
  const errors = [];
  other.on("pageerror", err => errors.push(err.message));
  await other.goto(p.url().replace("?zh", "?en"));
  const open = async page => {
    await page.locator("#app button").click();
    await page.locator(".delivery button").first().waitFor();
  };
  await open(p);
  await open(other);
  const choose = async page => {
    await page.locator(".delivery button").first().click();
    await page.waitForSelector(".delivery .cancel:focus");
  };
  // 只读时焦点停留在触发按钮，首次 Escape 不应同时关闭审批抽屉。
  await other.keyboard.press("Escape");
  await other.locator(".delivery-panel").waitFor({state:"hidden"});
  await other.locator(".el-drawer:visible").waitFor();
  await open(other);
  await choose(other);
  await other.keyboard.press("Escape");
  await other.locator("#app button:focus").waitFor();
  await open(other);
  await choose(p);
  await p.locator(".delivery .el-button--primary").click();
  await p.getByText("已人工确认收到").waitFor();
  await other.getByText("Receipt confirmed manually").waitFor();
  await other.evaluate(() => {
    localStorage.removeItem("mock-state");
    window.dispatchEvent(new Event("online"));
  });
  await choose(other);
  await other.evaluate(() => localStorage.setItem("mock-state", "cancelled"));
  await other.locator(".delivery .el-button--primary").click();
  await other.getByText("stale").waitFor();
  await other.evaluate(() => {
    localStorage.removeItem("mock-state");
    window.dispatchEvent(new Event("delivery-refresh"));
  });
  await other.locator(".delivery button").first().waitFor();
  await other.evaluate(() => window.revoke());
  await other.locator(".delivery-panel").waitFor({ state: "hidden" });
  await other.locator("#app button").click();
  await other.locator(".delivery:visible").first().waitFor();
  assert.equal(await other.locator(".delivery button").count(), 0);
  for (const page of [other, p]) {
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    );
    await page.evaluate(() => window.leave());
    await page.locator(".delivery-panel").waitFor({ state: "hidden" });
    assert.equal(await page.locator("#app button").count(), 0);
  }
  assert.deepEqual(errors, []);
  await other.close();
});
