import { createRequire } from "node:module";
import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";

// 跨仓验收，用同级后端已有的 ZIP 库生成合成数据，不依赖 Office 或外部服务。
const { zipSync } = createRequire(
  new URL("../../server/package.json", import.meta.url)
)("fflate");
await runInBrowser(
  async (p, go) => {
    await go("office-browser.html");
    const choose = (name, buffer) =>
      p.locator("input[type=file]").setInputFiles({
        name,
        buffer,
        mimeType: "application/octet-stream"
      });
    for (const [ext, path] of [
      ["docx", "word/document.xml"],
      ["xlsx", "xl/workbook.xml"],
      ["pptx", "ppt/slides/slide1.xml"]
    ]) {
      const buffer = Buffer.from(
        zipSync({ [path]: Buffer.from("<p>partial preview</p>") })
      );
      await choose("incomplete." + ext, buffer);
      await p.getByText(/预览失败/).waitFor();
      assert.equal(await p.locator("iframe,pre,.sheet-grid").count(), 0);
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth
        )
      );
      await p.keyboard.press("Escape");
      await p.locator("input[type=file]").waitFor({ state: "attached" });
    }
    await p.setViewportSize({ width: 1440, height: 900 });
    const { Workbook } = createRequire(
      new URL("../../server/package.json", import.meta.url)
    )("exceljs");
    const workbook = new Workbook();
    workbook.addWorksheet("设备").addRow(["编号", "名称"]);
    workbook.addWorksheet("统计").addRow(["合计", 3]);
    await choose(
      "example.xlsx",
      Buffer.from(await workbook.xlsx.writeBuffer())
    );
    const viewer = p.frameLocator("iframe");
    await viewer.locator("canvas").first().waitFor();
    assert.equal(
      await p.locator("iframe").getAttribute("sandbox"),
      "allow-scripts"
    );
    await viewer.locator(".x-spreadsheet-menu li").nth(2).click();
    const current = viewer.locator(".x-spreadsheet-menu li.active");
    assert.equal(await current.textContent(), "统计");
    assert.equal(await p.getByText("简版预览").count(), 0);
    await p.keyboard.press("Escape");
    await p.locator("input[type=file]").waitFor({ state: "attached" });
    await choose("broken.docx", Buffer.from("bad"));
    await p.getByText(/预览失败/).waitFor();
    await p.getByRole("button", { name: "下载" }).click();
    assert.equal(await p.getAttribute("body", "data-download"), "yes");
    await p.evaluate(() => window.dispatchEvent(new Event("test-revoke")));
    await p.getByRole("button", { name: "下载" }).waitFor({ state: "hidden" });
    console.log("Excel 多表切换、Office 异常提示、下载权限和窄屏通过");
  },
  { sandboxFrame: true }
);
