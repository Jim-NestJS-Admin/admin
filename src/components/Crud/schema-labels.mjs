import { matchesDefaultTitle } from "../../platform/document-labels.mjs";

// 仅匹配系统内置资源的原始标题，业务模块已翻译的标题保持不变。
const builtInTitles = new Map([
  ["platform:tenant", "租户"],
  ["platform:package", "套餐"],
  ["order:test", "订单测试"],
  ["purchasing:supplier", "供应商"],
  ["member:account", "会员列表"],
  ["member:client", "登录设置"],
  ["cms:locale", "语言管理"],
  ["cms:site", "站点管理"],
  ["task:plan", "定时任务"],
  ["task:run", "执行记录"],
  ["file:asset", "文件"],
  ["mcp:operation-list", "MCP待确认操作"],
  ["mcp:event", "MCP调用审计"],
  ["oauth:client", "OAuth应用"],
  ["oauth:grant", "我的授权"],
  ["oauth:event", "OAuth授权审计"],
  ["ai:task", "我的AI任务"],
  ["ai:template", "AI模板历史"],
  ["ai:reconciliation", "AI账单核对记录"],
  ["integration:app", "企业微信配置"],
  ["form:definition", "表单定义"],
  ["form:submission", "表单提交记录"],
  ["workflow:definition", "流程定义"],
  ["workflow:task", "我的审批任务"],
  ["system:user", "用户"],
  ["system:org", "组织"],
  ["system:menu", "菜单"],
  ["system:role", "角色"],
  ["system:user-role", "用户组织角色分配"],
  ["system:user-supervisor", "用户多上级"],
  ["system:dict-item", "字典项"],
  ["system:parameter", "系统参数"],
  ["system:code-rule", "编码规则"],
  ["system:operation-log", "操作日志"],
  ["system:login-log", "登录日志"]
]);

const systemFields = new Map([
  ["id", "编号"],
  ["version", "版本号"],
  ["createdAt", "创建时间"],
  ["createdBy", "创建人"],
  ["updatedAt", "修改时间"],
  ["updatedBy", "修改人"],
  ["orgId", "所属组织"]
]);

/** 在应用页面偏好之前翻译元数据。不改选项、数据、权限、占位符或子表。 */
export function localizeSchema(schema, locale, te, t, composer = null) {
  if (locale !== "en") return schema;
  if (!builtInTitles.has(schema.permPrefix)) {
    // 仅解析已登记且默认文案吻合的资源。保留自定义标题，不拼接任意 i18n 路径。
    if (
      !composer ||
      !/^[a-z][a-z0-9_-]*:[a-z][a-z0-9_-]*$/.test(schema.permPrefix)
    )
      return schema;
    const prefix = "documents." + schema.permPrefix.replace(":", ".") + ".";
    if (!composer.te(prefix + "title", "zh")) return schema;
    const text = (field, label) => {
      if (
        !field ||
        !/^[a-zA-Z][a-zA-Z0-9_]*$/.test(field) ||
        ["constructor", "prototype"].includes(field)
      )
        return label;
      const systemLabel = systemFields.get(field);
      if (systemLabel && label === systemLabel && te("schemaField." + label))
        return t("schemaField." + label);
      const key = prefix + field;
      return matchesDefaultTitle(composer, key, label) ? t(key) : label;
    };
    const translate = item => {
      const label = text(item.field, item.label);
      return label === item.label ? item : { ...item, label };
    };
    return {
      ...schema,
      label: text("title", schema.label),
      columns: schema.columns.map(translate),
      form: schema.form.map(translate),
      query: schema.query.map(translate)
    };
  }
  const lookup = (group, label) => {
    // 禁止把扩展字段传入的路径表达式交给 i18n。
    if (!/^[\p{Script=Han}A-Za-z0-9（）]+$/u.test(label)) return label;
    const key = group + "." + label;
    return te(key) ? t(key) : label;
  };
  const localize = item => {
    const label = lookup("schemaField", item.label);
    return label === item.label ? item : { ...item, label };
  };
  return {
    ...schema,
    label:
      schema.label === builtInTitles.get(schema.permPrefix)
        ? lookup("schemaTitle", schema.label)
        : schema.label,
    columns: schema.columns.map(localize),
    form: schema.form.map(localize),
    query: schema.query.map(localize)
  };
}
