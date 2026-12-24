import { runInBrowser } from "./local-browser.mjs";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
await runInBrowser(async (p, go) => {
  await go("upload-browser.html");
  const choose = () =>
    p.locator("input[type=file]").setInputFiles({
      name: "fixture.png",
      mimeType: "image/png",
      buffer: Buffer.alloc(8192)
    });
  const button = name => p.getByRole("button", { name, exact: true });
  await choose();
  await p.waitForFunction(
    () => Number(sessionStorage.getItem("offset")) >= 1024
  );
  await button("暂停").click();
  assert.equal(
    await p.locator(".el-overlay:visible, [role=dialog]:visible").count(),
    0
  );
  await button("收起上传进度").click();
  await button("继续").waitFor({ state: "hidden" });
  await button("上传文件").click({ trial: true });
  await button("展开上传进度").click();
  await button("继续").waitFor();
  const paused = await p.evaluate(() =>
    Number(sessionStorage.getItem("offset"))
  );
  assert.ok(paused > 0 && paused < 8192);
  assert.ok(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
  );
  await p.reload();
  await p.evaluate(() => sessionStorage.setItem("fail", "1"));
  await choose();
  await button("重试").waitFor();
  assert.equal(await p.getAttribute("body", "data-start"), String(paused));
  await p.evaluate(() => sessionStorage.setItem("finishTimeout", "1"));
  await button("重试").click();
  await button("关闭并核对").waitFor();
  await button("重试").click();
  await p.waitForSelector('body[data-saved="8192"]', { state: "attached" });
  await p.setViewportSize({ width: 1440, height: 900 });
  await choose();
  await button("暂停").click();
  await button("继续").click();
  await button("取消").click();
  await p.waitForSelector('body[data-cancelled="yes"]', { state: "attached" });
  console.log("上传暂停、刷新恢复、重试、完成和取消通过");
  await p.locator(".el-overlay").waitFor({ state: "hidden" });
  const drag = (type, sizes = [512], selector = "#app") =>
    p.evaluate(
      ({ type, sizes, selector }) => {
        const dataTransfer = new DataTransfer();
        if (!sizes.length) dataTransfer.setData("text/plain", "text");
        for (const size of sizes)
          dataTransfer.items.add(
            new File([new Uint8Array(size)], size + ".png", {
              type: "image/png"
            })
          );
        return document.querySelector(selector).dispatchEvent(
          new DragEvent(type, {
            dataTransfer,
            bubbles: true,
            cancelable: true
          })
        );
      },
      { type, sizes, selector }
    );
  const mask = p.locator(".file-drop");
  assert.equal(await drag("dragenter", []), true);
  assert.equal(await mask.count(), 0);
  await drag("dragenter");
  await mask.waitFor();
  assert.deepEqual(
    await mask.boundingBox(),
    await p.locator("#app").boundingBox()
  );
  await drag("dragover", [512], "aside");
  await mask.waitFor({ state: "hidden" });
  assert.equal(await drag("drop", [512], "aside"), false);
  assert.equal(await p.locator(".upload-panel:visible").count(), 0);
  await drag("dragenter");
  await mask.waitFor();
  await drag("dragleave");
  await mask.waitFor({ state: "hidden" });
  await drag("dragenter");
  assert.equal(await drag("dragover"), false);
  assert.equal(await drag("drop", [512, 0, 768]), false);
  await mask.waitFor({ state: "hidden" });
  await p.getByText("还有 1 个文件等待上传").waitFor();
  await p.waitForSelector('body[data-count="3"]', { state: "attached" });
  assert.equal(await p.getAttribute("body", "data-saved"), "768");
  await p.locator(".el-overlay").waitFor({ state: "hidden" });
  await p.evaluate(() => sessionStorage.setItem("fail", "1"));
  await drag("drop", [512, 640]);
  await button("跳过此文件").click();
  await p.waitForSelector('body[data-count="4"]', { state: "attached" });
  assert.equal(await p.getAttribute("body", "data-saved"), "640");
  await p.locator(".el-overlay").waitFor({ state: "hidden" });
  const file = p.locator("input[type=file]");
  const sample = Buffer.alloc(12 * 1024 * 1024 + 7, 7);
  await file.setInputFiles({
    name: "demo.MP4",
    mimeType: "video/mp4",
    buffer: sample
  });
  await p.waitForSelector('body[data-count="5"]', { state: "attached" });
  assert.equal(await p.getAttribute("body", "data-extension"), "mp4");
  assert.equal(
    await p.getAttribute("body", "data-saved"),
    String(sample.length)
  );
  assert.equal(await p.getAttribute("body", "data-max-part"), "4194304");
  assert.equal(
    await p.getAttribute("body", "data-digest"),
    createHash("sha256").update(sample).digest("hex")
  );
  await p.locator(".el-overlay").waitFor({ state: "hidden" });
  await file.setInputFiles({
    name: "large.docx",
    mimeType: "",
    buffer: sample
  });
  await p.getByText(/large.docx.*10 MiB/).waitFor();
  const limit = p.getByRole("spinbutton");
  await limit.fill("1");
  await limit.blur();
  await p.getByText("MP4", { exact: true }).click();
  await button("保存上传策略").click();
  await p.waitForSelector("body[data-saved-policy]", { state: "attached" });
  const saved = JSON.parse(await p.getAttribute("body", "data-saved-policy"));
  assert.equal(saved.maxMiB, 1);
  assert.equal(saved.extensions.includes("mp4"), false);
  await file.setInputFiles([
    { name: "disabled.mp4", mimeType: "video/mp4", buffer: Buffer.alloc(8) },
    { name: "large.png", mimeType: "image/png", buffer: Buffer.alloc(1048577) },
    { name: "script.exe", mimeType: "image/png", buffer: Buffer.alloc(4) }
  ]);
  await p
    .getByText(/未开放.*disabled.mp4.*large.png.*1 MiB.*暂不支持.*script.exe/)
    .waitFor();
  await p.evaluate(() => (document.body.dataset.offline = "true"));
  await choose();
  await p.getByText(/无法读取上传策略/).waitFor();
  assert.equal(await p.getAttribute("body", "data-count"), "5");
  console.log(
    "大文件多段摘要、分片大小、Office 限额、保存后策略更新、逐项拒绝与读取失败通过"
  );
  await p.evaluate(() => {
    delete document.body.dataset.offline;
    sessionStorage.setItem("invalidFormat", "1");
  });
  await drag("drop", [512]);
  await p.getByText("文件格式不符", { exact: true }).waitFor();
  assert.equal(await button("重试").count(), 0);
  await button("取消").click();
  await p.locator(".el-overlay").waitFor({ state: "hidden" });
  await p.evaluate(() => window.dispatchEvent(new Event("test-revoke")));
  await drag("dragenter");
  assert.equal(await mask.count(), 0);
  await drag("drop");
  assert.equal(await p.locator(".upload-panel:visible").count(), 0);
  console.log("主区域拖放、导航排除、离开、文本、批量过滤、失败跳过和权限通过");
  await p.route("**/test/download-fixture", route =>
    route.fulfill({
      contentType: "application/octet-stream",
      body: sample
    })
  );
  const result = await p.evaluate(async length => {
    const { downloadTarget } = await import(
      "/src/views/file/stream-download.ts"
    );
    let committed = 0;
    let aborted = 0;
    let bytes = 0;
    window.showSaveFilePicker = async () => ({
      createWritable: async () =>
        new WritableStream({
          write(chunk) {
            bytes += chunk.length;
          },
          close() {
            committed++;
          },
          abort() {
            aborted++;
          }
        })
    });
    const config = {
      method: "get",
      url: location.origin + "/test/download-fixture",
      headers: {}
    };
    const signal = new AbortController().signal;
    const ok = await downloadTarget("demo.mp4", length, signal);
    await ok(config);
    const first = bytes;
    const truncated = await downloadTarget("demo.mp4", length + 1, signal);
    await truncated(config).catch(() => undefined);
    return { committed, aborted, first };
  }, sample.length);
  assert.deepEqual(result, { committed: 1, aborted: 1, first: sample.length });
  console.log("大文件流式写入和截断中止通过");
});
