import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";
await runInBrowser(async (page, go) => {
  for (const english of [false, true]) {
    await page.setViewportSize({ width: english ? 390 : 1180, height: 860 });
    await go("supplier.html" + (english ? "?en" : ""));
    const submit = page
      .getByRole("button", { name: english ? "Submit" : "送审", exact: true })
      .first();
    if (english) {
      await page
        .getByRole("button", { name: "More actions", exact: true })
        .first()
        .click({ timeout: 30000 });
      await page.getByRole("menuitem", { name: "Submit", exact: true }).click();
    } else await submit.click({ timeout: 30000 });
    const dialog = page.getByRole("dialog");
    await dialog
      .getByText(english ? "Northwind Studio" : "远景设计工作室")
      .waitFor();
    const content = await dialog.innerText();
    assert.ok(!content.includes("138") && !/订单|\border(s)?\b/i.test(content));
    assert.ok(
      content.includes(english ? "Submit supplier for review" : "供应商送审")
    );
    if (english)
      assert.ok(
        !(
          await page.locator("input").first().getAttribute("placeholder")
        )?.includes("供应商")
      );
    await page.waitForFunction(
      () => document.documentElement.scrollWidth <= innerWidth
    );
    await page.waitForFunction(
      () =>
        !document
          .getAnimations()
          .some(
            a =>
              a.playState === "running" &&
              a.effect?.getTiming().iterations === 1
          )
    );
    if (process.env.JIM_SCREENSHOTS)
      await dialog.screenshot({
        path:
          "../doc/site/public/images/guides/supplier-" +
          (english ? "en" : "zh") +
          ".png"
      });
    await dialog
      .getByRole("button", {
        name: english ? "Confirm submission" : "确认送审"
      })
      .click();
    await dialog.waitFor({ state: "hidden" });
    if (english)
      await page
        .getByRole("button", { name: "More actions", exact: true })
        .first()
        .waitFor({ state: "hidden" });
    else await submit.waitFor({ state: "hidden" });
  }
  await page.setViewportSize({ width: 1180, height: 860 });
  await go("supplier.html?missing");
  await page.getByRole("button", { name: "送审", exact: true }).first().click();
  await page.getByText(/请先在流程管理中/).waitFor();
  assert.ok(await page.getByRole("button", { name: "确认送审" }).isDisabled());
  await go("supplier.html?readonly");
  await page.getByText("远景设计工作室").first().waitFor();
  assert.equal(
    await page.getByRole("button", { name: "送审", exact: true }).count(),
    0
  );
});
