import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";

await runInBrowser(async (p, go) => {
  for (const lang of ["zh", "en"]) {
    const en = lang === "en";
    for (const width of [1280, 390]) {
      const platform = width === 390;
      await p.setViewportSize({ width, height: 880 });
      await go(
        "page-matrix.html?socialTest" +
          (en ? "&en" : "") +
          (platform ? "&platform&read" : "")
      );
      await p
        .getByRole("combobox", { name: "页面" })
        .selectOption("oauth/social", { timeout: 45000 });
      const page = p.locator(".social-page");
      const text = label => page.getByText(label, { exact: true }).first();
      await text("demo-app").waitFor();
      assert.equal(await page.locator(".provider").count(), platform ? 1 : 3);
      assert.equal(
        await page
          .getByText(en ? "Not configured" : "未配置", { exact: true })
          .count(),
        platform ? 0 : 2
      );
      const edit = text(en ? "Edit" : "编辑");
      assert.equal(await edit.isVisible(), !platform);
      assert.ok(
        await page.evaluate(el => el.scrollWidth <= el.clientWidth + 1)
      );
      if (process.env.JIM_SOCIAL_SHOTS)
        await page.screenshot({
          path:
            process.env.JIM_SOCIAL_SHOTS +
            "/login-" +
            lang +
            "-" +
            width +
            ".png",
          animations: "disabled"
        });
      if (platform) continue;
      await edit.click();
      const dialog = p.getByRole("dialog");
      const secret = dialog.locator('input[type="password"]');
      assert.equal(await secret.inputValue(), "");
      await dialog
        .getByRole("button", { name: en ? "Verify and save" : "验证并保存" })
        .click();
      await dialog.waitFor({ state: "hidden" });
      await text(en ? "Enabled" : "已启用").waitFor();
      for (const enable of [false, true]) {
        await text(
          enable ? (en ? "Enable" : "启用") : en ? "Disable" : "停用"
        ).click();
        await p.locator(".el-popconfirm .el-button--primary").click();
        await text(
          enable ? (en ? "Enabled" : "已启用") : en ? "Disabled" : "已停用"
        ).waitFor();
      }
      assert.equal(
        await p.evaluate(
          () =>
            window.fixtureCalls.filter(name => name === "socialConfigList")
              .length
        ),
        4
      );
      assert.equal(
        await p.evaluate(
          () =>
            window.fixtureCalls.filter(name => name === "socialConfigSave")
              .length
        ),
        3
      );
      await text(en ? "Configure" : "配置").click();
      assert.ok(
        await dialog
          .getByRole("button", { name: en ? "Verify and save" : "验证并保存" })
          .isDisabled()
      );
      await dialog
        .getByRole("button", { name: en ? "Cancel" : "取消" })
        .click();
    }
  }
  console.log(
    "第三方登录中英文、桌面及窄屏、权限、保留密钥、编辑、启停、刷新验证通过"
  );
});
