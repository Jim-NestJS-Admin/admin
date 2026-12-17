import test from "node:test";
import assert from "node:assert/strict";
import {
  applyPageView,
  fitColumnWidths,
  canPinColumns,
  canPinActionMenu,
  autoWidth,
  rowActionLayout,
  constrainFieldSchema,
  formPresentation,
  tableModeOf
} from "../src/components/Crud/model.mjs";

test("表格模式优先生效配置，旧描述和无效值回到代码默认", () => {
  assert.equal(tableModeOf({}), "normal");
  assert.equal(tableModeOf({ defaultTableMode: "virtual" }), "virtual");
  assert.equal(
    tableModeOf({
      defaultTableMode: "virtual",
      view: { list: { tableMode: "normal" } }
    }),
    "normal"
  );
  assert.equal(
    tableModeOf({ view: { list: { tableMode: "virtual" } } }),
    "virtual"
  );
  assert.equal(
    tableModeOf({ view: { list: { tableMode: "unknown" } } }),
    "normal"
  );
});
test("显示配置不能增加字段或恢复隐藏字段，表单跨度分组只影响显示", () => {
  const source = {
    columns: [{ field: "name" }, { field: "cost" }],
    form: [{ field: "name" }],
    query: [],
    actions: {
      page: {
        keyWords: ["name"],
        filterable: ["name"],
        sortable: ["name"],
        readable: ["name", "cost"]
      },
      update: { writable: ["name"] }
    },
    defaultSort: [],
    fieldPerms: { cost: { state: "hidden" } },
    view: {
      list: {
        columns: [{ field: "unknown" }, { field: "cost", hidden: false }],
        keyWords: ["cost"]
      },
      form: { items: [{ field: "name", span: 12, group: "基本信息" }] }
    }
  };
  const result = constrainFieldSchema(applyPageView(source));
  assert.deepEqual(
    result.columns.map(column => column.field),
    ["name"]
  );
  assert.deepEqual(result.actions.page.keyWords, []);
  assert.deepEqual(formPresentation(result, "name"), {
    mode: "drawer",
    span: 12,
    group: "基本信息"
  });
});

test("列设置只保存和模块配置不同的部分", async () => {
  const { choiceDifference, columnChoices } = await import(
    "../src/components/Crud/model.mjs"
  );
  const schema = {
    columns: [
      { field: "name", fixed: "left" },
      { field: "phone" },
      { field: "id", hidden: true }
    ],
    actions: { page: { readable: ["name", "phone", "id"] } }
  };
  const baseline = columnChoices(schema);
  const untouched = columnChoices(schema);
  assert.deepEqual(choiceDifference(untouched, baseline), {
    columns: [],
    density: "default"
  });
  const changed = columnChoices(schema);
  changed.columns[1].visible = false;
  assert.deepEqual(choiceDifference(changed, baseline).columns, [
    { field: "name" },
    { field: "phone", visible: false }
  ]);
  // 只保存了一部分的列设置读回来时，没写的列跟随模块配置
  const loaded = columnChoices(schema, {
    columns: [{ field: "phone", visible: false }]
  });
  assert.deepEqual(
    loaded.columns.map(column => [column.field, column.visible]),
    [
      ["phone", false],
      ["name", true],
      ["id", false]
    ]
  );
  assert.equal(
    loaded.columns.find(column => column.field === "name").fixed,
    "left"
  );
  const unpinned = columnChoices(schema, {
    columns: [{ field: "name", fixed: false }]
  });
  assert.deepEqual(choiceDifference(unpinned, baseline).columns, [
    { field: "name", fixed: false }
  ]);
  assert.equal(unpinned.columns[0].fixed, false);
});

test("虚拟表按普通表格比例分配空间，余数计入首列且不压缩最小宽度", () => {
  const minimums = [150, 100, 100];
  assert.deepEqual(fitColumnWidths(minimums, 603.5), [259, 172, 172]);
  assert.deepEqual(fitColumnWidths(minimums, 300), [150, 100, 100]);
  assert.deepEqual(fitColumnWidths([], 600), []);
  assert.deepEqual(fitColumnWidths([120], 480), [480]);
  assert.deepEqual(minimums, [150, 100, 100]);
});

test("普通与虚拟表都按实际面板宽度决定是否固定，给数据列留出空间", () => {
  assert.equal(canPinColumns(375, true, 300, 0), false);
  assert.equal(canPinColumns(540, true, 300, 80), false);
  assert.equal(canPinColumns(540, false, 300, 80), true);
  assert.equal(canPinColumns(820, true, 300, 160), true);
});

test("T99 窄表格合并多个默认操作，保留只读按钮与业务列宽", () => {
  assert.deepEqual(rowActionLayout(true, 3, undefined, false), {
    width: 92,
    menu: true
  });
  assert.deepEqual(rowActionLayout(true, 2, undefined, true), {
    width: 112,
    menu: true
  });
  assert.deepEqual(rowActionLayout(true, 1, undefined, true), {
    width: 92,
    menu: false
  });
  assert.deepEqual(rowActionLayout(true, 0, undefined, false), {
    width: 0,
    menu: false
  });
  assert.deepEqual(rowActionLayout(true, 3, 280, false), {
    width: 280,
    menu: false
  });
  assert.deepEqual(rowActionLayout(false, 3, undefined, false), {
    width: 212,
    menu: false
  });
});
test("T99 双语标题按字宽预留排序图标空间，类型最小宽度不丢失", () => {
  assert.equal(autoWidth({ type: "datetime", label: "Time" }), 160);
  assert.equal(
    autoWidth({ type: "text", label: "Department name", sortable: true }),
    172
  );
  assert.equal(
    autoWidth({ type: "text", label: "部门名称", sortable: true }),
    108
  );
});

test("T99 手机保留操作菜单可见，超窄栏优先保留可滚动数据区", () => {
  const zh = rowActionLayout(true, 3, undefined, false);
  const en = rowActionLayout(true, 3, undefined, true);
  assert.equal(canPinActionMenu(356, true, zh), true);
  assert.equal(canPinActionMenu(356, true, en), true);
  assert.equal(canPinActionMenu(328, true, en), true);
  assert.equal(canPinActionMenu(327, true, en), false);
  assert.equal(canPinActionMenu(327, false, en), true);
  assert.equal(canPinActionMenu(308, true, zh), true);
  assert.equal(canPinActionMenu(307, true, zh), false);
  assert.equal(
    canPinActionMenu(390, false, rowActionLayout(true, 3, 200, false)),
    false
  );
});
