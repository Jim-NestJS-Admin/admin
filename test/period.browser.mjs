import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";
await runInBrowser(async (p, go) => {
  for (const en of [false, true]) {
    await p.setViewportSize({ width: en ? 390 : 1080, height: 920 });
    await go("period.html?en=" + Number(en));
    const period = p.locator(".period-field");
    await period.waitFor({ timeout: 30000 });
    const fill = async (index, value) => {
      const input = period.locator(".period-dates input").nth(index);
      await input.click();
      await p.locator(".el-picker-panel:visible").first().waitFor();
      if (en)
        assert.ok(
          (await p.locator(".el-picker-panel:visible").first().boundingBox())
            .width <= 390
        );
      await input.fill(value);
      await input.press("Enter");
      await input.press("Escape");
    };
    await fill(0, "2026-12-18");
    await fill(1, "2026-12-21");
    const expected = await period.locator(".period-values strong").innerText();
    assert.match(expected, /2/);
    await period.locator(".el-input-number__decrease").click();
    const reason = en ? "Half day on Friday" : "周五上午在岗";
    await period.locator("input[maxlength='300']").fill(reason);
    if (process.env.JNA_PERIOD_IMAGES)
      await period.screenshot({
        path:
          process.env.JNA_PERIOD_IMAGES +
          "/workflow-period-" +
          (en ? "en" : "zh") +
          ".png"
      });
    await p.getByText("check", { exact: true }).click();
    await p.waitForFunction(
      text => document.querySelector("output").textContent.includes(text),
      reason
    );
    const { automatic, total, adjusted } = JSON.parse(
      await p.locator("output").first().innerText()
    ).period;
    assert.equal(total, automatic - 0.5);
    assert.equal(total, adjusted);
    await period.locator("button").first().click();
    assert.equal(await period.locator("input[maxlength='300']").count(), 0);
    await p.getByRole("tab").last().click();
    const item = p
      .locator(".el-form-item")
      .filter({ hasText: en ? "Node hooks" : "节点钩子" })
      .first();
    await item.locator(".el-select").click();
    await p
      .getByRole("option", { name: /Require a comment|同意时必须/ })
      .click();
    await p.keyboard.press("Escape");
    assert.equal(
      await p.locator("output").last().innerText(),
      "require-comment.v1"
    );
    await p.waitForFunction(
      () => document.documentElement.scrollWidth <= innerWidth
    );
    if (process.env.JNA_PERIOD_IMAGES)
      await item.screenshot({
        path:
          process.env.JNA_PERIOD_IMAGES +
          "/workflow-hooks-" +
          (en ? "en" : "zh") +
          ".png"
      });
    await go("period.html?hours&en=" + Number(en));
    await fill(0, "2026-12-18 23:15");
    await fill(1, "2026-12-19 01:45");
    assert.match(
      await period.locator(".period-values strong").innerText(),
      /2\.5/
    );
  }
});
