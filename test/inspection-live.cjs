// Playwright 由验收环境提供。只在回环地址对接真实临时 Nest 应用。
const { chromium } = require("playwright");
const { fork } = require("node:child_process");
const { once } = require("node:events");
const assert = require("node:assert/strict");
const path = require("node:path");
module.exports = async function inspect({
  port,
  tenant,
  password,
  answer,
  create,
  info,
  task,
  checkScope,
  revoke
}) {
  const cwd = path.resolve(__dirname, "..");
  const server = fork(
    path.join(__dirname, "inspection-vite.mjs"),
    [String(port)],
    { cwd, execArgv: [], env: { ...process.env, NODE_ENV: "development" } }
  );
  let browser;
  try {
    await Promise.race([
      once(server, "message"),
      once(server, "exit").then(() => {
        throw Error("Vite 启动失败");
      })
    ]);
    browser = await chromium.launch({
      headless: true,
      channel: process.env.JNA_BROWSER_CHANNEL || undefined
    });
    for (const en of [false, true]) {
      const lang = en ? "en" : "zh-CN",
        viewport = en
          ? { width: 390, height: 844 }
          : { width: 1440, height: 900 };
      const id = await create(lang);
      const errors = [];
      const full = process.env.JIM_INSPECTION_UI === "1";
      async function navigate(p, label) {
        const item = p
          .locator(".el-menu-item:visible")
          .filter({ hasText: label })
          .first();
        if (en) await p.locator(".hamburger-container:visible").first().click();
        await item.click();
      }
      async function login(account) {
        const context = await browser.newContext({
          viewport,
          serviceWorkers: "block"
        });
        const origin = "http://127.0.0.1:18859";
        await context.route("**/*", r =>
          new URL(r.request().url()).origin === origin
            ? r.continue()
            : r.abort()
        );
        const p = await context.newPage();
        p.on("pageerror", e => {
          errors.push(e.name);
          console.error("浏览器错误", e.name);
        });
        p.setDefaultTimeout(9000);
        if (full) {
          await p.goto(origin + "/", {
            waitUntil: "domcontentloaded",
            timeout: 60000
          });
          await p.locator("#account").waitFor({ timeout: 45000 });
          if (en) {
            await p.locator(".login-language").click();
            await p.getByText("English", { exact: true }).first().click();
          }
          await p.locator("#tenant-code").fill(tenant);
          const captcha = p.waitForResponse(
            r => r.url().includes("/admin/auth/captcha") && r.status() === 200
          );
          await p.locator("#account").fill(account);
          await p.locator("#password").fill(password);
          const challenge = (await (await captcha).json()).data;
          await p
            .locator(".captcha-input input")
            .fill(await answer(challenge.captchaId));
          await p.locator('button[type="submit"]').click();
          await p.locator("#account").waitFor({ state: "hidden" });
          await navigate(p, /设备巡检单|Inspection/);
          return p;
        }
        await p.goto(origin + "/test/inspection-live.html", {
          waitUntil: "domcontentloaded",
          timeout: 60000
        });
        await p.waitForFunction(() => window.inspection, null, {
          timeout: 45000
        });
        const captchaId = await p.evaluate(
          args => window.inspection.challenge(...args),
          [tenant, account, lang]
        );
        const captchaCode = await answer(captchaId);
        await p.evaluate(input => window.inspection.login(input), {
          account,
          password,
          captchaId,
          captchaCode
        });
        return p;
      }
      const a = await login("admin"),
        b = await login("peer");
      const reply = (p, end) =>
        p.waitForResponse(
          r =>
            new URL(r.url()).pathname === "/admin/" + end &&
            r.request().method() === "POST"
        );
      const reload = p =>
        full
          ? p.reload({ waitUntil: "domcontentloaded" })
          : p.evaluate(() => window.inspection.reload());
      const row = p =>
        p
          .locator(".el-table__body tr:visible")
          .filter({ hasText: "T224-" + lang })
          .first();
      const submit = async (p, again = false) => {
        await row(p).waitFor();
        const label = again
          ? en
            ? "Resubmit"
            : "重提"
          : en
            ? "Submit"
            : "送审";
        const button = row(p).getByText(label, { exact: true }).first();
        if (await button.isVisible()) await button.click();
        else {
          await row(p).locator(".el-dropdown").first().click();
          await p
            .locator(".el-dropdown-menu:visible")
            .getByText(label, { exact: true })
            .first()
            .click();
        }
        const d = p.locator(".el-dialog:visible");
        await d
          .getByText(again ? "复检" : "初检", { exact: true })
          .first()
          .waitFor();
        const [r] = await Promise.all([
          reply(p, "equipment/inspection/submit"),
          d.locator(".el-dialog__footer .el-button--primary").click()
        ]);
        if (p === b) {
          assert.equal(r.status(), 400);
          assert.match((await r.json()).message, /申请人不能审批/);
          await d.locator(".el-dialog__headerbtn").click();
          return;
        }
        assert.equal(r.status(), 200);
        return (await r.json()).data.instanceId;
      };
      const open = async (p, instanceId, taskId) =>
        p.evaluate(
          ([i, t]) => {
            window.inspection.open(i, t);
          },
          [instanceId, taskId]
        );
      const decide = async (instance, approve) => {
        const t = await task(instance);
        if (full) {
          if (approve) await reload(b);
          else await navigate(b, /审批工作台|Approval|Workflow/);
          const handle = b
            .locator(".workflow-workbench")
            .getByText(en ? "Handle" : "办理", { exact: true })
            .first();
          await handle.click();
        } else await open(b, instance, t.id);
        await b
          .locator(".workflow-document-drawer")
          .getByText(approve ? "复检" : "初检", { exact: true })
          .first()
          .waitFor();
        await b
          .locator(".action-form textarea")
          .fill(approve ? "核对通过" : "请补充");
        const name = approve
          ? en
            ? "Approve"
            : "同意"
          : en
            ? "Return to applicant"
            : "驳回给申请人";
        await b
          .locator(".document-actions")
          .getByRole("button", { name, exact: true })
          .click();
        const [r] = await Promise.all([
          reply(b, "workflow/task/" + (approve ? "approve" : "reject")),
          b
            .locator(".el-dialog:visible")
            .getByRole("button", { name: en ? "Confirm" : "确定", exact: true })
            .click()
        ]);
        assert.equal(r.status(), 200);
      };
      try {
        const version = (await info(id)).version;
        await submit(b);
        assert.equal((await info(id)).version, version);
        const first = await submit(a);
        await decide(first, false);
        assert.equal((await info(id)).approvalStatus, "returned");
        await reload(a);
        await row(a).waitFor();
        const editText = en ? "Edit" : "编辑";
        const editButton = row(a).getByText(editText, { exact: true }).first();
        if (await editButton.isVisible()) await editButton.click();
        else {
          await row(a).locator(".el-dropdown").first().click();
          await a
            .locator(".el-dropdown-menu:visible")
            .getByText(editText, { exact: true })
            .first()
            .click();
        }
        const inspector = a
          .locator(".el-form-item")
          .filter({ hasText: /巡检人|Inspector/ })
          .locator("input:visible")
          .first();
        await inspector.fill("复检");
        const [edit] = await Promise.all([
          reply(a, "equipment/inspection/update"),
          a
            .locator(".el-dialog:visible,.el-drawer:visible")
            .getByRole("button", { name: /保存|Save|确定|Confirm/ })
            .last()
            .click()
        ]);
        assert.equal(edit.status(), 200);
        const second = await submit(a, true);
        assert.notEqual(first, second);
        await decide(second, true);
        assert.equal((await info(id)).approvalStatus, "approved");
        if (full) {
          const prefix = a.url().split("/equipment/inspection")[0];
          await a.goto(prefix + "/workflow/instance?instanceId=" + first);
        } else await open(a, first);
        await a
          .locator(".workflow-document-drawer")
          .getByText("初检", { exact: true })
          .first()
          .waitFor();
        if (full) await navigate(b, /设备巡检单|Inspection/);
        if (en)
          await checkScope(id, first, async org => {
            await reload(b);
            await row(b).waitFor();
            assert.doesNotMatch(await row(b).innerText(), /复检/);
            if (full) {
              await b.locator(".el-dropdown-link:visible").last().click();
              await b
                .locator(".nav-account-menu")
                .getByText(/切换组织|Switch organization/)
                .click();
              await b
                .locator(".org-list")
                .getByRole("button", { name: /分厂/ })
                .click();
              await b.waitForURL(/\/welcome/);
            } else await b.evaluate(id => window.inspection.switchOrg(id), org);
            await row(b).waitFor({ state: "hidden" });
            const [res] = await Promise.all([
              reply(b, "equipment/inspection/page"),
              full ? navigate(b, /设备巡检单|Inspection/) : reload(b)
            ]);
            assert.deepEqual((await res.json()).data.list, []);
            assert.equal(await row(b).count(), 0);
            console.log("PASS T225 切换组织和隐藏原字段");
          });
        await revoke();
        const [denied] = await Promise.all([
          b.waitForResponse(
            r =>
              r
                .url()
                .includes(full ? "/admin/" : "/admin/equipment/inspection/") &&
              r.status() === 401
          ),
          reload(b)
        ]);
        assert.equal(denied.status(), 401);
        if (full) {
          await b.locator("#account").waitFor();
          await b.goBack({ waitUntil: "domcontentloaded" });
          await b.locator("#account").waitFor();
          assert.equal(await row(b).count(), 0);
        } else
          await b.waitForFunction(() => !window.inspection.authenticated());
        assert.deepEqual(errors, []);
        console.log(full ? "PASS T231" : "PASS T224", lang, viewport.width);
      } catch (error) {
        console.log(
          "失败时可见操作",
          await a.locator(".row-actions:visible").allInnerTexts(),
          await b.locator(".row-actions:visible").allInnerTexts()
        );
        throw error;
      } finally {
        await a.context().close();
        await b.context().close();
      }
    }
  } finally {
    try {
      await browser?.close();
    } finally {
      if (server.connected) server.disconnect();
      if (server.exitCode === null && server.signalCode === null)
        await once(server, "exit");
    }
  }
};
