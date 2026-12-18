/** 自动登记的翻译只补缺项，保留项目维护的标题和明细术语。 */
export function missingDocumentLabels(labels, exists, prefix = "documents") {
  const result = {};
  for (const [key, value] of Object.entries(labels)) {
    if (["constructor", "prototype", "__proto__"].includes(key)) continue;
    const path = prefix + "." + key;
    if (typeof value === "string") {
      if (!exists(path)) result[key] = value;
    } else if (value && typeof value === "object") {
      const next = missingDocumentLabels(value, exists, path);
      if (Object.keys(next).length) result[key] = next;
    }
  }
  return result;
}

/** 只转换与默认中文标题一致的本地键，保留管理员改名。 */
export function documentMenuTitle(item, matches) {
  if (item.kind === "page" && item.view) {
    const key = "documents." + item.view.replaceAll("/", ".") + ".title";
    if (matches(key, item.title)) return key;
  }
  if (!item.path) return item.title;
  const route = "menus.routes." + item.path.slice(1).replaceAll("/", "__");
  return matches(route, item.title) ? route : item.title;
}
export function documentFieldLabel(prefix, item, exists, translate) {
  for (const key of [
    prefix + "." + item.field,
    "businessDoc.fields." + item.field
  ]) {
    if (exists(key)) return { ...item, label: translate(key) };
  }
  return item;
}

// 语言包在 Vite 中会预编译，不能直接把消息节点当作字符串比较。
export function matchesDefaultTitle(composer, key, title) {
  return (
    composer.te(key, "zh") &&
    composer.te(key, "en") &&
    composer.t(key, {}, { locale: "zh" }) === title
  );
}
