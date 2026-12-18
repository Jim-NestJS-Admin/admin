import { computed, type Ref } from "vue";
import { useI18n } from "vue-i18n";
import type { useCrud } from "./useCrud";
import type { CrudColumn, CrudExtraColumn } from "./types";
import {
  canPinColumns,
  canPinActionMenu,
  autoWidth,
  rowActionLayout
} from "./model.mjs";
export function useCrudTable(
  {
    schema,
    recycledView,
    visibleColumns
  }: Pick<
    ReturnType<typeof useCrud>,
    "schema" | "recycledView" | "visibleColumns"
  >,
  props: {
    extraColumns?: readonly CrudExtraColumn[];
    rowActionsWidth?: number;
  },
  {
    compact,
    tableWidth,
    customActions,
    actionCount,
    showActions,
    showSelection
  }: {
    compact: Ref<boolean>;
    tableWidth: Ref<number>;
    customActions: boolean;
    actionCount: Ref<number>;
    showActions: Ref<boolean>;
    showSelection: Ref<boolean>;
  }
) {
  const { t, locale } = useI18n();
  function sortable(column: CrudColumn) {
    return (
      !recycledView.value &&
      column.sortable &&
      schema.value?.actions.page?.sortable.includes(column.field)
    );
  }
  const virtualColumns = computed(() => [
    ...visibleColumns.value.map(column => ({
      ...column,
      width: column.width ?? autoWidth(column),
      sortable: !!sortable(column)
    })),
    ...(props.extraColumns ?? []).map(column => ({
      ...column,
      type: "text" as const,
      width: column.width ?? 160,
      fixed: false as const,
      sortable: false,
      extra: true
    })),
    ...(recycledView.value
      ? [
          {
            field: "deletedAt",
            label: t("crud.deletedAt"),
            type: "datetime" as const,
            width: 170,
            fixed: false as const,
            sortable: false
          }
        ]
      : [])
  ]);
  const actionLayout = computed(() =>
    rowActionLayout(
      compact.value,
      actionCount.value,
      customActions ? (props.rowActionsWidth ?? 300) : undefined,
      locale.value.startsWith("en")
    )
  );
  const actionWidth = computed(() =>
    showActions.value ? actionLayout.value.width : 0
  );
  const pinColumns = computed(() =>
    canPinColumns(
      tableWidth.value,
      showSelection.value,
      actionWidth.value,
      visibleColumns.value.reduce(
        (sum, column) =>
          sum + (column.fixed ? (column.width ?? autoWidth(column)) : 0),
        0
      )
    )
  );
  const pinActions = computed(
    () =>
      pinColumns.value ||
      canPinActionMenu(
        tableWidth.value,
        showSelection.value,
        actionLayout.value
      )
  );
  return {
    sortable,
    virtualColumns,
    actionLayout,
    actionWidth,
    pinColumns,
    pinActions
  };
}
