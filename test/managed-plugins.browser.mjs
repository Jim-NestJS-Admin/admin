import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";

await runInBrowser(async (p, go) => {
  const panel = p.locator(".plugin-manager");
  const row = panel.locator('[aria-label="fulfillment"]');
  const button = name => row.locator('[data-action="' + name + '"]');
  const dialog = p.getByRole("dialog");
  const confirm = dialog.locator(".el-dialog__footer button").last();
  const state = async () => JSON.parse(await p.locator("output").textContent());
  const control = id => p.locator("#" + id).dispatchEvent("click");
  const noOverflow = async el =>
    assert.equal(
      await el.evaluate(node => node.scrollWidth > node.clientWidth + 2),
      false
    );
  const accept = async () => {
    await confirm.click();
    await dialog.waitFor({ state: "hidden" });
  };
  const action = async name => {
    await button(name).click();
    await dialog.waitFor();
    await noOverflow(dialog);
  };
  for (const lang of ["zh", "en"]) {
    const url = "managed-plugins.html?lang=" + lang;
    const en = lang === "en";
    const refresh = panel.getByRole("button", {
      name: en ? "Refresh status" : "刷新状态"
    });
    const upload = panel.getByRole("button", {
      name: en ? "Upload plugin" : "上传插件"
    });
    await p.setViewportSize(
      en ? { width: 390, height: 844 } : { width: 1280, height: 840 }
    );
    await go(url + "&tenant");
    await panel.locator(".el-alert").waitFor({ timeout: 35000 });
    assert.equal((await state()).reads, 0);
    assert.equal(await refresh.count(), 0);
    await go(url + "&setup");
    await panel.getByText(/JIM_PLUGINS/).waitFor();
    assert.equal(await upload.count(), 0);
    await go(url + "&read");
    await row.waitFor();
    assert.equal(await panel.locator("article button").count(), 0);
    assert.equal(await upload.count(), 0);
    await go(url);
    await row.waitFor();
    if (en) await p.locator("html").evaluate(el => el.classList.add("dark"));
    assert.equal(await panel.locator("article").count(), 4);
    await noOverflow(panel);
    const search = panel.getByRole("textbox");
    await search.fill("catalog");
    assert.equal(await panel.locator("article").count(), 1);
    assert.match(
      await panel.locator("article").innerText(),
      en ? /Re-enable/ : /重新启用/
    );
    await search.fill("");
    await upload.focus();
    await p.keyboard.press("Enter");
    const file = async (name, buffer) =>
      dialog
        .locator('input[type="file"]')
        .setInputFiles({ name, mimeType: "application/json", buffer });
    for (const [name, buffer] of [
      ["bad.json", Buffer.from("{}")],
      ["large.jim", Buffer.alloc(700 * 1024 + 1)]
    ]) {
      await file(name, buffer);
      assert.ok(await confirm.isDisabled());
    }
    await file("bad.jim", Buffer.from([255, 255]));
    await confirm.click();
    await dialog.locator(".el-alert--error").waitFor();
    assert.equal((await state()).writes.length, 0);
    await file("order.jim", Buffer.from(' { "note": "测试" }\r\n'));
    await accept();
    assert.equal((await state()).writes[0].exact, true);
    await action("install");
    assert.match(await dialog.innerText(), /订单号/);
    assert.match(await dialog.innerText(), /库存/);
    assert.match(await dialog.innerText(), /1\.2\.0/);
    await accept();
    await action("enable");
    await accept();
    await action("upgrade");
    assert.match(await dialog.innerText(), /1\.10\.0/);
    await dialog.locator(".el-select").click();
    await p.getByRole("option", { name: "1.3.0" }).waitFor();
    assert.equal(await p.getByRole("option").count(), 2);
    await p.getByRole("option", { name: "1.10.0" }).click();
    await control("fail");
    await confirm.click();
    await dialog.locator(".el-alert--error").waitFor();
    assert.doesNotMatch(await dialog.innerText(), /内部测试堆栈/);
    assert.match(await row.locator(".version strong").innerText(), /1\.2\.0/);
    await accept();
    const writes = (await state()).writes;
    assert.deepEqual(writes.at(-1), writes.at(-2));
    assert.match(writes.at(-1).key, /^[\da-f-]{36}$/);
    assert.equal(writes.at(-1).digest, "b".repeat(64));
    assert.equal(await button("upgrade").count(), 0);
    assert.match(await row.locator(".version strong").innerText(), /1\.10\.0/);
    await action("rollback");
    await accept();
    assert.equal((await state()).writes.at(-1).digest, "a".repeat(64));
    await action("disable");
    await accept();
    await action("uninstall");
    assert.ok(await confirm.isDisabled());
    await dialog.locator(".el-checkbox").click();
    await accept();
    assert.equal(await row.locator(".actions button").count(), 0);
    assert.deepEqual(
      (await state()).writes.map(w => w.action),
      [
        "upload",
        "install",
        "enable",
        "upgrade",
        "upgrade",
        "rollback",
        "disable",
        "uninstall"
      ]
    );
    assert.doesNotMatch(await panel.innerText(), /pluginManager\./);
    await upload.click();
    await file("order.jim", Buffer.from("{}"));
    await accept();
    await action("install");
    await control("revoke");
    await dialog.waitFor({ state: "hidden" });
    assert.equal(await button("install").count(), 0);
    await control("hold");
    await refresh.click();
    await panel.locator(".el-skeleton").waitFor();
    await control("reset");
    await control("release");
    await panel.locator(".el-alert").waitFor();
    assert.equal((await state()).aborts, 1);
    assert.equal(await panel.locator("article").count(), 0);
    console.log(
      "PASS",
      lang,
      "插件权限、上传校验、完整生命周期、故障重试、会话清理"
    );
  }
});
