import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInBrowser } from "./local-browser.mjs";

await runInBrowser(
  async (p, go) => {
    const panel = p.locator(".plugin-resource");
    const output = async () =>
      JSON.parse(await p.locator("output").textContent());
    const button = name => p.getByRole("button", { name, exact: true });
    const control = id => p.locator("#" + id).dispatchEvent("click");
    const toggle = panel.locator(":scope > header button");
    const dialog = p.getByRole("dialog");
    const text = panel.getByText("ORD-2", { exact: true });
    await p.setViewportSize({ width: 1200, height: 840 });
    await go("plugin-pages.html");
    await panel.getByText("ORD-1").waitFor({ timeout: 35000 });
    await toggle.click();
    await panel
      .locator(":scope > header h2")
      .getByText("Orders / Board")
      .waitFor();
    assert.equal(await p.locator("iframe").count(), 0);
    assert.equal(await panel.getByText("Enabled", { exact: true }).count(), 0);
    await toggle.click();
    await panel.getByText("Enabled", { exact: true }).first().waitFor();
    await button("新增").click();
    await dialog.locator("input[type=text]").fill("ORD-2");
    await dialog.locator("input[type=number]").fill("4");
    await button("保存").click();
    await text.waitFor();
    const row = panel.locator("tr").filter({ hasText: "ORD-2" });
    await row.getByText("编辑").click();
    await dialog.locator("input[type=number]").fill("7");
    await button("保存").click();
    await row.getByText("7", { exact: true }).waitFor();
    await row.locator(".el-checkbox").click();
    await p.getByRole("button", { name: /批量删除/ }).click();
    await button("确定").click();
    await text.waitFor({ state: "hidden" });
    const writes = (await output()).filter(item => item.key);
    assert.deepEqual(
      writes.map(item => item.action),
      ["add", "update", "delete"]
    );
    assert.deepEqual(writes[0].body.data, {
      orderNo: "ORD-2",
      quantity: 4,
      enabled: false
    });
    assert.deepEqual(writes[1].body, {
      id: "2",
      version: 1,
      data: { ...writes[0].body.data, quantity: 7 }
    });
    assert.deepEqual(writes[2].body, { ids: ["2"] });
    assert.equal(new Set(writes.map(item => item.key)).size, 3);
    assert.ok(
      writes.every(
        item => item.resource === "order" && item.id === "fulfillment"
      )
    );
    await control("switch");
    await panel.getByText("SKU-7").waitFor();
    assert.equal(await panel.getByText("ORD-1").count(), 0);
    assert.equal(await button("新增").count(), 0);
    await control("deny");
    await panel.locator(".el-alert").waitFor();
    assert.equal(await panel.getByText("SKU-7").count(), 0);
    console.log("PASS 插件视图、标准视图、新增、更新、删除、多资源切换和撤权");
    await p.setViewportSize({ width: 390, height: 844 });
    await go("plugin-pages.html?en&bad");
    await panel.getByText("ORD-1").waitFor();
    await toggle.click();
    await panel.getByText(/Plugin view unavailable/).waitFor();
    assert.equal(await p.locator("iframe").count(), 0);
    assert.equal(
      await panel.locator(":scope > header h2").innerText(),
      "Orders"
    );
    assert.ok(await panel.evaluate(el => el.scrollWidth <= el.clientWidth + 2));
    await go("plugin-pages.html?export&deny");
    const preview = async () => {
      await p.locator(".wizard-steps .el-step").last().click();
      await p
        .locator(".wizard-foot")
        .getByText(/重新预览|Preview again/i)
        .waitFor();
      assert.ok(
        await p
          .locator(".wizard-foot")
          .evaluate(el => el.scrollWidth <= el.clientWidth + 2)
      );
    };
    await preview();
    assert.equal(await button("导出插件声明").count(), 0);
    await go("plugin-pages.html?export&en");
    await preview();
    await button("Export plugin manifest").waitFor();
    await go("plugin-pages.html?export");
    await preview();
    await button("导出插件声明").click();
    const [file] = await Promise.all([
      p.waitForEvent("download"),
      button("下载 plugin.json").click()
    ]);
    assert.equal(file.suggestedFilename(), "plugin.json");
    assert.deepEqual(JSON.parse(await readFile(await file.path(), "utf8")), {
      id: "fulfillment"
    });
    assert.deepEqual(await output(), ["fulfillment"]);
    console.log("PASS 英文窄屏、无效视图回退、导出权限与下载");
  },
  { sandboxFrame: true }
);
