import { createI18n } from "vue-i18n";
import test from "node:test";
import assert from "node:assert/strict";
import { reviewDisplay } from "../src/components/Crud/document-values.mjs";
import {
  missingDocumentLabels,
  documentMenuTitle,
  matchesDefaultTitle,
  documentFieldLabel
} from "../src/platform/document-labels.mjs";
test("生成明细只补缺失语言，不覆盖已有标题和术语", () => {
  assert.deepEqual(
    missingDocumentLabels(
      {
        equipment: {
          loan: { title: "Loan", lines: { units: "Units", model: "Model" } }
        }
      },
      key => key.endsWith("title") || key.endsWith("units")
    ),
    { equipment: { loan: { lines: { model: "Model" } } } }
  );
});
test("送审身份只用可见的显示值，不回退编号", () => {
  const row = {
    orgId: "3",
    applicantId: "4",
    _display: { orgId: "默认组织", applicantId: "经办" }
  };
  assert.equal(reviewDisplay(row, "orgId"), "默认组织");
  assert.equal(reviewDisplay(row, "applicantId"), "经办");
  assert.equal(reviewDisplay({ orgId: "3" }, "orgId"), undefined);
  for (const state of ["hidden", "masked"])
    assert.equal(
      reviewDisplay({ ...row, _fieldState: { orgId: state } }, "orgId"),
      undefined
    );
});
test("动态菜单与单据复用本地语言键，审计列保留模块覆盖", () => {
  const page = { kind: "page", view: "asset/access", title: "设备领用" };
  const known = k =>
    ["documents.asset.access.title", "businessDoc.fields.createdAt"].includes(
      k
    );
  assert.equal(documentMenuTitle(page, known), "documents.asset.access.title");
  assert.equal(
    documentMenuTitle({ ...page, view: "asset/missing" }, known),
    page.title
  );
  const item = { field: "createdAt", label: "创建时间", sortable: true };
  const localized = exists =>
    documentFieldLabel("documents.asset.access", item, exists, key => key);
  assert.deepEqual(localized(known), {
    ...item,
    label: "businessDoc.fields.createdAt"
  });
  assert.equal(localized(() => true).label, "documents.asset.access.createdAt");
  assert.equal(
    localized(() => false),
    item
  );
});

test("保留自定义菜单及缺少英文的标题", () => {
  const m = {
    zh: { menus: { routes: { forms: () => "表单与流程" } } },
    en: { menus: { routes: { forms: "Forms and workflows" } } }
  };
  const titleFor = title =>
    documentMenuTitle({ kind: "directory", path: "/forms", title }, (key, t) =>
      matchesDefaultTitle(
        createI18n({ legacy: false, locale: "en", messages: m }).global,
        key,
        t
      )
    );
  assert.equal(titleFor("表单与流程"), "menus.routes.forms");
  assert.equal(titleFor("公司审批"), "公司审批");
  delete m.en.menus.routes.forms;
  assert.equal(titleFor("表单与流程"), "表单与流程");
});
