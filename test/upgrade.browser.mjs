import { createHash } from "node:crypto";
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
    const input = p.locator(".upgrade-report textarea");
    const report = {
      valid: false,
      diagnostics: {
        version: 3,
        scope: "offline",
        target: createHash("sha256")
          .update(JSON.stringify({ a: 1 }, null, 2) + "\n")
          .digest("hex"),
        preview: createHash("sha256")
          .update(JSON.stringify("current") + "\n")
          .digest("hex"),
        evidence: {
          history: true,
          audit: true,
          columns: "conflict",
          indexes: "verified"
        },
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
    await p.locator(".upgrade-report li").nth(5).waitFor();
    const text = await p.locator(".upgrade-report ul").innerText();
    assert.match(text, lang === "zh" ? /停止重放/ : /Stop replay/);
    assert(!text.includes("codegen.upgrade"));
    assert(
      await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
    );
    const d = report.diagnostics;
    const check = async (patch, expected) => {
      await input.fill(
        JSON.stringify({
          valid: true,
          diagnostics: { ...d, issues: [], ...patch }
        })
      );
      await p
        .locator(".upgrade-report li")
        .filter({ hasText: expected })
        .waitFor();
    };
    const stale = lang === "zh" ? /已变化/ : /preview changed/;
    await check({ target: "old" }, stale);
    await check(
      { version: 2 },
      lang === "zh" ? /报告格式/ : /Check the report/
    );
    for (const indexes of ["verified", "not_applicable"]) {
      await check(
        { evidence: { ...d.evidence, columns: "not_applicable", indexes } },
        lang === "zh" ? /未报告问题/ : /No issues/
      );
    }
    await check(
      { evidence: { ...d.evidence, columns: "verified", indexes: "missing" } },
      lang === "zh" ? /补齐/ : /Supply the current/
    );
    await check(
      { evidence: {} },
      lang === "zh" ? /补齐/ : /Supply the current/
    );
    await input.fill(JSON.stringify(report));
    await p.evaluate(() => window.refresh());
    await p.locator(".upgrade-report li").filter({ hasText: stale }).waitFor();
    const templates = p.locator(".template-cards button");
    await templates.nth(1).click();
    await templates.nth(2).click();
    await p.locator(".wizard-steps .el-step").nth(3).click();
    const rows = p.locator(".child-row");
    await rows.first().locator("input").first().fill("equipment_detail");
    await p.locator(".child-list + button").click();
    await rows.nth(1).waitFor();
    await rows.last().locator(":scope > button").click();
    assert.equal(await rows.count(), 1);
    assert.equal(
      await rows.first().locator("input").first().inputValue(),
      "equipment_detail"
    );
    const back = p.locator(".wizard-head button").first();
    await back.click();
    await p
      .getByRole("button", {
        name: lang === "zh" ? "留在这里" : "Stay",
        exact: true
      })
      .click();
    assert.equal(
      await rows.first().locator("input").first().inputValue(),
      "equipment_detail"
    );
    await back.click();
    await p
      .getByRole("button", {
        name: lang === "zh" ? "放弃修改" : "Discard changes",
        exact: true
      })
      .click();
    await back.waitFor({ state: "detached" });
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
    assert.equal(await p.locator(".upgrade-report textarea").inputValue(), "");
    console.log("PASS", lang, width);
  }
});
