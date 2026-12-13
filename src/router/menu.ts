type MenuNode = {
  path: string;
  name?: string | symbol;
  meta?: { showLink?: boolean; hiddenTag?: boolean };
  children?: MenuNode[];
};

/** 只处理已经通过会话权限和组件白名单的菜单。隐藏最后一个子项时也要移除空目录。 */
export function visibleTree<T extends MenuNode>(nodes: T[]): T[] {
  return nodes.flatMap(node => {
    if (node.meta?.showLink === false) return [];
    if (!node.children) return [node];
    const children = visibleTree(node.children);
    return children.length ? [{ ...node, children }] : [];
  });
}

/** 混合导航、Logo 和目录重定向使用同一个可见落点。 */
export function firstPage<T extends MenuNode>(menu?: T): T | undefined {
  if (!menu || menu.meta?.showLink === false) return;
  if (!menu.children) return menu;
  for (const child of menu.children) {
    const page = firstPage(child as T);
    if (page) return page;
  }
}

/** 缓存只提供顺序，路径、标题和名称都取自本次会话的可见菜单。 */
export function restoreTabs(
  fixed: { path?: string }[],
  cached: unknown,
  menus: MenuNode[]
) {
  const tabs: Partial<MenuNode>[] = [...fixed];
  const seen = new Set(tabs.map(tab => tab.path));
  if (!Array.isArray(cached) || !cached.length) return tabs;
  const pages = new Map<string, MenuNode>();
  function visit(nodes: MenuNode[]) {
    for (const node of nodes) {
      if (node.children) visit(node.children);
      else if (!node.meta?.hiddenTag) pages.set(node.path, node);
    }
  }
  visit(menus);
  for (const entry of cached) {
    const page = pages.get(entry?.path);
    if (!page || seen.has(page.path)) continue;
    const { path, name, meta } = page;
    tabs.push({ path, name, meta });
    seen.add(path);
  }
  return tabs;
}
