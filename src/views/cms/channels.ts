import { api } from "@/api/client";
import { defaultCell } from "@/components/Crud/model.mjs";
import { treeRows } from "@/components/Crud/tree.mjs";
import type { CrudRecord, CrudQuery } from "@/components/Crud/types";

export type SiteOption = { id: string; label: string };
function readable(row: CrudRecord, key: string) {
  const { state, display } = defaultCell(row, key);
  return (state === "visible" || state === "readonly") &&
    typeof display === "string"
    ? display
    : "";
}

export async function loadSites(signal: AbortSignal, client = api) {
  const sites: SiteOption[] = [];
  for (let page = 1, count = 0; !signal.aborted; page++) {
    const { data } = await client.cmsSitePage(
      { body: { page, size: 100 } },
      { signal }
    );
    for (const row of data.list) {
      const label = [readable(row, "name"), readable(row, "code")]
        .filter(Boolean)
        .join(" · ");
      sites.push({ id: row.id, label: label || row.id });
    }
    count += data.list.length;
    if (!data.list.length || count >= data.total) break;
  }
  return sites;
}

export function siteQuery(query: CrudQuery, siteId: string) {
  return { ...query, equality: { ...query.equality, siteId } };
}

export function parentOptions(rows: CrudRecord[], current?: unknown) {
  const roots = treeRows(
    rows.map(row => ({
      id: row.id,
      parentId: readable(row, "parentId"),
      label: readable(row, "name") || row.id
    })),
    "parentId"
  );
  // 移除当前分支，既不能选自己，也不能选自己的后代。
  const pending = [roots];
  while (pending.length) {
    const siblings = pending.pop()!;
    for (let i = siblings.length - 1; i >= 0; i--) {
      const node = siblings[i];
      if (node.id === current) siblings.splice(i, 1);
      else if (node.__crudTreeChildren?.length)
        pending.push(node.__crudTreeChildren);
    }
  }
  return roots;
}

// 大树使用虚拟列表，完整路径用于搜索和区分同名栏目。
export function parentPaths(roots: ReturnType<typeof parentOptions>) {
  const options: { label: string; value: string }[] = [];
  function append(nodes: typeof roots, path: string) {
    for (const node of nodes) {
      const label = path + String(node.label);
      options.push({ value: String(node.id), label });
      if (node.__crudTreeChildren?.length)
        append(node.__crudTreeChildren, label + " / ");
    }
  }
  append(roots, "");
  return options;
}

export function validateChannel(
  values: CrudRecord,
  { record }: { record?: CrudRecord }
) {
  const errors: Record<string, string[]> = {};
  if (
    typeof values.slug === "string" &&
    !/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,99}$/.test(values.slug)
  )
    errors.slug = ["cms.channel.slugError"];
  if (
    (values.type ?? record?.type) === "external" &&
    (!record || Object.hasOwn(values, "linkUrl"))
  ) {
    const link = String(values.linkUrl ?? "").trim();
    try {
      const url = new URL(link);
      if (
        !/^https?:\/\/[^/\s]/i.test(link) ||
        /[\s\\]/.test(link) ||
        url.username ||
        url.password
      )
        errors.linkUrl = ["cms.channel.urlError"];
    } catch {
      errors.linkUrl = ["cms.channel.urlError"];
    }
  }
  return errors;
}
