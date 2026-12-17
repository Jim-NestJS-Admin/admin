import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";

await runInBrowser(async (p, go) => {
  const page = p.locator(".application-editor");
  const start = page.locator(".application-actions .el-button--primary");
  const save = page.locator(
    ".application-actions .el-button:not(.el-button--primary)"
  );
  const select = page.locator(".application-fields .el-select");
  const note = page.locator(".preview-paper input").first();
  const info = page.locator(".selection-status");
  const mode = id => p.locator("#" + id).dispatchEvent("click");
  const writes = async () => JSON.parse(await p.locator("output").innerText());
  const pick = async id => {
    await select.click();
    await p
      .getByRole("option", { name: "Reviewer " + id, exact: true })
      .click();
    await p.keyboard.press("Escape");
  };
  const ready = async () => start.click({ trial: true });
  for (const lang of ["zh", "en"]) {
    await p.setViewportSize({ width: lang === "en" ? 1080 : 390, height: 844 });
    await go("application-draft.html?routing&lang=" + lang);
    await note.waitFor({ timeout: 35000 });
    await select.nth(1).waitFor();
    assert.equal(await select.count(), 2);
    assert.ok(await start.isDisabled());
    for (const [i, name] of (lang === "en"
      ? ["Alex Chen", "Operations"]
      : ["陈小满", "运营部"]
    ).entries()) {
      await select.nth(i).click();
      await p.getByRole("option", { name, exact: true }).click();
      await select.nth(i).getByText(name, { exact: true }).waitFor();
    }
    await ready();
    await save.click();
    await p.locator("output").filter({ hasText: "department" }).waitFor();
    assert.deepEqual((await writes())[0].body.values, {
      reason: "Draft note",
      owner: "21",
      department: "32"
    });
    assert.deepEqual((await writes())[0].body.selections, {});
    console.log("routing", lang, "主单成员和部门单选、保存、无重复选人");
    const visit = async () => {
      await go("application-draft.html?lang=" + lang);
      await note.waitFor({ timeout: 35000 });
      assert.equal(await note.inputValue(), "Draft note");
      assert.equal(await select.getByText("Reviewer 4").count(), 0);
      assert.equal(await select.getByText("Reviewer 1").count(), 1);
      assert.match(
        await info.innerText(),
        lang === "en" ? /Select 1 more/ : /还需选择 1 人/
      );
      assert.ok(await start.isDisabled());
      assert.doesNotMatch(await page.innerText(), /workflow\.|crud\./);
    };
    await p.setViewportSize({ width: 390, height: 844 });
    const legacy = async status =>
      go("application-draft.html?lang=" + lang + "&legacy=" + status);
    await legacy(403);
    await page.locator(".el-alert--error").waitFor();
    assert.equal(await select.count(), 0);
    assert.deepEqual(await writes(), []);
    await legacy(400);
    await note.waitFor();
    assert.equal(await note.inputValue(), "Draft note");
    const warning = page.locator(".el-alert--warning");
    assert.match(
      await warning.innerText(),
      lang === "en" ? /could not be restored/ : /无法恢复原审批人名单/
    );
    assert.equal(await select.getByText("Reviewer 1").count(), 0);
    assert.ok(await start.isDisabled());
    assert.deepEqual(await writes(), []);
    await pick(1);
    await pick(3);
    await ready();
    await save.click();
    await warning.waitFor({ state: "hidden" });
    assert.deepEqual((await writes())[0].body.selections, {
      panel: ["1", "3"]
    });
    await visit();
    await note.fill("New note");
    await mode("few");
    await pick(2);
    const refresh = info.locator("button");
    await refresh.waitFor();
    assert.match(
      await info.innerText(),
      lang === "en"
        ? /Only 1 eligible, 2 required/
        : /当前有 1 人可选，至少需要 2 人/
    );
    assert.ok(await start.isDisabled());
    assert.equal(await select.getByText("Reviewer 2").count(), 0);
    assert.ok(await info.evaluate(el => el.scrollWidth <= el.clientWidth));
    await save.click();
    await p.waitForFunction(
      () => document.querySelector("output").innerText !== "[]"
    );
    const [draft] = await writes();
    assert.deepEqual(draft, {
      action: "draft",
      body: {
        draftId: "52",
        version: 3,
        definitionId: "29",
        values: { reason: "New note" },
        selections: { panel: ["1"] }
      }
    });
    await mode("normal");
    await refresh.click();
    await refresh.waitFor({ state: "hidden" });
    await mode("error");
    await pick(3);
    const retry = page.locator(".application-diagram .el-alert button");
    await retry.waitFor();
    assert.ok(await start.isDisabled());
    await mode("empty");
    await retry.click();
    await page
      .getByText(
        lang === "en"
          ? "Unavailable or inaccessible option"
          : "选项已失效或无权查看",
        { exact: true }
      )
      .waitFor();
    assert.ok(await start.isDisabled());
    await mode("normal");
    await retry.click();
    await ready();
    assert.equal(await note.inputValue(), "New note");
    await mode("hold");
    await pick(2);
    assert.ok(await start.isDisabled());
    await mode("normal");
    await pick(3);
    await ready();
    await mode("release");
    await ready();
    await start.click();
    await p.getByText("Done", { exact: true }).waitFor();
    const posted = await writes();
    assert.equal(posted.length, 2);
    assert.deepEqual(posted[1], {
      action: "start",
      body: {
        draftId: "52",
        version: 4,
        definitionId: "29",
        values: { reason: "New note" },
        selections: { panel: ["1", "2"] }
      }
    });
    await p.setViewportSize({ width: 1080, height: 780 });
    for (const change of ["reset", "revoke"]) {
      await visit();
      await mode("hold");
      await pick(2);
      await mode(change);
      await mode("release");
      await select.waitFor({ state: "hidden" });
      await page.locator(".el-alert").waitFor();
      assert.equal(await start.count(), 0);
      assert.equal(await save.count(), 0);
      assert.deepEqual(await writes(), []);
    }
    console.log(
      "PASS",
      lang,
      "旧草稿恢复与权限拒绝、候选范围变化、草稿版本、预览失败重试、过期响应、组织与权限变化"
    );
  }
});
