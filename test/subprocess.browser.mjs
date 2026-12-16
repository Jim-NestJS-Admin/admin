import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";

await runInBrowser(async (p, go) => {
  for (const lang of ["zh", "en"]) {
    await p.setViewportSize({ width: lang === "zh" ? 390 : 1140, height: 844 });
    await go("subprocess.html?lang=" + lang);
    const actions = p.locator(".workflow-designer-page__actions");
    const open = actions.locator("button").first();
    await open.waitFor({ timeout: 35000 });
    await open.click();
    const panel = p.locator(".el-drawer:visible");
    const selectors = panel.locator(".resource-select .el-select");
    const child = selectors.last();
    await child.getByText("Compliance · v1", { exact: true }).waitFor();
    await child.click();
    const options = p.getByRole("option");
    await options.nth(5).waitFor();
    assert.equal(await options.count(), 6);
    const labels = await options.allInnerTexts();
    assert.doesNotMatch(labels.join(" "), /Private|workflow\./);
    assert.match(labels[1], lang === "en" ? /Same workflow/ : /不能引用自身/);
    assert.match(
      labels[3],
      lang === "en" ? /Already has a subprocess/ : /已含子流程/
    );
    assert.match(
      labels[4],
      lang === "en" ? /Incompatible settings/ : /不符合复用条件/
    );
    for (const i of [1, 3, 4, 5])
      assert.match(await options.nth(i).getAttribute("class"), /is-disabled/);
    await p
      .getByRole("option", { name: "Compliance · v2", exact: true })
      .click();
    await child.getByText("Compliance · v2", { exact: true }).waitFor();
    await panel.locator(".el-drawer__close-btn").click();
    await panel.waitFor({ state: "hidden" });
    await actions
      .getByRole("button", {
        name: lang === "en" ? "Save draft" : "保存草稿",
        exact: true
      })
      .click();
    await p.waitForFunction(
      () => document.querySelector("output").innerText !== "[]"
    );
    const [body] = JSON.parse(await p.locator("output").innerText());
    assert.equal(body.definitionId, "42");
    assert.equal(body.baseRevision, 2);
    assert.equal(body.data.designer.subprocessId, "12");
    assert.deepEqual(
      body.data.designer.nodes.map(x => x.id),
      ["review"]
    );
    await open.click();
    await selectors.first().click();
    await p.getByRole("option", { name: "Expense · v1", exact: true }).click();
    await child
      .getByText("Compliance · v2", { exact: true })
      .waitFor({ state: "hidden" });
    assert.doesNotMatch(await child.innerText(), /Compliance/);
    console.log(
      "PASS",
      lang,
      "回显分页外旧版本、禁用不兼容版本、修订仅提交主流程节点、换表单清除子流程"
    );
  }
});
