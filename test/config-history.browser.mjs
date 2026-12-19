import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";
await runInBrowser(async (p, go) => {
  await p.setViewportSize({ width: 1440, height: 900 });
  await go("page-matrix.html?configRace");
  await p.locator("select").first().selectOption("system/page-config");
  const text = name => p.getByText(name, { exact: true }).first();
  await text("配置user").click();
  await text("虚拟表格").click();
  await text("配置role").click();
  await p.locator(".el-message-box").getByText("取消", { exact: true }).click();
  assert.equal(await p.locator(".config-title h2").innerText(), "配置user");
  await p.evaluate(() => {
    void window.leaveConfig();
  });
  const leave = p
    .locator(".el-message-box:visible")
    .filter({ hasText: "确定离开此页面" });
  await leave.getByText("取消", { exact: true }).click();
  assert.equal(
    await p.locator("html").getAttribute("data-view"),
    "/system/page-config"
  );
  const action = label =>
    p.locator(".config-actions").getByText(label, { exact: true }).click();
  await action("保存");
  await p.waitForFunction(
    () =>
      window.fixtureCalls.includes("save:1") &&
      window.fixtureCalls.filter(x => x === "load").length === 2
  );
  await action("修改历史");
  const drawer = p.locator(".el-drawer:visible");
  const preview = drawer.getByText("预览", { exact: true });
  await preview.nth(0).click();
  await preview.nth(1).click();
  await drawer
    .locator("pre")
    .getByText(/snapshot-2/)
    .waitFor();
  await p.evaluate(() => window.releaseHistory());
  await p.waitForFunction(() => window.fixtureCalls.includes("preview:1"));
  assert.match(await drawer.locator("pre").innerText(), /snapshot-2/);
  await drawer.getByText("恢复", { exact: true }).first().click();
  await p.locator(".el-message-box .el-button--primary").click();
  await p.waitForFunction(
    () =>
      window.fixtureCalls.includes("restore:1") &&
      window.fixtureCalls.filter(x => x === "load").length === 3
  );
  await p.evaluate(() => window.resetConfig());
  await drawer.waitFor({ state: "hidden" });
  assert.equal(
    (await p.locator(".config-title h2").innerText()) === "配置user",
    false
  );
  console.log(
    "PASS T228 加载、切换取消、离开确认、保存、乱序快照、恢复和身份重置"
  );
});
