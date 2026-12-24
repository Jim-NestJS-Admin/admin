import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";
await runInBrowser(async (p, go) => {
  const panel = p.locator(".runtime-monitor");
  const refresh = panel.getByRole("button");
  const control = id => p.locator("#" + id).dispatchEvent("click");
  const totals = async () =>
    JSON.parse(await p.locator("output").textContent());
  const sample = async n => {
    await panel.getByText(String(256 + n) + " MiB", { exact: true }).waitFor();
    assert.equal(await panel.locator(".metrics dd").count(), 3);
    const status = await panel.locator(".service-list").innerText();
    assert.match(status, /warehouse-parcel/);
    assert.match(status, n === 1 ? /green/ : /回退|Fallback/);
    assert.doesNotMatch(status, /runtimeMonitor\./);
    assert.equal(await panel.getAttribute("aria-busy"), "false");
    assert.ok(await panel.evaluate(el => el.scrollWidth <= el.clientWidth));
  };
  const empty = async text => {
    await panel.locator(".el-alert").filter({ hasText: text }).waitFor();
    assert.equal(await panel.locator(".metrics,footer").count(), 0);
    assert.doesNotMatch(
      await panel.innerText(),
      /MiB|warehouse-parcel|runtimeMonitor\.|pageStatus\.|内部调试信息/
    );
  };
  for (const lang of ["zh", "en"]) {
    const english = lang === "en";
    const denied = english ? /permission/ : /没有访问/;
    const cleared = english ? /session changed/ : /会话已切换/;
    await p.setViewportSize({ width: 390, height: 844 });
    const url = "runtime-monitor.html?lang=" + lang;
    await go(url + "&tenant");
    await panel.waitFor({ timeout: 35000 });
    await empty(denied);
    assert.equal(await refresh.count(), 0);
    assert.deepEqual(await totals(), [0, 0]);
    await go(url);
    await sample(1);
    assert.match(
      await panel.innerText(),
      english ? /1h 1m 1s/ : /1 小时 1 分 1 秒/
    );
    assert.match(
      await panel.innerText(),
      english ? /Check failed/ : /检查失败/
    );
    assert.equal(await panel.locator("li .el-tag--danger").count(), 1);
    assert.equal(await panel.locator("li .el-tag--success").count(), 1);
    assert.match(await panel.locator("footer").innerText(), /12 (ms|毫秒)/);
    await control("reset");
    await empty(cleared);
    await refresh.focus();
    await p.keyboard.press("Enter");
    await sample(2);
    assert.equal(await panel.locator("li .el-tag--success").count(), 2);
    await control("error");
    await refresh.click();
    await empty(english ? /Could not load/ : /未能获取/);
    await control("deny");
    await refresh.click();
    await empty(denied);
    await refresh.click();
    await sample(5);
    await control("revoke");
    await empty(denied);
    assert.equal(await refresh.count(), 0);
    await control("grant");
    await empty(cleared);
    await p.setViewportSize({ width: 1150, height: 800 });
    await p.locator("html").evaluate(el => el.classList.add("dark"));
    for (const [index, clear, restore] of [
      [6, "reset", ""],
      [8, "tenant", "platform"],
      [10, "revoke", "grant"]
    ]) {
      await control("hold");
      await refresh.click();
      await panel.locator(".el-skeleton").waitFor();
      assert.equal(await panel.getAttribute("aria-busy"), "true");
      assert.equal(await panel.locator(".metrics").count(), 0);
      await control(clear);
      if (restore) {
        await empty(denied);
        await control(restore);
      }
      await empty(cleared);
      await refresh.click();
      await sample(index + 1);
      await control("release");
      await p.evaluate(
        () =>
          new Promise(done =>
            requestAnimationFrame(() => requestAnimationFrame(done))
          )
      );
      await sample(index + 1);
    }
    assert.deepEqual(await totals(), [11, 3]);
    console.log(
      "PASS",
      lang,
      "平台权限、依赖状态、键盘刷新、失败重试、会话重置和旧响应隔离、390/1150px"
    );
  }
});
