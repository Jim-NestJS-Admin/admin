import assert from "node:assert/strict";
import { runInBrowser } from "./local-browser.mjs";

await runInBrowser(async (p, go) => {
  const calls = async () => JSON.parse(await p.locator("output").textContent());
  const field = p.locator("#second-factor");
  const submit = p.locator(".login-submit");
  const providers = p.locator(".login-platforms button");
  const captcha = p.locator(".captcha-input input");
  const enter = async () => {
    await p.fill("#account", "test-login");
    await p.fill("#password", "fixture-only");
    await p.locator(".captcha-image img").waitFor();
    await captcha.fill("1245");
  };
  await go("login-factor.html?pauseLogin");
  await enter();
  await submit.click();
  await p.locator(".login-submit.is-loading").waitFor();
  assert.equal(await submit.getAttribute("aria-busy"), "true");
  assert.equal(await p.inputValue("#password"), "fixture-only");
  assert.equal(await captcha.inputValue(), "1245");
  assert.ok(await p.locator(".captcha-image").isDisabled());
  await p.locator("form").dispatchEvent("submit");
  assert.equal((await calls()).signIn, 1);
  await p.locator("#release").dispatchEvent("click");
  await p.locator(".login-submit:not(.is-loading)").waitFor();
  assert.equal(await p.inputValue("#password"), "fixture-only");
  assert.equal(await captcha.inputValue(), "");
  await go("login-factor.html?slow&otp");
  await submit.waitFor({ timeout: 40000 });
  await p.fill("#account", "test-login");
  await p.fill("#password", "fixture-only");
  await p.locator("#password").press("Enter");
  // 超过出题和外部登录方式的防抖周期。
  await p.waitForTimeout(550);
  assert.ok(await submit.isDisabled());
  assert.equal((await calls()).options, 0);
  assert.equal((await calls()).challenge, 0);
  assert.equal((await calls()).signIn, 0);
  assert.equal(await providers.count(), 0);
  await p.locator("#release").dispatchEvent("click");
  await field.waitFor();
  assert.equal(await field.getAttribute("placeholder"), "请输入动态安全码");
  assert.equal(await field.getAttribute("autocomplete"), "one-time-code");
  await p.locator(".captcha-image img").waitFor();
  await captcha.fill("1245");
  await submit.click();
  await p.locator(".el-message").getByText("请输入动态安全码").waitFor();
  assert.equal((await calls()).signIn, 0);
  for (const [name, text] of [
    ["#account", "another-test"],
    ["#tenant-code", "example"]
  ]) {
    await field.fill("987123");
    await p.fill(name, text);
    assert.equal(await field.inputValue(), "");
  }
  await field.fill("987123");
  await p.locator(".login-language").click();
  await p.getByText("English", { exact: true }).click();
  await p.getByPlaceholder("Enter your one-time security code").waitFor();
  assert.equal(await field.inputValue(), "");
  await enter();
  await field.fill(" 987123 ");
  await submit.click();
  await p.waitForFunction(
    () =>
      JSON.parse(document.querySelector("output").textContent).signIn === 1 &&
      !document.querySelector("#second-factor").value
  );
  assert.ok((await calls()).trimmed);
  assert.equal((await calls()).options, 0);
  assert.equal(await captcha.inputValue(), "");
  assert.ok(
    await p.evaluate(
      () =>
        ![localStorage, sessionStorage].some(storage =>
          JSON.stringify(storage).includes("987123")
        )
    )
  );
  assert.ok(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
  );
  await go("login-factor.html?optional");
  await enter();
  const toggle = p.locator(".optional-code");
  await toggle.waitFor();
  assert.equal(await field.count(), 0);
  await toggle.click();
  await field.fill("987123");
  await toggle.click();
  await toggle.click();
  assert.equal(await field.inputValue(), "");
  await toggle.click();
  await submit.click();
  await p.waitForFunction(
    () => JSON.parse(document.querySelector("output").textContent).signIn === 1
  );
  assert.ok((await calls()).omitted);
  await go("login-factor.html?fail&otp");
  await p.locator(".el-alert").waitFor();
  assert.ok(await submit.isDisabled());
  assert.equal((await calls()).options, 0);
  await p.locator(".el-alert button").click();
  await field.waitFor();
  assert.equal((await calls()).hint, 2);
  assert.equal(await p.locator(".el-alert").count(), 0);
  assert.ok(await submit.isEnabled());
  await go("login-factor.html?domain");
  await field.waitFor();
  assert.equal(await p.locator(".login-tenant").innerText(), "绑定租户");
  assert.equal(await p.locator("#tenant-code").count(), 0);
  assert.equal(await p.locator(".login-period select").inputValue(), "1");
  assert.equal(
    await p.evaluate(() => localStorage.getItem("jna-tenant-code")),
    null
  );
  await p.setViewportSize({ width: 1440, height: 900 });
  for (const query of ["social=wecom&flow=login&", ""]) {
    await go("login-factor.html?otp&" + query + "code=fixture&state=fixture");
    await field.waitFor();
    await p.locator(".el-message").waitFor();
    assert.equal(new URL(p.url()).searchParams.has("code"), false);
    assert.equal((await calls()).social, 0);
  }
  await go("login-factor.html");
  await providers.first().waitFor();
  assert.equal(await providers.count(), 3);
  assert.equal((await calls()).options, 1);
  assert.equal(await field.count(), 0);
  await enter();
  await submit.click();
  await p.waitForFunction(
    () => JSON.parse(document.querySelector("output").textContent).signIn === 1
  );
  assert.ok((await calls()).omitted);
  await p.addInitScript(() =>
    Object.defineProperty(navigator, "userAgent", { value: "wxwork" })
  );
  await go("login-factor.html");
  await providers.first().waitFor();
  await p.waitForFunction(
    () => JSON.parse(document.querySelector("output").textContent).social === 1
  );
  await p.fill("#tenant-code", "other");
  await p.waitForFunction(
    () => JSON.parse(document.querySelector("output").textContent).options === 2
  );
  assert.equal((await calls()).social, 1);
  await go("login-factor.html?otp");
  await field.waitFor();
  await p.waitForTimeout(450);
  assert.equal((await calls()).options, 0);
  assert.equal((await calls()).social, 0);
  console.log(
    "登录策略慢响应、重试、动态码、中英文、外部回调、企微内置环境通过"
  );
});
