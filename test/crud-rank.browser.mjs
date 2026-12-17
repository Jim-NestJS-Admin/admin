import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";

await runInBrowser(async (p, go) => {
  const writes = [];
  p.on("console", msg => {
    if (msg.text().startsWith("rank-write "))
      writes.push(JSON.parse(msg.text().slice(11)));
  });
  const input = p.locator(".crud-rank-form input");
  const hidden = () => input.waitFor({ state: "hidden" });
  const first = p.locator(".crud-rank").first();
  for (const mode of ["normal", "virtual"])
    for (const lang of ["zh", "en"]) {
      const en = lang === "en",
        width = en ? 1270 : 390;
      await p.setViewportSize({ width, height: 844 });
      await go("crud-browser.html?rank&changes&mode=" + mode + "&lang=" + lang);
      await first.waitFor({ timeout: 30000 });
      assert.equal(
        await p.locator(".crud-rank").filter({ hasText: /^1$/ }).count(),
        0
      );
      writes.length = 0;
      const save = p
        .locator(".crud-rank-form")
        .getByRole("button", { name: en ? "Save" : "保存", exact: true });
      await first.click();
      await input.waitFor();
      assert.equal(await save.isDisabled(), true);
      for (const val of ["-2", "1.5", "1000001", ""]) {
        await input.fill(val);
        assert.equal(await save.isDisabled(), true);
      }
      await input.fill("89");
      await input.press("Escape");
      await hidden();
      await first.click();
      assert.equal(await input.inputValue(), "0");
      await input.fill("89");
      if (en) await input.press("Enter");
      else await save.click();
      await p.locator(".crud-rank").filter({ hasText: "89" }).waitFor();
      assert.deepEqual(writes, [
        { current: { id: "1", version: 1 }, values: { rank: 89 } }
      ]);
      await first.click();
      await input.fill("25");
      await p.getByText("刷新行", { exact: true }).click();
      await hidden();
      await first.click();
      const box = await p.locator(".crud-table").boundingBox();
      await p.mouse.move(box.x + box.width / 2, box.y + box.height - 48);
      await p.mouse.wheel(0, 1200);
      await hidden();
      const last = p.locator(".crud-rank").filter({ hasText: "19" });
      await last.click();
      assert.equal(await input.inputValue(), "19");
      await input.fill("20");
      await p.getByText("仅可查看", { exact: true }).click();
      await hidden();
      assert.equal(await first.count(), 0);
      assert.equal(writes.length, 1);
      console.log(
        "rank",
        mode,
        lang,
        width,
        "取消、校验、提交、刷新、滚动与权限收回通过"
      );
    }
});
