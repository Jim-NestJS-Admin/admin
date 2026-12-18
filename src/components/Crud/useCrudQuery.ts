import { computed, type Ref } from "vue";
import { useI18n } from "vue-i18n";
import type { useCrud } from "./useCrud";
export type CrudQuickFilter = {
  field: string;
  label: string;
  on: string;
  off: string;
};

export function useCrudQuery(
  view: ReturnType<typeof useCrud>,
  props: { quickFilter?: CrudQuickFilter },
  keywordDraft: Ref<string>,
  advancedReset: Ref<number>
) {
  const { schema, query, recycledView } = view;
  const { t } = useI18n();
  const quickFilter = computed(() => {
    const filter = props.quickFilter;
    if (!filter || recycledView.value) return undefined;
    const permission = schema.value?.fieldPerms?.[filter.field]?.state;
    if (
      schema.value?.actions.page?.filterable.includes(filter.field) &&
      permission !== "hidden" &&
      permission !== "masked"
    )
      return filter;
    return undefined;
  });
  const quickFilterValue = computed(() => {
    const field = quickFilter.value?.field;
    const value = field && query.equality[field];
    return typeof value === "boolean" ? value : undefined;
  });
  function setQuickFilter(value: unknown) {
    const field = quickFilter.value?.field;
    if (field)
      void view.filter(field, typeof value === "boolean" ? value : undefined);
  }
  const appliedFilters = computed(
    () =>
      [
        !!query.search,
        !recycledView.value && !!query.advanced,
        quickFilterValue.value !== undefined
      ].filter(Boolean).length
  );
  function resetSearch() {
    keywordDraft.value = "";
    query.search = "";
    if (!recycledView.value) {
      query.advanced = undefined;
      advancedReset.value++;
    }
    // 仅清理查询栏的条件，保留左侧树和业务插槽的范围。
    if (quickFilter.value) delete query.equality[quickFilter.value.field];
    void view.search();
  }
  function submitKeyword(value: string) {
    query.search = value.trim();
    keywordDraft.value = query.search;
    void view.search();
  }
  function clearAdvanced() {
    query.advanced = undefined;
    advancedReset.value++;
    void view.search();
  }
  /** 关键字搜索的提示：列出能搜的字段名 */
  const keywordHint = computed(() => {
    const words = schema.value?.actions.page?.keyWords ?? [];
    const labels = words.map(
      field =>
        schema.value?.columns.find(column => column.field === field)?.label ??
        field
    );
    return labels.length
      ? t("crud.keywordHint", { fields: labels.join(" / ") })
      : t("crud.search");
  });
  return {
    quickFilter,
    quickFilterValue,
    setQuickFilter,
    appliedFilters,
    resetSearch,
    submitKeyword,
    clearAdvanced,
    keywordHint
  };
}
