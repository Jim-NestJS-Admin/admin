export function hasRowAction(action, allowed) {
  return (
    action.visible !== false &&
    (action.permission === undefined || allowed(action.permission))
  );
}

/** @param {import('./types').CrudRowAction[]} actions */
export function splitRowActions(actions, compact, allowed) {
  const visible = actions.filter(action => hasRowAction(action, allowed));
  const candidates = visible.filter(a => !a.danger && a.placement !== "more");
  const inline = [
    ...candidates.filter(a => a.placement === "primary"),
    ...candidates.filter(a => !a.placement)
  ].slice(0, compact ? 1 : 2);
  const overflow = visible.filter(a => !inline.includes(a));
  return {
    inline,
    more: [
      ...overflow.filter(a => !a.danger),
      ...overflow.filter(a => a.danger)
    ]
  };
}
