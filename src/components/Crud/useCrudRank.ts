import type { Slots } from "vue";
import type { CrudCell, CrudRecord } from "./types";
import type { useCrud } from "./useCrud";
import { canEditRank } from "./model.mjs";
export function useCrudRank(
  view: ReturnType<typeof useCrud>,
  props: { rankField?: string; canMutate?: (row: CrudRecord) => boolean },
  slots: Slots,
  readCell: (row: CrudRecord, field: string) => CrudCell,
  canUpdate: () => boolean
) {
  const { schema, recycledView } = view;
  function editableRank(row: CrudRecord, field: string) {
    return (
      props.rankField === field &&
      !!schema.value &&
      !recycledView.value &&
      !slots[`cell-${field}`] &&
      canUpdate() &&
      props.canMutate?.(row) !== false &&
      canEditRank(schema.value, row, field, readCell)
    );
  }
  function changeRank(row: CrudRecord, field: string, value: number) {
    if (editableRank(row, field)) void view.saveRank(row, field, value);
  }

  return { editableRank, changeRank };
}
