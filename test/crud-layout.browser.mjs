import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";

await runInBrowser(async (p, go) => {
  // 覆盖普通表和虚拟表的手机、拖窄分栏两种布局。
  for (const mode of ["normal", "virtual"]) {
    for (const lang of ["zh", "en"]) {
      const [actions, detail, edit, remove, confirm, cancel] =
        lang === "en"
          ? ["More actions", "Details", "Edit", "Delete", "Confirm", "Cancel"]
          : ["更多操作", "详情", "编辑", "删除", "确定", "取消"];
      const button = (name, scope = p) =>
        scope.getByRole("button", { name, exact: true });
      const menu = p.locator(".el-dropdown-menu:visible");
      const dialog = p.locator(".el-message-box");
      const table = p.locator(".crud-table");
      const first = p.getByText("member_01", { exact: true }).first();
      const rowActions = button(actions, table);
      const pop = async () => {
        await rowActions.first().click();
        await menu.getByText(remove, { exact: true }).waitFor();
      };
      const requestDelete = async () => {
        await pop();
        await menu.getByText(remove, { exact: true }).click();
        await button(confirm, dialog).waitFor();
      };
      const closeDialog = async label => {
        await button(label, dialog).click();
        await dialog.waitFor({ state: "hidden" });
      };
      console.log("Start", mode, lang);
      await p.setViewportSize({ width: 390, height: 844 });
      await go("crud-browser.html?changes&mode=" + mode + "&lang=" + lang);
      await first.waitFor({ timeout: 30000 });
      await button(detail, table).first().waitFor();
      await rowActions.first().waitFor();
      assert.equal(
        (await p.locator(".el-table-v2").count()) > 0,
        mode === "virtual"
      );
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        390
      );
      assert.equal(await p.locator(".crud-tree:visible").count(), 0);
      const trigger = rowActions.first();
      await trigger.focus();
      await p.keyboard.press("Enter");
      await menu.waitFor();
      await p.keyboard.press("ArrowDown");
      await p.keyboard.press("Escape");
      await menu.waitFor({ state: "hidden" });
      assert(
        await trigger.evaluate(
          el =>
            el === document.activeElement || el.contains(document.activeElement)
        )
      );
      const bounds = await rowActions.first().boundingBox();
      assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 390);
      const footer = await p.locator(".el-pagination").boundingBox();
      assert.ok(
        footer.y + footer.height <= 844 && footer.x + footer.width <= 390
      );
      await pop();
      assert.deepEqual(
        (await menu.locator(".el-dropdown-menu__item").allTextContents()).map(
          t => t.trim()
        ),
        [edit, remove]
      );
      const box = await table.boundingBox();
      await p.mouse.move(box.x + 100, box.y + 140);
      await p.mouse.wheel(0, 920);
      await menu.waitFor({ state: "hidden" });
      const last = p.getByText("member_20", { exact: true }).first();
      await last.waitFor();
      // 首行已滚出视野，最后一行操作应当绑定当前记录。
      await rowActions.last().click();
      await menu.getByText(remove, { exact: true }).click();
      await closeDialog(cancel);
      assert.equal(await last.count(), 1);
      await rowActions.last().click();
      await menu.getByText(remove, { exact: true }).click();
      await closeDialog(confirm);
      await last.waitFor({ state: "detached" });
      await first.waitFor();
      // 确认框显示期间收到列表刷新，即使相同 ID 仍存在也不得提交旧请求。
      await requestDelete();
      await button("刷新行").dispatchEvent("click");
      await closeDialog(confirm);
      await first.waitFor();
      await requestDelete();
      await button("仅可查看").dispatchEvent("click");
      await closeDialog(confirm);
      await first.waitFor();
      await button(detail, table).first().waitFor();
      assert.equal(await rowActions.count(), 0);
      assert.equal(await button(remove, table).count(), 0);
      await p.setViewportSize({ width: 1040, height: 780 });
      await go("crud-browser.html?mode=" + mode + "&lang=" + lang);
      await p.locator(".crud-tree").waitFor();
      await button(edit, table).first().waitFor();
      const bar = await p
        .locator(".el-splitter-bar__dragger")
        .first()
        .boundingBox();
      await p.mouse.move(bar.x + bar.width / 2, bar.y + 60);
      await p.mouse.down();
      await p.mouse.move(bar.x + 182, bar.y + 60, { steps: 15 });
      await p.mouse.up();
      await button(edit, table).first().waitFor({ state: "hidden" });
      await rowActions.first().waitFor();
      assert.ok((await table.boundingBox()).width < 640);
      await pop();
      await button("正常").click();
      await first.waitFor({ state: "detached" });
      await menu.waitFor({ state: "hidden" });
      await p.getByText("member_02", { exact: true }).first().waitFor();
      console.log("PASS", mode, lang);
    }
  }
});
