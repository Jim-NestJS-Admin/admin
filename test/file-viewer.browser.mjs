import { readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";

await runInBrowser(
  async (p, go) => {
    await p.setViewportSize({ width: 1280, height: 800 });
    await go("office-browser.html");
    const pdfPage = await p.context().newPage();
    await pdfPage.setContent(
      '<p style="break-after:page">Page one</p><p>Page two</p>'
    );
    const pdf = await pdfPage.pdf();
    await pdfPage.close();
    const recording = await p
      .context()
      .browser()
      .newPage({
        viewport: { width: 320, height: 180 },
        recordVideo: { dir: tmpdir() }
      });
    const clip = recording.video();
    await recording.setContent(
      "<div style='background:blue;height:90px'></div>"
    );
    await recording.waitForTimeout(400);
    await recording.close();
    const video = await readFile(await clip.path()).finally(() =>
      clip.delete()
    );
    const png = await p.screenshot();
    await p.locator("input").setInputFiles([
      { name: "图像.png", mimeType: "image/png", buffer: png },
      { name: "文档.pdf", mimeType: "application/pdf", buffer: pdf },
      { name: "图像2.png", mimeType: "image/png", buffer: png }
    ]);
    const image = p.locator(".el-image-viewer__img");
    await p.waitForFunction(
      () =>
        document.querySelector(".el-image-viewer__img")?.naturalWidth === 1280
    );
    const controls = p.locator(".el-image-viewer__actions__inner .el-icon");
    await controls.nth(1).click();
    assert.doesNotMatch(await image.getAttribute("style"), /scale\(1[,)]/);
    await controls.last().click();
    assert.match(await image.getAttribute("style"), /90deg/);
    await p.keyboard.press("ArrowRight");
    await p.waitForFunction(() => document.body.dataset.lastLoad === "2");
    await p.keyboard.press("Escape");
    await p.locator("input").setInputFiles([
      {
        name: "test.zip",
        mimeType: "application/zip",
        buffer: Buffer.from("test")
      },
      {
        name: "movie.webm",
        mimeType: "video/webm",
        buffer: Buffer.from(video)
      },
      { name: "two.pdf", mimeType: "application/pdf", buffer: pdf }
    ]);
    const b = name => p.getByRole("button", { name, exact: true });
    const viewer = p.locator(".jim-viewer");
    await viewer.locator(".notice").waitFor();
    assert.equal(await p.locator("body").getAttribute("data-last-load"), "2");
    await b("下一个文件").click();
    await p.waitForFunction(
      () => document.querySelector("video")?.readyState >= 1
    );
    await b("下一个文件").click();
    await viewer.locator("canvas").first().waitFor();
    await viewer.locator(".pdf-tools .el-button").first().click();
    await p.waitForFunction(
      () => document.querySelectorAll(".pdf-pages canvas").length === 2
    );
    await p.setViewportSize({ width: 375, height: 680 });
    assert.ok(await viewer.evaluate(n => n.scrollWidth <= innerWidth));
    await p.keyboard.press("ArrowLeft");
    await viewer.locator("video").waitFor();
    await p.keyboard.press("Escape");
    await viewer.waitFor({ state: "detached" });
    console.log(
      "全屏、缩放旋转、切换、ZIP 不取原件、视频、双页 PDF、窄屏和退出通过"
    );
  },
  { sandboxFrame: true }
);
