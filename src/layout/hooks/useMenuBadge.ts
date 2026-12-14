import { computed } from "vue";
import { useRouter } from "vue-router";
import { posix } from "path-browserify";
import type { menuType } from "../types";

export function useMenuBadge(props: {
  item?: menuType;
  basePath?: string;
  countsByPath?: Record<string, number>;
  openGroup?: (path: string) => void;
}) {
  const router = useRouter();
  type CountEntry = { path: string; count: number; groups: string[] };

  function collectMenuCounts(
    menu: menuType,
    path: string,
    groups: string[],
    entries: Map<string, CountEntry>
  ) {
    if (menu.children?.length) {
      const [child] = menu.children;
      const ancestors =
        menu.children.length === 1 && !child.meta?.showParent && !child.children
          ? groups
          : [...groups, path];
      for (const child of menu.children)
        collectMenuCounts(
          child,
          posix.resolve(path, child.path ?? ""),
          ancestors,
          entries
        );
      return;
    }
    const count = props.countsByPath?.[path] ?? 0;
    if (count > 0 && !entries.has(path))
      entries.set(path, { path, count, groups });
  }

  const countEntries = computed(() => {
    if (!props.countsByPath) return [];
    const entries = new Map<string, CountEntry>();
    collectMenuCounts(
      props.item,
      props.basePath || props.item.path || "",
      [],
      entries
    );
    return [...entries.values()];
  });
  const menuCount = computed(() =>
    countEntries.value.reduce((sum, entry) => sum + entry.count, 0)
  );
  function badgeLocation(path: string) {
    if (path === "/notify/message") return { path, query: { tab: "unread" } };
    return path === "/workflow/instance"
      ? { path, query: { pending: "1" } }
      : { path };
  }

  function activateBadge() {
    const [first, ...other] = countEntries.value;
    if (!first) return;
    if (!other.length) {
      const group = first.groups.at(-1);
      if (group) props.openGroup?.(group);
      void router.push(badgeLocation(first.path));
      return;
    }
    // 先打开待办入口共享的最深分组，分叉后让各分组继续显示自己的汇总。
    const common = [...first.groups]
      .reverse()
      .find(path => other.every(entry => entry.groups.includes(path)));
    if (common) props.openGroup?.(common);
  }
  const badgeLabel = computed(() => {
    const messages = countEntries.value.some(
      entry => entry.path === "/notify/message"
    );
    if (!messages) return "notifications.pending";
    return countEntries.value.length === 1
      ? "notifications.unread"
      : "notifications.menuCount";
  });
  return { menuCount, badgeLabel, activateBadge };
}
