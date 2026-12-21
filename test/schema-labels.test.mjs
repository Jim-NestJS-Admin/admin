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
test("登记的业务页面按字段翻译，保留改名且不解析扩展路径", () => {
  const labels = {
    zh: { title: "设备台账", deviceNo: "设备编号" },
    en: { title: "Device", deviceNo: "Device No" }
  };
  const lookup = (key, lang) =>
    key.startsWith("documents.asset.device.") &&
    labels[lang][key.slice("documents.asset.device.".length)];
  const composer = {
    te: (key, lang) => Boolean(lookup(key, lang)),
    t: (key, _, opts) => lookup(key, opts.locale)
  };
  const field = { field: "deviceNo", label: "设备编号", required: true };
  const schema = {
    permPrefix: "asset:device",
    label: "设备台账",
    columns: [field],
    form: [field],
    query: [
      { ...field, label: "新名称" },
      { field: "other.path", label: "设备编号" }
    ]
  };
  const localized = localizeSchema(
    schema,
    "en",
    composer.te,
    key => lookup(key, "en"),
    composer
  );
  assert.equal(localized.label, "Device");
  assert.equal(localized.columns[0].label, "Device No");
  assert.deepEqual(localized.form[0], { ...field, label: "Device No" });
  assert.deepEqual(localized.query, schema.query);
  assert.equal(field.label, "设备编号");
  const columns = [
    { field: "id", label: "编号" },
    { field: "version", label: "版本号" },
    { field: "createdBy", label: "创建人" },
    { field: "updatedBy", label: "修改人" },
    { field: "updatedAt", label: "修改时间" },
    { field: "orgId", label: "所属组织" },
    { field: "orgId", label: "自定义组织" },
    { field: "other", label: "修改人" }
  ];
  const system = localizeSchema(
    { ...schema, columns, form: [], query: [] },
    "en",
    key => !!t(key),
    key => lookup(key, "en") || t(key),
    composer
  );
  assert.deepEqual(
    system.columns.map(item => item.label),
    [
      "ID",
      "Version",
      "Created by",
      "Updated by",
      "Updated at",
      "Organization",
      "自定义组织",
      "修改人"
    ]
  );
});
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
