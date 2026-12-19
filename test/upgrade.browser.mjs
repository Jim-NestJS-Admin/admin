import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";
await runInBrowser(async (p, go) => {
  for (const [lang, width] of [
    ["zh", 1440],
    ["en", 390]
  ]) {
    await p.setViewportSize({ width, height: 860 });
    await go("upgrade.html?" + lang);
    await p.locator("summary").click();
    const input = p.locator("textarea");
    const report = {
      valid: false,
      diagnostics: {
        scope: "offline",
        module: "equipment/inspection",
        issues: [
          "grants_unknown",
          "registration",
          "diverged",
          "schema",
          "pending",
          "blocked"
        ]
      }
    };
    await input.fill(JSON.stringify(report));
    await p.locator("li").nth(5).waitFor();
    const text = await p.locator("ul").innerText();
    assert.match(text, lang === "zh" ? /停止重放/ : /Stop replay/);
    assert(!text.includes("codegen.upgrade"));
    assert(
      await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
    );
    report.diagnostics.module = "other/test";
    await input.fill(JSON.stringify(report));
    await p
      .getByText(lang === "zh" ? /请检查报告格式/ : /Check the report/)
      .waitFor();
    assert.deepEqual(await p.evaluate(() => window.race()), [
      "",
      false,
      "",
      ""
    ]);
    assert.equal(await p.locator("textarea").inputValue(), "");
    console.log("PASS", lang, width);
  }
});
