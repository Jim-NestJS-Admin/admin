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
