import { computed } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { useI18n } from "vue-i18n";
import { hasPerms } from "@/utils/auth";
import { hasRowAction } from "./row-actions.mjs";
import { canRemoveRows, walkTreeRows } from "./tree.mjs";
import type { useCrud } from "./useCrud";
import type {
  CrudPort,
  CrudRowAction,
  CrudRowActions,
  CrudRecord
} from "./types";

export function useCrudActions(
  view: ReturnType<typeof useCrud>,
  props: {
    port: CrudPort;
    permissions?: Partial<
      Record<"info" | "remove" | "update" | "restore" | "purge", string>
    >;
    rowActions?: CrudRowActions;
    extraRowActions?: CrudRowActions;
    canMutate?: (row: CrudRecord) => boolean;
    batchRemoveLimit?: number;
  },
  customActions: boolean
) {
  const { t } = useI18n();
  const { schema, rows, selected, loading, saving, recycledView } = view;
  function allowedAction(
    action: "info" | "update" | "remove" | "restore" | "purge"
  ) {
    const permission = props.permissions?.[action];
    return !!(
      permission &&
      (action === "info" || props.port[action]) &&
      schema.value?.api.includes(action === "remove" ? "delete" : action) &&
      hasPerms(permission)
    );
  }
  const canRemove = computed(() => allowedAction("remove"));
  const showSelection = computed(() =>
    recycledView.value
      ? allowedAction("restore") || allowedAction("purge")
      : canRemove.value
  );
  function actionsFor(row: CrudRecord): CrudRowAction[] {
    const list: CrudRowAction[] = [];
    if (props.rowActions) list.push(...props.rowActions(row));
    else {
      if (allowedAction("info"))
        list.push({
          key: "info",
          label: t("crud.info"),
          placement: "primary",
          onClick: () => view.edit(row, true)
        });
      if (props.canMutate?.(row) !== false) {
        if (allowedAction("update"))
          list.push({
            key: "edit",
            label: t("crud.edit"),
            onClick: () => view.edit(row)
          });
        if (canRemove.value)
          list.push({
            key: "remove",
            label: t("crud.remove"),
            danger: true,
            onClick: () => confirmRemove([String(row.id)])
          });
      }
    }
    return props.extraRowActions
      ? list.concat(props.extraRowActions(row))
      : list;
  }
  const configuredActions = computed(
    () => !!(props.rowActions || props.extraRowActions)
  );
  const actionCount = computed(() => {
    if (recycledView.value) return 0;
    if (!configuredActions.value && !props.canMutate)
      return [
        allowedAction("info"),
        allowedAction("update"),
        canRemove.value
      ].filter(Boolean).length;
    // 普通表和虚拟表共用可见动作数，单个只读动作不预留两个按钮。
    let count = 0;
    for (const row of walkTreeRows(rows.value)) {
      count = Math.max(
        count,
        actionsFor(row).filter(action => hasRowAction(action, hasPerms)).length
      );
      if (count >= 2) return 2;
    }
    return count;
  });
  const showActions = computed(
    () => !recycledView.value && (customActions || actionCount.value > 0)
  );
  function validRemoval(ids: string[]) {
    return (
      !loading.value &&
      !saving.value &&
      !recycledView.value &&
      allowedAction("remove") &&
      canRemoveRows(
        schema.value?.tree ? walkTreeRows(rows.value) : rows.value,
        ids,
        props.canMutate
      )
    );
  }
  const batchRemovable = computed(() => validRemoval(selected.value));
  async function confirmRemove(ids: string[]) {
    if (!validRemoval(ids)) return;
    if (props.batchRemoveLimit && ids.length > props.batchRemoveLimit) {
      ElMessage.warning(
        t("crud.batchRemoveLimit", { limit: props.batchRemoveLimit })
      );
      return;
    }
    const description = schema.value;
    const confirmedRows = rows.value;
    try {
      await ElMessageBox.confirm(
        t("crud.confirmRemove", { count: ids.length }),
        t("crud.remove"),
        {
          confirmButtonText: t("crud.confirm"),
          cancelButtonText: t("crud.cancel"),
          type: "warning"
        }
      );
    } catch {
      return;
    }
    // 列表刷新后，即使 ID 相同也必须重新确认。组织权限和行锁可能已改变。
    if (
      schema.value !== description ||
      confirmedRows !== rows.value ||
      !validRemoval(ids)
    )
      return;
    await view.remove(ids);
  }
  async function confirmRecycle(action: "restore" | "purge") {
    const description = schema.value;
    if (
      !recycledView.value ||
      loading.value ||
      saving.value ||
      !allowedAction(action)
    )
      return;
    const confirmedRows = rows.value;
    const records = rows.value
      .filter(row => selected.value.includes(String(row.id)))
      .map(row => ({ id: row.id, version: row.version }));
    if (!records.length) return;
    try {
      await ElMessageBox.confirm(
        t(action === "purge" ? "crud.confirmPurge" : "crud.confirmRestore", {
          count: records.length
        }),
        t(`crud.${action}`),
        {
          type: "warning",
          confirmButtonText: t("crud.confirm"),
          cancelButtonText: t("crud.cancel")
        }
      );
    } catch {
      return;
    }
    if (
      schema.value !== description ||
      confirmedRows !== rows.value ||
      saving.value ||
      loading.value ||
      !allowedAction(action) ||
      !recycledView.value ||
      !records.every(record =>
        rows.value.some(
          row => row.id === record.id && row.version === record.version
        )
      )
    )
      return;
    await view.recycleAction(action, records);
  }
  return {
    allowedAction,
    showSelection,
    actionsFor,
    actionCount,
    showActions,
    batchRemovable,
    confirmRemove,
    confirmRecycle
  };
}
