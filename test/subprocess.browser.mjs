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
    await options.nth(6).waitFor();
    assert.equal(await options.count(), 7);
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
      .getByRole("option", { name: /Checklist.*(独立填表|Separate form)/ })
      .click();
    await child.getByText(/Checklist/).waitFor();
    await child.click();
    await p
      .getByRole("option", { name: "Compliance · v2", exact: true })
      .click();
    await child.getByText("Compliance · v2", { exact: true }).waitFor();
    const dateSelector = name => ({
      input: panel
        .locator(".el-select")
        .filter({ has: p.getByRole("combobox", { name }) }),
      list: p.getByRole("listbox", { name })
    });
    const start = dateSelector(/开始日期|Start date/);
    const end = dateSelector(/请假结束日期|Leave end date/);
    const pick = async ({ input, list }, name, choices) => {
      await input.click();
      const option = list.getByRole("option", { name, exact: true });
      await option.waitFor();
      assert.deepEqual(await list.getByRole("option").allInnerTexts(), choices);
      await option.click();
      await list.waitFor({ state: "hidden" });
    };
    await start.input.waitFor();
    assert.equal(await end.input.count(), 0);
    const both = ["Leave start", "Leave end"];
    await pick(start, "Leave start", both);
    await pick(end, "Leave end", ["Leave end"]);
    await pick(start, "Leave end", both);
    await end.input
      .getByText(lang === "en" ? "Single day if empty" : "留空按单日登记", {
        exact: true
      })
      .waitFor();
    await pick(end, "Leave start", ["Leave start"]);
    await pick(start, "Leave start", both);
    await pick(end, "Leave end", ["Leave end"]);
    assert.doesNotMatch(await panel.innerText(), /workflow\.\w+/);
    assert.ok(await panel.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
    await panel.locator(".el-drawer__close-btn").click();
    await panel.waitFor({ state: "hidden" });
    await p.getByText("Review", { exact: true }).click();
    for (const [field, option] of [
      [/办理人来源|Participant source/, /发起人自选|Selected by applicant/],
      [/可选范围|Candidate pool/, /主单选部门|Form department/],
      [/主单选人字段|Main form field/, /Owner/],
      [/可选部门|Allowed departments/, /Operations/]
    ]) {
      await panel
        .locator(".el-form-item:visible")
        .filter({ has: p.locator(".el-form-item__label", { hasText: field }) })
        .locator(".el-select")
        .click();
      await p.getByRole("option", { name: option }).click();
    }
    await p.keyboard.press("Escape");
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
    assert.deepEqual(body.data.designer.nodes[0].actor, {
      type: "self_select",
      field: "owner",
      candidateType: "orgs",
      ids: ["32"]
    });
    assert.equal(body.data.designer.nodes[0].allowTransfer, false);
    assert.equal(body.definitionId, "42");
    assert.equal(body.baseRevision, 2);
    assert.equal(body.data.designer.subprocessId, "12");
    assert.equal(body.data.designer.attendanceDateField, "fromDay");
    assert.equal(body.data.designer.attendanceEndDateField, "toDay");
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
    await start.input.waitFor({ state: "hidden" });
    assert.equal(await end.input.count(), 0);
    console.log(
      "PASS",
      lang,
      "回显分页外旧版本、禁用不兼容版本、修订仅提交主流程节点、请假区间字段筛选和保存、换表单清除子流程与日期"
    );
  }
});
