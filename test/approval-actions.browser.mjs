import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";
await runInBrowser(async (p, go) => {
  const actions = p.locator(".document-actions");
  const topic = p.locator(".document-header h3");
  const comment = p.locator(".action-form textarea");
  const dialog = p.locator(".el-dialog:visible");
  const output = async () => JSON.parse(await p.locator("output").innerText());
  const event = id => p.locator("#" + id).dispatchEvent("click");
  const button = (area, name) =>
    area.getByRole("button", { name, exact: true });
  const next = async id => {
    await event("task" + id);
    await topic.filter({ hasText: "Approval " + (300 + id) }).waitFor();
    await actions.waitFor();
  };
  const closed = () => topic.waitFor({ state: "hidden" });
  for (const lang of ["zh", "en"]) {
    const [
      approve,
      reject,
      invite,
      ask,
      reply,
      confirm,
      cancel,
      reason,
      advice
    ] =
      lang === "en"
        ? [
            "Approve",
            "Return to applicant",
            "Request sign-off",
            "Consult",
            "Send reply",
            "Confirm",
            "Cancel",
            "Enter a reason for returning this request",
            "Enter a reply"
          ]
        : [
            "同意",
            "驳回给申请人",
            "前置加签",
            "征询意见",
            "回复意见",
            "确定",
            "取消",
            "请填写驳回原因",
            "请填写回复意见"
          ];
    const click = name => button(actions, name).click();
    const accept = async id => {
      await dialog.getByText("Approval " + id + " · #" + id).waitFor();
      await button(dialog, confirm).click();
      await closed();
    };
    await p.setViewportSize({ width: 390, height: 844 });
    await go("approval-actions.html?lang=" + lang);
    await actions.waitFor({ timeout: 35000 });
    const deadline = p.locator(".document-form-pane .el-tag--warning");
    await deadline.getByText(lang === "en" ? /Due soon/ : /即将到期/).waitFor();
    await deadline.click({ trial: true });
    const bounds = await deadline.boundingBox();
    assert.ok(bounds && bounds.x >= 0 && bounds.x + bounds.width <= 390);
    await button(actions, approve).click({ trial: true });
    assert.equal(await actions.getByRole("button").count(), 5);
    for (const ctrl of await actions.getByRole("button").all()) {
      const box = await ctrl.boundingBox();
      assert.ok(
        box.x >= 0 && box.x + box.width <= 390 && box.y + box.height <= 844
      );
    }
    await event("task7");
    await topic.filter({ hasText: "Approval 307" }).waitFor();
    const pane = p.locator(".document-form-pane");
    const refresh = button(
      pane,
      lang === "en" ? "Refresh leave status" : "刷新登记状态"
    );
    await pane
      .getByText(lang === "en" ? "Leave pending entry" : "考勤待登记")
      .waitFor();
    assert.equal(await actions.count(), 0);
    await refresh.click();
    await p.locator(".document-feedback").waitFor();
    await refresh.click();
    await pane
      .getByText(lang === "en" ? "Leave recorded" : "考勤已登记")
      .waitFor();
    assert.equal(await refresh.count(), 0);
    assert.equal(await p.locator(".document-feedback").count(), 0);
    assert.deepEqual(await output(), []);
    await next(1);
    await click(approve);
    await dialog.waitFor();
    await event("revoke");
    await button(actions, approve).waitFor({ state: "hidden" });
    await event("grant");
    await dialog.waitFor({ state: "hidden" });
    assert.deepEqual(await output(), []);
    // 同一工作台切换路由时，不能继续用上一单的任务 ID 和操作权限。
    await comment.fill("Draft A");
    await event("task2");
    await button(dialog, confirm).click();
    await topic.filter({ hasText: "Approval 302" }).waitFor();
    await actions.waitFor();
    assert.equal(await comment.inputValue(), "");
    assert.equal(await actions.getByRole("button").count(), 2);
    await comment.fill("   ");
    await click(reject);
    await p.getByText(reason, { exact: true }).waitFor();
    assert.ok(await comment.evaluate(el => el === document.activeElement));
    assert.deepEqual(await output(), []);
    await comment.fill("Needs details");
    await event("task3");
    await button(dialog, cancel).click();
    await dialog.waitFor({ state: "hidden" });
    assert.equal(await comment.inputValue(), "Needs details");
    await click(reject);
    await button(dialog, cancel).click();
    await dialog.waitFor({ state: "hidden" });
    assert.deepEqual(await output(), []);
    await click(reject);
    await dialog.waitFor();
    await event("task3");
    await accept(302);
    assert.deepEqual(
      (await output()).map(x => [x.action, x.body.id, x.body.comment]),
      [["reject", "22", "Needs details"]]
    );
    await next(3);
    assert.equal(await actions.getByRole("button").count(), 1);
    await click(reply);
    await p.getByText(advice, { exact: true }).waitFor();
    await comment.fill("Reviewed");
    await click(reply);
    await accept(303);
    assert.equal((await output())[1].body.comment, "Reviewed");
    await next(4);
    assert.equal(await actions.getByRole("button").count(), 2);
    await click(approve);
    await dialog.waitFor();
    await event("reset");
    await closed();
    await dialog.waitFor({ state: "hidden" });
    assert.equal((await output()).length, 2);
    for (const [action, mode] of [
      [invite, "sign"],
      [ask, "consult"]
    ]) {
      await next(1);
      await click(action);
      const list = p.locator(".member-list-choice:visible");
      await list.last().waitFor();
      for (const index of [0, 1]) {
        assert.ok(await list.nth(index).locator("input").isDisabled());
        assert.ok(await list.nth(index).locator("small").isVisible());
      }
      await list.nth(2).click();
      await button(
        p.locator(".member-confirm-actions:visible"),
        action
      ).click();
      await closed();
      const { body } = (await output()).at(-1);
      assert.deepEqual(
        [body.id, body.targetUserId, body.collaboration],
        ["21", "24", mode]
      );
    }
    await next(2);
    await comment.fill("Draft B");
    await event("task3");
    await dialog.waitFor();
    await event("reset");
    await closed();
    await dialog.waitFor({ state: "hidden" });
    await p.setViewportSize({ width: 1150, height: 780 });
    await next(4);
    await click(approve);
    await accept(304);
    assert.deepEqual(
      (await output()).map(x => [x.action, x.body.id]),
      [
        ["reject", "22"],
        ["approve", "23"],
        ["transfer", "21"],
        ["transfer", "21"],
        ["approve", "24"]
      ]
    );
    console.log("PASS", lang, "切单、切组织、权限、驳回、征询、加签");
    await p.setViewportSize({ width: 390, height: 844 });
    const memo = p.locator(".document-fields input");
    const retry = button(actions, lang === "en" ? "Resubmit" : "重新提交");
    const withdraw = button(actions, lang === "en" ? "Withdraw" : "撤回申请");
    const hint = dialog.locator(".el-alert");
    const back = lang === "en" ? /go back to the reviewer/ : /回到驳回人/;
    const restart =
      lang === "en" ? /start over|restart at the first step/ : /从第一步审批/;
    await next(5);
    await memo.fill("Flight");
    await retry.click();
    await hint.filter({ hasText: restart }).waitFor();
    await button(dialog, cancel).click();
    await dialog.waitFor({ state: "hidden" });
    assert.equal(await memo.inputValue(), "Flight");
    await memo.fill("Travel");
    await comment.fill("Only a note");
    await retry.click();
    await hint.filter({ hasText: back }).waitFor();
    await event("readOnly");
    await dialog.waitFor({ state: "hidden" });
    assert.ok(await memo.isDisabled());
    assert.equal(await retry.count(), 0);
    await event("restore");
    await retry.click();
    await accept(305);
    assert.deepEqual((await output()).at(-1), {
      action: "resubmit",
      body: { id: "305", version: 7, comment: "Only a note", values: {} }
    });
    await next(5);
    await memo.fill("Conference");
    await retry.click();
    await hint.filter({ hasText: restart }).waitFor();
    await accept(305);
    assert.deepEqual((await output()).at(-1).body.values, {
      memo: "Conference"
    });
    await next(6);
    await retry.click();
    await hint.filter({ hasText: restart }).waitFor();
    await event("reset");
    await closed();
    await dialog.waitFor({ state: "hidden" });
    assert.equal((await output()).length, 7);
    await next(5);
    await memo.fill("offline");
    await p.locator(".document-form-pane .el-alert--error").waitFor();
    assert.ok(await retry.isDisabled());
    await withdraw.click();
    await hint
      .filter({ hasText: lang === "en" ? /discarded/ : /不会保存/ })
      .waitFor();
    await button(dialog, cancel).click();
    await dialog.waitFor({ state: "hidden" });
    assert.equal(await memo.inputValue(), "offline");
    await withdraw.click();
    await accept(305);
    const posted = await output();
    assert.equal(posted.length, 8);
    assert.deepEqual(posted.at(-1), {
      action: "withdraw",
      body: { id: "305", version: 7, comment: "" }
    });
    console.log(
      "PASS",
      lang,
      "重提路线、恢复原值、撤销权限、切换组织、预览失败后撤回不带改动"
    );
  }
  for (const lang of ["zh", "en"]) {
    const en = lang === "en";
    const recall = en ? "Recall approval" : "收回已办",
      rework = en ? "Restart parallel review" : "跨并行退回";
    const confirm = en ? "Confirm" : "确定";
    await p.setViewportSize({ width: 390, height: 844 });
    await go("approval-actions.html?lang=" + lang);
    await actions.waitFor();
    await next(8);
    await p.getByText(en ? /You can recall/ : /下游尚未办理/).waitFor();
    await button(actions, recall).click();
    await p
      .getByText(
        en ? "Enter a reason for this action" : "请填写收回或退回原因",
        { exact: true }
      )
      .waitFor();
    assert.equal((await output()).length, 0);
    await comment.fill("Recheck");
    await button(actions, recall).click();
    await dialog
      .getByText(en ? /next task will be canceled/ : /下一步待办将取消/)
      .waitFor();
    await event("revokeRecall");
    await dialog.waitFor({ state: "hidden" });
    assert.equal((await output()).length, 0);
    await go("approval-actions.html?lang=" + lang + "&restart=1");
    await actions.waitFor();
    await next(8);
    await comment.fill("Recheck");
    await button(actions, recall).click();
    await button(dialog, confirm).click();
    await closed();
    const expected = {
      id: "28",
      version: 1,
      instanceVersion: 1,
      comment: "Recheck",
      attachmentIds: []
    };
    assert.deepEqual(await output(), [{ action: "recall", body: expected }]);
    await next(9);
    await button(actions, rework).click();
    assert.equal(await dialog.count(), 0);
    await comment.fill("Return");
    await button(actions, rework).click();
    await dialog.getByText(/Financial review/).waitFor();
    await button(dialog, en ? "Cancel" : "取消").click();
    await dialog.waitFor({ state: "hidden" });
    assert.equal((await output()).length, 1);
    assert.equal(await comment.inputValue(), "Return");
    for (const ctrl of await actions.getByRole("button").all()) {
      const box = await ctrl.boundingBox();
      assert.ok(
        box &&
          box.x >= 0 &&
          box.x + box.width <= 390 &&
          box.y + box.height <= 844
      );
    }
    await button(actions, rework).click();
    await button(dialog, confirm).click();
    await closed();
    assert.deepEqual((await output()).at(-1), {
      action: "rework",
      body: { ...expected, id: "29", comment: "Return" }
    });
    await event("task10");
    await topic.filter({ hasText: "Approval 310" }).waitFor();
    await actions.waitFor({ state: "hidden" });
    assert.equal(await button(actions, recall).count(), 0);
    console.log(
      "PASS",
      lang,
      "收回权限与时限、退回目的地、必填、取消和确认、窄屏按钮"
    );
  }
  // 消息中心以嵌入方式打开同一审批单，验证取消、确认和切换下一张。
  for (const width of [390, 1270]) {
    await p.setViewportSize({ width, height: 844 });
    await go("inbox-browser.html?workflow");
    const item = p.locator('button.item[data-id="21"]');
    await item.waitFor({ timeout: 30000 });
    await item.getByText(/即将到期/).waitFor();
    await p
      .locator('button.item[data-id="22"]')
      .getByText(/已超时/)
      .waitFor();
    await item.click();
    const actions = p.locator(".document-actions");
    await actions.waitFor({ timeout: 18000 });
    const accept = actions.locator(".el-button--success");
    const dialog = p.locator(".el-dialog:visible");
    await accept.click();
    await dialog.getByText(/#301/).waitFor();
    await p.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await accept.click();
    await dialog.getByText(/#301/).waitFor();
    await dialog.locator(".el-button--primary").click();
    await actions.waitFor({ state: "hidden" });
    await item.waitFor({ state: "hidden" });
    await p.locator('button.item[data-id="22"]').click();
    await p.locator("h3").filter({ hasText: "差旅" }).waitFor();
    console.log(
      "PASS",
      width,
      "收件箱取消后重新确认，当前任务移除，切换下一单"
    );
  }
});
