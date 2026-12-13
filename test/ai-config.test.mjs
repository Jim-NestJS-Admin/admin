import test from "node:test";
import assert from "node:assert/strict";
import { buildConfigBody } from "../src/views/ai/config-body.ts";

const settings = {
  model: "demo",
  enabled: false,
  maxOutputTokens: 2048,
  version: 4
};

test("普通设置保存和取消密钥编辑都不提交自动填充的内容", () => {
  assert.deepEqual(
    buildConfigBody({ ...settings, apiKey: "autofill" }, false),
    settings
  );
  assert.deepEqual(
    buildConfigBody({ ...settings, apiKey: "" }, true),
    settings
  );
});
test("仅显式编辑时提交租户密钥，改用平台密钥时排除残留值", () => {
  const edited = { ...settings, apiKey: "test-value" };
  assert.deepEqual(buildConfigBody(edited, true), edited);
  assert.deepEqual(buildConfigBody({ ...edited, usePlatformKey: true }, true), {
    ...settings,
    usePlatformKey: true
  });
});
