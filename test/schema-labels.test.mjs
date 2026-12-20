import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parse } from "yaml";
import { localizeSchema } from "../src/components/Crud/schema-labels.mjs";

const messages = lang =>
  parse(
    readFileSync(new URL(`../locales/${lang}.yaml`, import.meta.url), "utf8")
  );
const en = messages("en");
function t(key) {
  const [group, name] = key.split(".");
  return en[group][name];
}
const translate = schema => localizeSchema(schema, "en", key => !!t(key), t);

test("内置资源元数据使用实际语言包，查询和表单均保留字段约束", () => {
  const zh = messages("zh-CN");
  for (const group of ["schemaTitle", "schemaField"]) {
    assert.deepEqual(
      Object.keys(en[group]).sort(),
      Object.keys(zh[group]).sort()
    );
    for (const [key, label] of Object.entries(zh[group])) {
      assert.equal(key, label);
      assert.doesNotMatch(en[group][key], /\p{Script=Han}/u);
    }
  }
  const item = {
    field: "name",
    label: "组织名称",
    options: [{ label: "启用", value: 1 }],
    placeholder: "组织名称",
    required: true
  };
  const schema = {
    permPrefix: "system:org",
    label: "组织",
    columns: [item],
    form: [item],
    query: [item],
    actions: { page: { readable: ["name"] } }
  };
  const localized = translate(schema);
  assert.equal(localized.label, "Organizations");
  for (const key of ["columns", "form", "query"])
    assert.deepEqual(localized[key], [{ ...item, label: "Organization name" }]);
  assert.equal(localized.actions, schema.actions);
  assert.equal(schema.columns[0].label, "组织名称");
  assert.equal(localizeSchema(schema, "zh"), schema);
  const extension = { ...schema, permPrefix: "custom:org" };
  assert.equal(translate(extension), extension);
  const custom = {
    ...schema,
    label: "我的组织",
    form: [{ label: "其他称谓" }, { label: "组织名称.custom" }]
  };
  assert.deepEqual(translate(custom).form, custom.form);
  assert.equal(translate(custom).label, custom.label);
});
