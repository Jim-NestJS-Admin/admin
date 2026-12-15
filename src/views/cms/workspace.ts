import type { Cms } from "./content";
type Model = Cms["CmsTypeItem"];
export function initialSlug(model: Model) {
  return model.mode === "single"
    ? model.code.toLowerCase()
    : model.code.slice(0, 15).toLowerCase() +
        "-" +
        crypto.randomUUID().replaceAll("-", "");
}

export function groupsFor(types: Model[], mode: Model["mode"]) {
  return types
    .filter(m => m.mode === mode)
    .sort((a, b) => Number(b.enabled) - Number(a.enabled));
}
export function currentGroup(types: Model[], id: string) {
  return types.find(m => m.id === id) ?? types[0];
}
export function translatedTitle(
  item: Cms["CmsEntry"],
  lang: string,
  primary?: string
) {
  return (
    item.editions.find(e => e.locale === lang)?.title ??
    item.editions.find(e => e.locale === primary)?.title ??
    item.editions[0]?.title ??
    item.slug
  );
}
export function matchesGroup(model: Model, search: string) {
  const keyword = search.trim().toLowerCase();
  return [model.name, model.code].some(value =>
    value.toLowerCase().includes(keyword)
  );
}
