import assert from "node:assert/strict";
import test, { after } from "node:test";
import { createServer } from "vite";

const vite = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, ws: false }
});
after(() => vite.close());
const { buildCatalog, groupChoices } = await vite.ssrLoadModule(
  "/src/views/mcp/catalog.ts"
);

const config = {
  permissions: ["system:login-log:page", "system:dict-type:update"],
  resources: ["system.login-log", "system.dict-type", "notify.message"],
  writePermissions: [
    "system:dict-type:update",
    "notify:message:info",
    "system:dict-type:delete"
  ],
  defaultConfirmPermissions: ["system:dict-type:delete"],
  blocked: ["system.login-log"],
  confirmPermissions: ["system:dict-type:update"]
};
const labels = {
  "oauth.permissionModules.system": "系统管理",
  "mcp.resources.system_login_log": "登录日志",
  "mcp.resources.system_dict_type": "字典分类",
  "mcp.resources.notify_message": "站内消息",
  "mcp.specific.notify_message_info": "标为已读",
  "mcp.actions.update": "修改",
  "mcp.actions.delete": "删除",
  "mcp.wholeModule": "整个模块",
  "mcp.legacy": "历史配置"
};
const translate = key => labels[key];
test("历史免确认项只在对应应用下可撤销，不进入常规操作目录", () => {
  const { exemptions, actions } = buildCatalog(config, translate);
  const active = {
    clientId: "a",
    permission: "system:login-log:page",
    enabled: true
  };
  const rows = [
    active,
    active,
    { ...active, permission: "removed:item:add" },
    { ...active, clientId: "b", enabled: false }
  ];
  assert.deepEqual(exemptions("b", rows), actions);
  const choices = exemptions("a", rows);
  assert.equal(choices.length, actions.length + 1);
  assert.equal(choices.at(-1).value, active.permission);
  assert.equal(choices.at(-1).group, "历史配置");
  assert.deepEqual(
    actions.map(item => item.value),
    config.writePermissions
  );
});
const values = items => items.map(item => item.value);

test("带连字符的资源名跟随语言切换，模块选项唯一，编码不变", () => {
  const { resources, hasLegacy } = buildCatalog(config, translate);
  assert.equal(hasLegacy, false);
  assert.deepEqual(values(resources), [
    "system",
    "system.login-log",
    "system.dict-type",
    "notify",
    "notify.message"
  ]);
  assert.equal(resources[0].label, "系统管理 · 整个模块");
  assert.equal(resources[1].label, "登录日志");
  const en = buildCatalog(config, key =>
    key === "mcp.resources.system_login_log" ? "Login logs" : undefined
  );
  assert.equal(en.resources[1].label, "Login logs");
  assert.deepEqual(values(en.resources), values(resources));
});

test("按名称和编码分组搜索，默认确认与追加确认互斥", () => {
  const { actions, additional, defaults } = buildCatalog(config, translate);
  assert.deepEqual(values(defaults), ["system:dict-type:delete"]);
  assert.equal(actions[2].defaultConfirm, true);
  assert.deepEqual(values(additional), [
    "system:dict-type:update",
    "notify:message:info"
  ]);
  assert.equal(additional[1].label, "站内消息 · 标为已读");
  assert.deepEqual(groupChoices(actions, "  修改  DICT-TYPE  "), [
    { value: "@group/系统管理", label: "系统管理", options: [actions[0]] }
  ]);
  assert.deepEqual(groupChoices(actions, "系统管理 删除")[0].options, defaults);
  assert.deepEqual(groupChoices(actions, "不存在"), []);
  assert.deepEqual(
    groupChoices(actions, "")
      .flatMap(group => values(group.options))
      .sort(),
    values(actions).sort()
  );
});

test("历史未知项、只读项和默认确认项可回显，不扩充写权限目录", () => {
  const prior = {
    ...config,
    blocked: ["gone.module", "system"],
    confirmPermissions: [
      "gone:task:edit",
      "system:login-log:page",
      "system:dict-type:delete"
    ]
  };
  const { resources, additional, actions, hasLegacy } = buildCatalog(
    prior,
    translate
  );
  assert.equal(hasLegacy, true);
  assert.equal(resources.at(-1).label, "gone.module");
  assert.deepEqual(
    values(additional.filter(item => item.group === "历史配置")),
    prior.confirmPermissions
  );
  assert.equal(additional.at(-1).label, "字典分类 · 删除");
  assert.deepEqual(values(actions), config.writePermissions);
});

test("虚拟选择器分组值唯一，搜索前后保持不变且不占用权限码", () => {
  const { actions } = buildCatalog(config, translate);
  const groups = groupChoices(actions, "");
  assert.equal(new Set(values(groups)).size, groups.length);
  for (const group of groups) {
    assert.ok(group.value);
    assert.ok(!values(actions).includes(group.value));
    assert.equal(
      groupChoices(actions, group.options[0].value)[0].value,
      group.value
    );
  }
});
