<script setup lang="ts">
import {
  defineAsyncComponent,
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useSlots,
  watch
} from "vue";
import { useI18n } from "vue-i18n";
import { PlusForm, type PlusColumn } from "plus-pro-components";
import "plus-pro-components/es/components/form/style/css.mjs";
import {
  createReusableTemplate,
  useElementSize,
  useMediaQuery,
  useNow
} from "@vueuse/core";
import { hasPerms } from "@/utils/auth";
import { onSessionReset } from "@/platform/lifecycle";
import {
  ElMessage,
  ElMessageBox,
  ElDrawer,
  ElDialog,
  ElSplitter,
  ElSplitterPanel,
  useLockscreen,
  useZIndex
} from "element-plus";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
import SearchIcon from "~icons/ri/search-line";
import AddIcon from "~icons/ri/add-circle-line";
import DeleteIcon from "~icons/ri/delete-bin-line";
import DownloadIcon from "~icons/ri/download-2-line";
import RecycleIcon from "~icons/ri/recycle-line";
import BackIcon from "~icons/ri/arrow-go-back-line";
import ViewIcon from "~icons/ri/eye-line";
import EditIcon from "~icons/ri/edit-line";
import FilterIcon from "~icons/ri/filter-3-line";
import RefreshIcon from "@/assets/table-bar/refresh.svg?component";
import DensityIcon from "@/assets/table-bar/collapse.svg?component";
import FullscreenIcon from "~icons/ri/fullscreen-fill";
import ExitFullscreenIcon from "~icons/ri/fullscreen-exit-fill";
import { useFillHeight } from "./useFillHeight";
import { useHeadStyle } from "./useHeadStyle";
import type { Rule } from "../SchedulePicker/rule";
const SchedulePicker = defineAsyncComponent(
  () => import("../SchedulePicker/index.vue")
);
import DictionaryValue from "./DictionaryValue.vue";
import ChildEditor from "./ChildEditor.vue";
import AdvancedQuery from "./AdvancedQuery.vue";
import ColumnSettings from "./ColumnSettings.vue";
import CrudRecordDetails from "./CrudRecordDetails.vue";
import CrudRankEditor from "./CrudRankEditor.vue";
import CrudRowMenu from "./CrudRowMenu.vue";
import CrudVirtualTable from "./CrudVirtualTable.vue";
import ClearIcon from "~icons/ri/close-circle-line";
import ArrowDownIcon from "~icons/ri/arrow-down-s-line";
import {
  canEditRank,
  canPinColumns,
  canPinActionMenu,
  autoWidth,
  rowActionLayout,
  cellText,
  columnChoices,
  defaultCell,
  formatValue,
  formPresentation,
  tableModeOf
} from "./model.mjs";
import { useCrud } from "./useCrud";
import { canRemoveRows, walkTreeRows } from "./tree.mjs";
import type {
  CrudPort,
  CrudCell,
  CrudColumn,
  CrudExtraColumn,
  CrudRecord,
  CrudChoices,
  CrudExportFormat,
  CrudSchema
} from "./types";
const props = withDefaults(
  defineProps<{
    detailIncludesChildren?: boolean;
    port: CrudPort;
    pageKey: string;
    permissions?: {
      create?: string;
      info?: string;
      update?: string;
      remove?: string;
      recycle?: string;
      restore?: string;
      purge?: string;
      export?: string;
    };
    cell?: (row: CrudRecord, field: string) => CrudCell;
    childCell?: (resource: string, row: CrudRecord, field: string) => CrudCell;
    /** 撑满内容区（默认）：只有表格内部滚动，整页不滚动 */
    fill?: boolean;
    /** 新增时表单的初始值，例如 { enabled: true } */
    addDefaults?: CrudRecord;
    /** 按业务联动隐藏编辑项，不影响字段权限与提交白名单。 */
    showFormField?: (
      field: string,
      values: CrudRecord,
      record?: CrudRecord
    ) => boolean;
    /** 新增接口独立 DTO 上的额外字段，由 form-extra 插槽采集。 */
    addExtraFields?: readonly string[];
    /** 自定义行操作插槽的列宽；默认操作仍按按钮数量计算。 */
    rowActionsWidth?: number;
    /** 允许在列表里直接调整排序值，默认关闭。 */
    rankField?: string;
    canMutate?: (row: CrudRecord) => boolean;
    /** 只读详情可省略底部关闭，仍保留右上角关闭与Esc。 */
    hideDetailFooter?: boolean;
    detailTitle?: string;
    recordLabel?: string;
    detailWidth?: string;
    /** 树形列表默认折叠，筛选命中的分支仍自动展开。 */
    collapseTree?: boolean;
    extraColumns?: readonly CrudExtraColumn[];
    batchRemoveLimit?: number;
    scopeLabel?: string;
    quickFilter?: {
      field: string;
      label: string;
      on: string;
      off: string;
    };
  }>(),
  { fill: true }
);
const { t, locale } = useI18n();
const slots = useSlots();
const [DefineListCell, RenderListCell] = createReusableTemplate<{
  row: CrudRecord;
  column: CrudColumn;
}>({ inheritAttrs: false });
const [DefineRowActions, RenderRowActions] = createReusableTemplate<{
  row: CrudRecord;
}>({ inheritAttrs: false });
const fill = computed(() => props.fill);
const pageEl = ref<HTMLElement>();
const fillHeight = useFillHeight(pageEl);
const headStyle = useHeadStyle();
const treePaneSize = "220px";
const mobile = useMediaQuery("(max-width: 760px)");
/** 平板及更窄时左侧树收进「分类筛选」抽屉，让表格占满宽度 */
const tablet = useMediaQuery("(max-width: 1024px)");
const { width: pageWidth } = useElementSize(pageEl);
const treeInDrawer = computed(
  () => tablet.value || (pageWidth.value > 0 && pageWidth.value < 760)
);
/** 列表区本身变窄（窗口窄、左侧面板拉宽）时按紧凑排版：搜索整行、分页精简 */
const tableEl = ref<HTMLElement>();
const { width: tableWidth } = useElementSize(tableEl);
const compact = computed(
  () => mobile.value || (tableWidth.value > 0 && tableWidth.value < 640)
);
const treeOpen = ref(false);
watch(treeInDrawer, inDrawer => {
  if (!inDrawer) treeOpen.value = false;
});
const activeChild = ref("");
const keywordDraft = ref("");
const advancedReset = ref(0);
const resultFullscreen = ref(false);
const fullscreenButton = ref<HTMLButtonElement>();
const fullscreenZIndex = ref<number>();
const { nextZIndex } = useZIndex();
const densityOptions = ["large", "default", "small"] as const;
useLockscreen(resultFullscreen);
async function setResultFullscreen(value: boolean) {
  if (value === resultFullscreen.value) return;
  if (value) fullscreenZIndex.value = nextZIndex();
  resultFullscreen.value = value;
  await nextTick();
  fullscreenButton.value?.focus({ preventScroll: true });
}
const stopReset = onSessionReset(() => {
  treeOpen.value = false;
  resultFullscreen.value = false;
  keywordDraft.value = "";
  advancedReset.value++;
});
onBeforeUnmount(stopReset);
const view = useCrud(
  props.port,
  props.pageKey,
  (row, field) => (props.cell ?? defaultCell)(row, field),
  (resource, row, field) =>
    props.childCell
      ? props.childCell(resource, row, field)
      : defaultCell(row, field),
  () => ({ ...props.addDefaults }),
  () => props.addExtraFields ?? [],
  message =>
    ElMessageBox.confirm(t(message), t("crud.recordUnavailableTitle"), {
      type: "warning",
      confirmButtonText: t("crud.confirm"),
      showCancelButton: false,
      showClose: false,
      closeOnClickModal: false,
      closeOnPressEscape: false
    })
);
const {
  schema,
  fullTree,
  sortRequested,
  rows,
  selected,
  total,
  loading,
  saving,
  error,
  editorError,
  fields,
  rowIssues,
  recycledView,
  choices,
  baselineChoices,
  query,
  editor,
  visibleColumns,
  retryUntil
} = view;
watch(
  () => query.search,
  value => (keywordDraft.value = value)
);
watch(recycledView, () => (keywordDraft.value = query.search));
const selectedIds = computed(() => new Set(selected.value));
function rowClass({ row }: { row: CrudRecord }) {
  return selectedIds.value.has(String(row.id)) ? "crud-selected" : "";
}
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
function batchActionLabel(action: string) {
  const label = t(action);
  return selected.value.length
    ? t("crud.batchActionCount", {
        action: label,
        count: selected.value.length
      })
    : label;
}
function clearAdvanced() {
  query.advanced = undefined;
  advancedReset.value++;
  void view.search();
}
const rowTree = computed(() =>
  recycledView.value ? undefined : schema.value?.tree
);
const expandTree = computed(
  () =>
    !!rowTree.value &&
    (!props.collapseTree ||
      !!(query.search || query.advanced || Object.keys(query.equality).length))
);
// 旧版插槽直接传入 el-table-column，只能由普通表格渲染。
const virtualTable = computed(
  () => tableModeOf(schema.value) === "virtual" && !slots["table-columns"]
);
const exporting = ref(false);
let exportRequest: AbortController | undefined;
const stopExport = onSessionReset(() => exportRequest?.abort());
onBeforeUnmount(() => {
  stopExport();
  exportRequest?.abort();
});
/** 按当前查询条件和可见列（显示顺序）导出；文件名用「页面名_年月日_时分」 */
async function exportRows(format: CrudExportFormat) {
  if (!props.port.export || exporting.value) return;
  exportRequest = new AbortController();
  const request = exportRequest;
  exporting.value = true;
  try {
    const file = await props.port.export(
      JSON.parse(JSON.stringify(query)),
      request.signal,
      {
        format,
        columns: visibleColumns.value
          .map(column => column.field)
          .filter((field): field is string => typeof field === "string")
      }
    );
    if (request.signal.aborted) return;
    const url = URL.createObjectURL(file),
      link = document.createElement("a");
    link.href = url;
    const title = (schema.value.label || schema.value.resource).replace(
      /[\\/:*?"<>|\s]+/g,
      "-"
    );
    const now = new Date(),
      pad = (value: number) => String(value).padStart(2, "0");
    const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}`;
    link.download = `${title}_${stamp}.${format}`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (reason) {
    if (!request.signal.aborted)
      error.value =
        reason instanceof Error ? reason.message : "crud.requestFailed";
  } finally {
    exporting.value = false;
  }
}
watch(
  () => editor.open,
  open => {
    activeChild.value = open
      ? (schema.value?.children?.[0]?.resource ?? "")
      : "";
  }
);
watch(rowIssues, issues => {
  const group = issues.find(issue =>
    schema.value?.children?.some(child => child.resource === issue.group)
  )?.group;
  if (group) activeChild.value = group;
});
const now = useNow({ interval: 1000 });
const retrySeconds = computed(() =>
  Math.max(0, Math.ceil((retryUntil.value - now.value.getTime()) / 1000))
);
const formItems = computed(
  () =>
    schema.value?.form.filter(
      item =>
        props.showFormField?.(item.field, editor.values, editor.record) !==
          false &&
        (editor.mode === "add"
          ? item.generated || item.edit !== "none"
          : editor.record &&
            readCell(editor.record, item.field).state !== "hidden")
    ) ?? []
);
const scheduleValidity = ref<Record<string, boolean>>({});
watch(
  () => editor.open,
  () => {
    scheduleValidity.value = {};
  }
);
const invalidSchedule = computed(() =>
  formItems.value.some(
    item =>
      item.component === "schedule" &&
      writable(item) &&
      !slots[`form-${item.field}`] &&
      !scheduleValidity.value[item.field]
  )
);
const formSlotItems = computed(() =>
  formItems.value.filter(
    item =>
      item.component === "schedule" ||
      !writable(item) ||
      slots[`form-${item.field}`]
  )
);
const formValueTypes = {
  schedule: "input",
  input: "input",
  textarea: "input",
  number: "input-number",
  select: "select",
  switch: "switch",
  date: "date-picker",
  datetime: "date-picker",
  "tree-select": "tree-select"
} satisfies Record<
  CrudSchema["form"][number]["component"],
  PlusColumn["valueType"]
>;
const formColumns = computed<PlusColumn[]>(() => {
  const current = schema.value;
  if (!current) return [];
  return formItems.value.map(item => {
    const { group, span } = formPresentation(current, item.field);
    const component = item.component;
    const isDate = component === "date" || component === "datetime";
    return {
      prop: item.field,
      label: group ? `${group} / ${item.label}` : item.label,
      valueType:
        item.component === "tree-select" && !current.tree
          ? "input"
          : formValueTypes[item.component],
      options: current.dictionaries[item.dict] ?? [],
      colProps: { span: mobile.value || component === "schedule" ? 24 : span },
      formItemProps: {
        required: item.required && writable(item),
        error: fields.value[item.field]?.map(message => t(message)).join("；")
      },
      fieldProps: {
        "aria-label": item.label,
        disabled: saving.value,
        placeholder:
          item.placeholder ??
          (isDate || component === "select" || component === "tree-select"
            ? t("crud.chooseValue")
            : ""),
        ...(item.component === "input" || item.component === "textarea"
          ? {
              type: item.component === "textarea" ? "textarea" : "text"
            }
          : {}),
        ...(isDate
          ? {
              type: component,
              valueFormat:
                item.component === "date"
                  ? "YYYY-MM-DD"
                  : "YYYY-MM-DDTHH:mm:ssZ"
            }
          : {}),
        ...(item.component === "tree-select" &&
        current.tree &&
        !slots[`form-${item.field}`]
          ? {
              data: view.treeOptions.value.map(row => ({
                value: row.id,
                label: String(row[current.tree.nameField] ?? row.id),
                disabled: row.id === editor.record?.id
              })),
              filterable: true,
              checkStrictly: true
            }
          : {})
      }
    };
  });
});
/**
 * 详情：表单里的字段 + 列表里有、表单里没有的字段（如创建时间），
 * 类型取列表列的类型（没有列时按表单组件推断），和列表显示一致。
 */
const infoItems = computed(() => {
  const record = editor.record,
    current = schema.value;
  if (!editor.readOnly || !record || !current) return [];
  const typeOf = (field: string, component?: string) =>
    current.columns.find(column => column.field === field)?.type ??
    (component === "switch"
      ? "boolean"
      : component === "date" || component === "datetime"
        ? component
        : undefined);
  const items: {
    field: string;
    label: string;
    dict?: string;
    type?: string;
    wide: boolean;
  }[] = [];
  const seen = new Set<string>();
  for (const item of current.form) {
    if (readCell(record, item.field).state === "hidden") continue;
    seen.add(item.field);
    items.push({
      field: item.field,
      label: item.label,
      dict: item.dict,
      type: typeOf(item.field, item.component),
      wide: item.component === "textarea"
    });
  }
  for (const column of current.columns)
    if (
      !seen.has(column.field) &&
      readCell(record, column.field).state !== "hidden"
    )
      items.push({
        field: column.field,
        label: column.label,
        dict: column.dict,
        type: column.type,
        wide: false
      });
  return items;
});
/** 头像等图片地址在详情里直接显示图片 */
function imageUrl(value: unknown) {
  return typeof value === "string" &&
    /^(https?:\/\/|\/|data:image\/)/.test(value) &&
    /(^data:image\/|\.(png|jpe?g|gif|webp|svg)(\?.*)?$)/i.test(value)
    ? value
    : "";
}
function readCell(row: CrudRecord, field: string) {
  return (props.cell ?? defaultCell)(row, field);
}
function writable(item: CrudSchema["form"][number]): boolean {
  return (
    !editor.readOnly &&
    !!schema.value?.actions[editor.mode]?.writable.includes(item.field) &&
    (item.edit === "both" || (item.edit === "add" && editor.mode === "add")) &&
    (!editor.record || readCell(editor.record, item.field).state === "visible")
  );
}
function editableRank(row: CrudRecord, field: string) {
  return (
    props.rankField === field &&
    !!schema.value &&
    !recycledView.value &&
    !slots[`cell-${field}`] &&
    allowedAction("update") &&
    props.canMutate?.(row) !== false &&
    canEditRank(schema.value, row, field, readCell)
  );
}
function changeRank(row: CrudRecord, field: string, value: number) {
  if (editableRank(row, field)) void view.saveRank(row, field, value);
}
function display(row: CrudRecord, column) {
  const cell = readCell(row, column.field);
  if (
    column.type === "boolean" &&
    cell.state === "visible" &&
    typeof cell.display === "boolean"
  )
    return t(cell.display ? "crud.booleanYes" : "crud.booleanNo");
  return cellText(
    readCell(row, column.field),
    schema.value?.dictionaries[column.dict],
    column.type
  );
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
function columnAlign(column) {
  return ["boolean", "datetime", "date", "number"].includes(column.type)
    ? "center"
    : "left";
}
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
const customActions = !!(slots["row-actions"] || slots["row-actions-extra"]);
const actionCount = computed(
  () =>
    [allowedAction("info"), allowedAction("update"), canRemove.value].filter(
      Boolean
    ).length
);
const showActions = computed(
  () => !recycledView.value && (customActions || actionCount.value > 0)
);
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
    canPinActionMenu(tableWidth.value, showSelection.value, actionLayout.value)
);
function validRemoval(ids: string[]) {
  return (
    !loading.value &&
    !saving.value &&
    !recycledView.value &&
    allowedAction("remove") &&
    canRemoveRows(
      rowTree.value ? walkTreeRows(rows.value) : rows.value,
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
onMounted(view.initialize);
async function confirmRecycle(action: "restore" | "purge") {
  const description = schema.value;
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
defineExpose({
  reload: view.initialize,
  refresh: view.load,
  validate: view.validateEditor,
  async create(values: CrudRecord = {}) {
    await view.edit();
    if (editor.mode === "add" && editor.open && !saving.value)
      Object.assign(editor.values, structuredClone(values));
  }
});
</script>

<template>
  <section
    ref="pageEl"
    class="crud-page"
    :style="[headStyle, fill ? { height: `${fillHeight}px` } : {}]"
    :aria-label="schema?.label ?? t('crud.title')"
  >
    <DefineListCell v-slot="{ row, column }">
      <CrudRankEditor
        v-if="editableRank(row, column.field)"
        :key="column.field + ':' + row.id + ':' + row.version"
        :row-id="String(row.id)"
        :value="Number(row[column.field])"
        :scroll-host="tableEl"
        :disabled="saving || loading || editor.open || retrySeconds > 0"
        @save="changeRank(row, column.field, $event)"
      />
      <slot
        v-else-if="
          ['visible', 'readonly'].includes(readCell(row, column.field).state)
        "
        :name="`cell-${column.field}`"
        :row="row"
        :value="readCell(row, column.field).display"
        :text="display(row, column)"
      >
        <DictionaryValue
          v-if="column.dict"
          :cell="readCell(row, column.field)"
          :options="schema.dictionaries[column.dict]"
          :text="display(row, column)"
        />
        <el-tag
          v-else-if="
            column.type === 'boolean' &&
            typeof readCell(row, column.field).display === 'boolean'
          "
          size="small"
          :type="readCell(row, column.field).display ? 'success' : 'info'"
          effect="light"
          >{{ display(row, column) }}</el-tag
        >
        <template v-else>{{ display(row, column) }}</template>
      </slot>
      <span v-else class="crud-muted">{{ display(row, column) }}</span>
    </DefineListCell>
    <DefineRowActions v-slot="{ row }">
      <CrudRowMenu
        v-if="
          !loading &&
          actionLayout.menu &&
          (allowedAction('info') || canMutate?.(row) !== false)
        "
        :key="String(row.id)"
        :scroll-host="tableEl"
        :disabled="saving"
      >
        <el-button
          link
          type="primary"
          :disabled="saving"
          :size="choices.density"
          @click.stop
          >{{ t("crud.actions")
          }}<component :is="ArrowDownIcon" class="crud-caret"
        /></el-button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              v-if="allowedAction('info')"
              :icon="useRenderIcon(ViewIcon)"
              :disabled="saving"
              @click="view.edit(row, true)"
              >{{ t("crud.info") }}</el-dropdown-item
            >
            <el-dropdown-item
              v-if="allowedAction('update') && canMutate?.(row) !== false"
              :icon="useRenderIcon(EditIcon)"
              :disabled="saving"
              @click="view.edit(row)"
              >{{ t("crud.edit") }}</el-dropdown-item
            >
            <el-dropdown-item
              v-if="canRemove && canMutate?.(row) !== false"
              :icon="useRenderIcon(DeleteIcon)"
              :disabled="saving"
              @click="confirmRemove([String(row.id)])"
              ><span class="crud-danger-action">{{
                t("crud.remove")
              }}</span></el-dropdown-item
            >
          </el-dropdown-menu>
        </template>
      </CrudRowMenu>
      <slot
        v-else-if="!actionLayout.menu"
        name="row-actions"
        :row="row"
        :disabled="saving"
        :size="choices.density"
      >
        <el-button
          v-if="permissions?.info && schema.api.includes('info')"
          v-perm="permissions.info"
          link
          class="reset-margin"
          :size="choices.density"
          type="primary"
          :icon="useRenderIcon(ViewIcon)"
          :disabled="saving"
          @click="view.edit(row, true)"
          >{{ t("crud.info") }}</el-button
        >
        <el-button
          v-if="
            port.update &&
            schema.api.includes('update') &&
            canMutate?.(row) !== false
          "
          v-perm="permissions?.update ?? []"
          link
          class="reset-margin"
          :size="choices.density"
          type="primary"
          :icon="useRenderIcon(EditIcon)"
          :disabled="saving"
          @click="view.edit(row)"
          >{{ t("crud.edit") }}</el-button
        >
        <el-button
          v-if="
            port.remove &&
            schema.api.includes('delete') &&
            canMutate?.(row) !== false
          "
          v-perm="permissions?.remove ?? []"
          link
          class="reset-margin"
          :size="choices.density"
          type="danger"
          :icon="useRenderIcon(DeleteIcon)"
          :disabled="saving"
          @click="confirmRemove([String(row.id)])"
          >{{ t("crud.remove") }}</el-button
        >
      </slot>
      <slot
        name="row-actions-extra"
        :row="row"
        :disabled="saving"
        :size="choices.density"
      />
    </DefineRowActions>
    <el-splitter
      v-if="schema"
      class="crud-splitter page-splitter"
      :style="{ '--page-splitter-side-size': treePaneSize }"
      lazy
    >
      <el-splitter-panel
        v-if="slots.tree && !treeInDrawer && !recycledView"
        :size="treePaneSize"
        min="180px"
        max="400px"
        collapsible
      >
        <aside class="crud-card crud-tree">
          <slot name="tree" :filter="view.filter" />
        </aside>
      </el-splitter-panel>
      <el-splitter-panel>
        <div
          class="crud-main"
          :class="{ 'is-compact': compact, 'is-embedded': !fill }"
        >
          <div
            v-if="
              schema.actions.page?.keyWords.length ||
              quickFilter ||
              (!recycledView && query.advanced)
            "
            class="crud-query-panel crud-card"
          >
            <div
              v-if="schema.actions.page?.keyWords.length || quickFilter"
              class="crud-search"
            >
              <slot name="query-before" />
              <el-select
                v-if="quickFilter"
                :model-value="quickFilterValue"
                class="crud-quick-filter"
                :placeholder="quickFilter.label"
                :aria-label="quickFilter.label"
                clearable
                @change="setQuickFilter"
              >
                <el-option :label="quickFilter.on" :value="true" />
                <el-option :label="quickFilter.off" :value="false" />
              </el-select>
              <form
                v-if="schema.actions.page?.keyWords.length"
                class="crud-keyword-form"
                :aria-label="t('crud.search')"
                @submit.prevent="submitKeyword(keywordDraft)"
              >
                <el-input
                  v-model="keywordDraft"
                  :aria-label="t('crud.search')"
                  :placeholder="keywordHint"
                  class="crud-keyword"
                >
                  <template #suffix>
                    <button
                      v-if="keywordDraft || query.search"
                      type="button"
                      class="crud-input-btn is-clear"
                      :aria-label="t('crud.clear')"
                      @click="submitKeyword('')"
                    >
                      <component :is="ClearIcon" />
                    </button>
                  </template>
                </el-input>
                <el-button
                  type="primary"
                  native-type="submit"
                  :icon="useRenderIcon(SearchIcon)"
                  :loading="loading"
                >
                  {{ t("crud.search") }}
                </el-button>
              </form>
            </div>
            <div v-if="appliedFilters" class="crud-query-tags">
              <el-tag
                v-if="quickFilter && quickFilterValue !== undefined"
                closable
                effect="light"
                @close="setQuickFilter(undefined)"
              >
                {{ quickFilter.label }} ·
                {{ quickFilterValue ? quickFilter.on : quickFilter.off }}
              </el-tag>
              <el-tag
                v-if="query.search"
                closable
                effect="light"
                :aria-label="
                  t('crud.appliedKeyword', { keyword: query.search })
                "
                @close="submitKeyword('')"
              >
                {{
                  t("crud.appliedKeyword", { keyword: query.search })
                }}</el-tag
              >
              <el-tag
                v-if="!recycledView && query.advanced"
                closable
                effect="light"
                @close="clearAdvanced"
              >
                {{ t("query.title") }}</el-tag
              >
              <el-button
                v-if="appliedFilters > 1"
                link
                type="primary"
                @click="resetSearch"
                >{{ t("crud.resetSearch") }}</el-button
              >
            </div>
          </div>
          <Teleport to="body" :disabled="!resultFullscreen">
            <section
              class="crud-results crud-card"
              :class="{ 'is-fullscreen': resultFullscreen }"
              :style="
                resultFullscreen ? { zIndex: fullscreenZIndex } : undefined
              "
              :aria-label="schema.label"
              @keydown.esc="setResultFullscreen(false)"
            >
              <div class="crud-toolbar">
                <div class="crud-result-identity">
                  <h2 :title="schema.label">{{ schema.label }}</h2>
                  <span
                    v-if="scopeLabel && !recycledView"
                    class="crud-scope"
                    :title="t('crud.currentScope', { scope: scopeLabel })"
                    >{{ t("crud.currentScope", { scope: scopeLabel }) }}</span
                  >
                </div>
                <div class="crud-actions">
                  <el-button
                    v-if="slots.tree && treeInDrawer && !recycledView"
                    :icon="useRenderIcon(FilterIcon)"
                    @click="treeOpen = true"
                    >{{ t("crud.filter") }}</el-button
                  >
                  <el-button
                    v-if="
                      port.create && schema.api.includes('add') && !recycledView
                    "
                    v-perm="permissions?.create ?? []"
                    type="primary"
                    :icon="useRenderIcon(AddIcon)"
                    :disabled="saving"
                    @click="view.edit()"
                    >{{ t("crud.add") }}</el-button
                  >
                  <el-button
                    v-if="
                      port.remove &&
                      schema.api.includes('delete') &&
                      !recycledView
                    "
                    v-perm="permissions?.remove ?? []"
                    type="danger"
                    plain
                    :icon="useRenderIcon(DeleteIcon)"
                    :disabled="!batchRemovable"
                    @click="confirmRemove([...selected])"
                    >{{ batchActionLabel("crud.batchRemove") }}</el-button
                  >
                  <el-button
                    v-if="
                      recycledView &&
                      port.restore &&
                      schema.api.includes('restore')
                    "
                    v-perm="permissions?.restore ?? []"
                    type="primary"
                    :disabled="saving || !selected.length || retrySeconds > 0"
                    @click="confirmRecycle('restore')"
                    >{{ batchActionLabel("crud.restore") }}</el-button
                  >
                  <el-button
                    v-if="
                      recycledView && port.purge && schema.api.includes('purge')
                    "
                    v-perm="permissions?.purge ?? []"
                    type="danger"
                    plain
                    :disabled="saving || !selected.length || retrySeconds > 0"
                    @click="confirmRecycle('purge')"
                    >{{ batchActionLabel("crud.purge") }}</el-button
                  >
                  <slot name="toolbar" :query="query" :reload="view.load" />
                  <el-dropdown
                    v-if="port.export && !recycledView"
                    v-perm="permissions?.export ?? []"
                    trigger="click"
                    :disabled="exporting"
                    @command="exportRows"
                  >
                    <el-button
                      :icon="useRenderIcon(DownloadIcon)"
                      :loading="exporting"
                      >{{ t("query.export")
                      }}<component :is="ArrowDownIcon" class="crud-caret"
                    /></el-button>
                    <template #dropdown>
                      <el-dropdown-menu>
                        <el-dropdown-item command="xlsx">{{
                          t("query.exportExcel")
                        }}</el-dropdown-item>
                        <el-dropdown-item command="csv">{{
                          t("query.exportCsv")
                        }}</el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                  <el-button
                    v-if="
                      port.recycled &&
                      schema.deleteMode === 'soft' &&
                      schema.api.includes('recycle')
                    "
                    v-perm="permissions?.recycle ?? []"
                    :icon="useRenderIcon(recycledView ? BackIcon : RecycleIcon)"
                    :disabled="saving"
                    @click="view.showRecycled(!recycledView)"
                    >{{
                      t(recycledView ? "crud.activeList" : "crud.recycle")
                    }}</el-button
                  >
                  <el-tag v-if="recycledView" type="warning" effect="plain">{{
                    t("crud.recycle")
                  }}</el-tag>
                </div>
                <div class="crud-table-tools">
                  <el-tooltip :content="t('crud.refresh')" placement="top">
                    <button
                      type="button"
                      class="crud-addon"
                      :class="{ 'is-loading': loading }"
                      :disabled="loading"
                      :aria-label="t('crud.refresh')"
                      @click="view.load"
                    >
                      <component :is="RefreshIcon" class="crud-addon-icon" />
                    </button>
                  </el-tooltip>
                  <slot
                    v-if="
                      !recycledView && (schema.query.length || slots.advanced)
                    "
                    name="advanced"
                    :apply="
                      (value: unknown) => {
                        query.advanced = value;
                        view.search();
                      }
                    "
                  >
                    <AdvancedQuery
                      :key="advancedReset"
                      :active="!!query.advanced"
                      :schema="schema"
                      @apply="
                        value => {
                          query.advanced = value;
                          view.search();
                        }
                      "
                    />
                  </slot>
                  <el-divider direction="vertical" />
                  <el-dropdown
                    trigger="click"
                    placement="bottom-end"
                    :disabled="saving"
                    @command="
                      (density: CrudChoices['density']) =>
                        view.saveChoices({ ...choices, density })
                    "
                  >
                    <button
                      type="button"
                      class="crud-addon"
                      :aria-label="t('crud.density')"
                      :title="t('crud.density')"
                      :disabled="saving"
                    >
                      <component :is="DensityIcon" class="crud-addon-icon" />
                    </button>
                    <template #dropdown>
                      <el-dropdown-menu>
                        <el-dropdown-item
                          v-for="density in densityOptions"
                          :key="density"
                          :command="density"
                          :class="{
                            'crud-density-active': choices.density === density
                          }"
                        >
                          {{ t(`crud.${density}`) }}
                        </el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                  <el-divider direction="vertical" />
                  <ColumnSettings
                    :schema="schema"
                    :choices="choices"
                    :baseline="baselineChoices"
                    :disabled="saving"
                    @save="value => view.saveChoices(value)"
                  />
                  <el-divider direction="vertical" />
                  <el-tooltip
                    :content="
                      t(
                        resultFullscreen
                          ? 'crud.exitFullscreen'
                          : 'crud.fullscreen'
                      )
                    "
                    placement="top"
                  >
                    <button
                      ref="fullscreenButton"
                      type="button"
                      class="crud-addon"
                      :aria-label="
                        t(
                          resultFullscreen
                            ? 'crud.exitFullscreen'
                            : 'crud.fullscreen'
                        )
                      "
                      :aria-pressed="resultFullscreen"
                      @click="setResultFullscreen(!resultFullscreen)"
                    >
                      <component
                        :is="
                          resultFullscreen ? ExitFullscreenIcon : FullscreenIcon
                        "
                        class="crud-addon-icon"
                      />
                    </button>
                  </el-tooltip>
                </div>
              </div>
              <el-alert
                v-if="error"
                :title="t(error)"
                type="error"
                show-icon
                :closable="false"
                class="crud-error"
              />
              <div
                ref="tableEl"
                class="crud-table"
                :class="{
                  'crud-table-bounded':
                    virtualTable && !fill && !resultFullscreen
                }"
              >
                <CrudVirtualTable
                  v-if="virtualTable"
                  v-model:selected="selected"
                  :rows="rows"
                  :columns="virtualColumns"
                  :name-field="rowTree?.nameField"
                  :selectable="showSelection"
                  :action-width="actionWidth"
                  :pin-columns="pinColumns"
                  :pin-actions="pinActions"
                  :density="choices.density"
                  :loading="loading"
                  :expand-all="expandTree"
                  :sort="sortRequested ? query.sorting[0] : undefined"
                  @sort="view.sort"
                >
                  <template #cell="{ row, column }">
                    <span v-if="column.extra" class="crud-virtual-cell">
                      <slot :name="`extra-cell-${column.field}`" :row="row" />
                    </span>
                    <span
                      v-else
                      class="crud-virtual-cell"
                      :title="String(display(row, column))"
                    >
                      <RenderListCell :row="row" :column="column" />
                    </span>
                  </template>
                  <template #actions="{ row }">
                    <RenderRowActions :row="row" />
                  </template>
                </CrudVirtualTable>
                <el-table
                  v-else
                  v-loading="loading"
                  :data="rows"
                  row-key="id"
                  :default-expand-all="expandTree"
                  :tree-props="{
                    children: '__crudTreeChildren',
                    hasChildren: '__crudTreeHasChildren'
                  }"
                  :height="fill || resultFullscreen ? '100%' : undefined"
                  :size="choices.density"
                  :row-class-name="rowClass"
                  @selection-change="
                    selected = $event.map(row => String(row.id))
                  "
                  @sort-change="view.sort($event.prop, $event.order)"
                >
                  <el-table-column
                    v-if="showSelection"
                    type="selection"
                    width="48"
                    align="center"
                    fixed="left"
                  />
                  <el-table-column
                    v-for="column in visibleColumns"
                    :key="column.field"
                    :prop="column.field"
                    :label="column.label"
                    :min-width="column.width ?? autoWidth(column)"
                    :fixed="pinColumns && column.fixed"
                    :align="column.align ?? columnAlign(column)"
                    :header-align="column.headerAlign ?? 'center'"
                    show-overflow-tooltip
                    :sortable="sortable(column) ? 'custom' : false"
                  >
                    <template #default="{ row }">
                      <RenderListCell :row="row" :column="column" />
                    </template>
                  </el-table-column>
                  <el-table-column
                    v-for="column in extraColumns"
                    :key="column.field"
                    :label="column.label"
                    :min-width="column.width ?? 160"
                    header-align="center"
                    show-overflow-tooltip
                  >
                    <template #default="{ row }">
                      <slot :name="`extra-cell-${column.field}`" :row="row" />
                    </template>
                  </el-table-column>
                  <slot name="table-columns" />
                  <el-table-column
                    v-if="recycledView"
                    prop="deletedAt"
                    :label="t('crud.deletedAt')"
                    min-width="170"
                    align="center"
                  >
                    <template #default="{ row }">{{
                      formatValue(row.deletedAt, "datetime")
                    }}</template>
                  </el-table-column>
                  <el-table-column
                    v-if="showActions"
                    :label="t('crud.actions')"
                    :fixed="pinActions ? 'right' : false"
                    :width="actionWidth"
                    align="center"
                  >
                    <template #default="{ row }">
                      <RenderRowActions :row="row" />
                    </template>
                  </el-table-column>
                </el-table>
              </div>
              <footer v-if="!fullTree" class="crud-pagination">
                <el-pagination
                  v-model:current-page="query.pageNumber"
                  v-model:page-size="query.pageSize"
                  background
                  :page-sizes="
                    [...new Set([10, 20, 50, 100, query.pageSize])]
                      .filter(size => size <= schema.maxSize)
                      .sort((a, b) => a - b)
                  "
                  :total="total"
                  :size="choices.density"
                  :pager-count="compact ? 5 : 7"
                  :layout="
                    mobile || (tableWidth > 0 && tableWidth < 440)
                      ? 'prev, pager, next'
                      : compact
                        ? 'total, prev, pager, next'
                        : 'total, sizes, prev, pager, next, jumper'
                  "
                  @size-change="view.search"
                  @current-change="view.load"
                />
              </footer>
            </section>
          </Teleport>
        </div>
      </el-splitter-panel>
    </el-splitter>
    <div v-else class="crud-unavailable">
      <el-alert
        v-if="error"
        :title="t(error)"
        type="error"
        :closable="false"
      /><el-button :loading="loading" @click="view.initialize">{{
        t("crud.reload")
      }}</el-button>
    </div>
    <el-drawer
      v-model="treeOpen"
      :append-to-body="resultFullscreen"
      :title="t('crud.filter')"
      direction="ltr"
      :size="mobile ? '85%' : '320px'"
      ><slot name="tree" :filter="view.filter"
    /></el-drawer>
    <component
      :is="formPresentation(schema).mode === 'dialog' ? ElDialog : ElDrawer"
      :model-value="editor.open"
      :append-to-body="resultFullscreen"
      :width="
        editor.readOnly && detailWidth
          ? detailWidth
          : schema?.children?.length ||
              slots['editor-related'] ||
              slots['detail-content']
            ? 'min(1080px, 96vw)'
            : 'min(720px, 96vw)'
      "
      class="crud-editor"
      :class="{
        'crud-default-detail': editor.readOnly && !slots['detail-content']
      }"
      :title="
        editor.readOnly && detailTitle
          ? detailTitle
          : t(
              editor.readOnly
                ? 'crud.infoOf'
                : editor.mode === 'add'
                  ? 'crud.addOf'
                  : 'crud.editOf',
              { name: recordLabel ?? schema?.label ?? '' }
            )
      "
      :size="
        mobile
          ? '100%'
          : editor.readOnly && detailWidth
            ? detailWidth
            : schema?.children?.length ||
                slots['editor-related'] ||
                slots['detail-content']
              ? 'min(1080px, 92vw)'
              : '560px'
      "
      :close-on-click-modal="!saving"
      :close-on-press-escape="!saving"
      :show-close="!saving"
      :before-close="
        done => {
          if (!saving) {
            view.closeEditor();
            done();
          }
        }
      "
    >
      <el-alert
        v-if="editorError"
        :title="t(editorError)"
        type="error"
        :closable="false"
      />
      <el-alert
        v-if="retrySeconds"
        :title="t('admin.retryAfter', { seconds: retrySeconds })"
        type="warning"
        :closable="false"
      />
      <div
        :class="{
          'crud-editor-layout': editor.readOnly && slots['detail-aside']
        }"
      >
        <div class="crud-editor-main">
          <template v-if="editor.readOnly && editor.record">
            <slot
              name="detail-content"
              :dictionaries="schema.dictionaries"
              :record="editor.record"
              :items="infoItems"
              :display="display"
            >
              <CrudRecordDetails v-slot="{ item }" :items="infoItems">
                <span
                  v-if="readCell(editor.record, item.field).state === 'masked'"
                  class="crud-muted"
                  >{{ display(editor.record, item) }}</span
                >
                <slot
                  v-else-if="slots[`detail-${item.field}`]"
                  :name="`detail-${item.field}`"
                  :record="editor.record"
                  :field="item.field"
                />
                <DictionaryValue
                  v-else-if="item.dict"
                  :cell="readCell(editor.record, item.field)"
                  :options="schema.dictionaries[item.dict]"
                  :text="display(editor.record, item)"
                />
                <el-tag
                  v-else-if="
                    item.type === 'boolean' &&
                    readCell(editor.record, item.field).state === 'visible' &&
                    typeof readCell(editor.record, item.field).display ===
                      'boolean'
                  "
                  size="small"
                  effect="light"
                  :type="
                    readCell(editor.record, item.field).display
                      ? 'success'
                      : 'info'
                  "
                  >{{ display(editor.record, item) }}</el-tag
                >
                <el-avatar
                  v-else-if="
                    imageUrl(readCell(editor.record, item.field).display)
                  "
                  :size="40"
                  :src="imageUrl(readCell(editor.record, item.field).display)"
                />
                <span
                  v-else
                  :class="{
                    'crud-muted':
                      readCell(editor.record, item.field).display == null
                  }"
                  >{{ display(editor.record, item) }}</span
                >
              </CrudRecordDetails>
            </slot>
          </template>
          <div v-else @submit.prevent="!invalidSchedule && view.save()">
            <PlusForm
              :key="editor.mode"
              v-model="editor.values"
              class="crud-editor-form"
              :columns="formColumns"
              label-position="top"
              label-suffix=""
              :row-props="{ gutter: 16 }"
              :has-footer="!!slots['form-extra']"
            >
              <template
                v-for="item in formSlotItems"
                :key="item.field"
                #[`plus-field-${item.field}`]
              >
                <span v-if="!writable(item)">{{
                  editor.record
                    ? cellText(
                        readCell(editor.record, item.field),
                        schema.dictionaries[item.dict]
                      )
                    : item.generated
                      ? item.generatedHint || t("crud.generatedHint")
                      : "—"
                }}</span>
                <SchedulePicker
                  v-else-if="
                    item.component === 'schedule' &&
                    !slots[`form-${item.field}`]
                  "
                  :model-value="editor.values[item.field] as Rule"
                  :disabled="saving"
                  @update:model-value="editor.values[item.field] = $event"
                  @valid="scheduleValidity[item.field] = $event"
                />
                <slot
                  v-else
                  :name="`form-${item.field}`"
                  :options="schema.dictionaries[item.dict] ?? []"
                  :values="editor.values"
                  :record="editor.record"
                  :field="item.field"
                  :disabled="saving"
                />
              </template>
              <template v-if="slots['form-extra']" #footer>
                <div class="crud-editor-extra">
                  <slot
                    name="form-extra"
                    :mode="editor.mode"
                    :values="editor.values"
                    :errors="fields"
                    :disabled="saving"
                  />
                </div>
              </template>
            </PlusForm>
          </div>
          <el-tabs
            v-if="
              schema?.children?.length &&
              !(
                editor.readOnly &&
                slots['detail-content'] &&
                detailIncludesChildren
              )
            "
            v-model="activeChild"
            class="crud-children-tabs"
          >
            <el-tab-pane
              v-for="child in schema.children"
              :key="child.resource"
              :label="child.label"
              :name="child.resource"
            >
              <ChildEditor
                v-if="
                  editor.related.find(
                    group => group.resource === child.resource
                  )
                "
                :child="child"
                :draft="
                  editor.related.find(
                    group => group.resource === child.resource
                  )
                "
                :dictionaries="schema.dictionaries"
                :disabled="saving || editor.readOnly"
                :readonly="editor.readOnly"
                :issues="rowIssues"
                :cell="
                  (row, field) =>
                    childCell
                      ? childCell(child.resource, row, field)
                      : defaultCell(row, field)
                "
              />
              <slot
                v-if="!editor.readOnly"
                name="child-summary"
                :draft="
                  editor.related.find(
                    group => group.resource === child.resource
                  )
                "
              />
            </el-tab-pane>
          </el-tabs>
          <slot
            v-if="editor.open && editor.record"
            name="editor-related"
            :record="editor.record"
          />
        </div>
        <aside
          v-if="editor.readOnly && editor.record && slots['detail-aside']"
          class="crud-editor-aside"
        >
          <slot name="detail-aside" :record="editor.record" />
        </aside>
      </div>
      <template v-if="!editor.readOnly || !hideDetailFooter" #footer
        ><el-button :disabled="saving" @click="view.closeEditor">{{
          t(editor.readOnly ? "crud.close" : "crud.cancel")
        }}</el-button
        ><slot
          name="editor-footer"
          :values="editor.values"
          :record="editor.record"
          :readonly="editor.readOnly"
          :disabled="saving || editor.unavailable"
        />
        <el-button
          v-if="!editor.readOnly"
          type="primary"
          :loading="saving"
          :disabled="editor.unavailable || retrySeconds > 0 || invalidSchedule"
          @click="view.save"
          >{{ t("crud.save") }}</el-button
        ></template
      >
    </component>
  </section>
</template>

<style scoped lang="scss">
@keyframes crud-spin {
  to {
    transform: rotate(360deg);
  }
}

/* 窄面板把工具放回标题右侧，业务按钮另起一行，给数据多留一行空间。 */
@container (width < 560px) {
  .crud-results .crud-toolbar {
    padding-inline: 2px;
  }

  .crud-toolbar .crud-result-identity {
    flex: 1;
  }

  .crud-result-identity h2 {
    flex-shrink: 0;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .crud-results .crud-pagination {
    justify-content: safe center;
  }

  .crud-actions {
    flex-basis: 100%;
    order: 1;
  }
}

.crud-editor-form {
  padding: 8px 8px 0 0;
}

.crud-editor-extra {
  width: 100%;
  min-width: 0;
}

.crud-editor-form :deep(.el-select),
.crud-editor-form :deep(.el-input-number),
.crud-editor-form :deep(.el-date-editor) {
  width: 100%;
}

/* 整体撑满内容区，树、查询区和结果卡独立布局。 */
.crud-page {
  min-height: 0;
  overflow: hidden;
}

.crud-splitter {
  height: 100%;
}

/* 面板内容不整体横向滚动：表格自己有横向滚动条 */
.crud-splitter :deep(.el-splitter-panel) {
  overflow: hidden;
}

.crud-splitter :deep(.el-splitter-bar) {
  width: 8px !important;
}

.crud-card {
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 10px;
}

.crud-tree {
  height: 100%;
  overflow: hidden;
}

.crud-main {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  height: 100%;
  min-height: 0;
}

.crud-query-panel {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 9px 16px;

  :deep(.el-input__wrapper),
  :deep(.el-select__wrapper),
  :deep(.el-button) {
    border-radius: 6px;
  }
}

.crud-main.is-embedded .crud-query-panel {
  padding-block: 8px;
}

.crud-search {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  min-width: 0;
}

.crud-keyword-form {
  display: flex;
  flex: 1 1 268px;
  gap: 8px;
  align-items: center;
  min-width: 0;
  max-width: 438px;
}

.crud-keyword {
  flex: 1;
  width: auto;
  min-width: 0;
}

.crud-quick-filter {
  width: 116px;
}

.crud-query-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  min-width: 0;
}

.crud-query-tags :deep(.el-tag) {
  max-width: 100%;
}

.crud-query-tags :deep(.el-tag__content) {
  overflow: hidden;
  text-overflow: ellipsis;
}

.crud-results {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  padding: 0 8px 8px;
  container-type: inline-size;
}

.crud-results.is-fullscreen {
  position: fixed;
  inset: 0;
  border-radius: 0;
}

.crud-toolbar {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  min-height: calc(var(--crud-control-height, 32px) + 24px);
  padding: 10px 8px;
}

.crud-result-identity {
  display: flex;
  flex: 1 1 auto;
  gap: 10px;
  align-items: center;
  min-width: 0;
}

.crud-result-identity h2 {
  margin: 0;
  font-size: var(--el-font-size-medium);
  font-weight: 600;
  color: var(--el-text-color-primary);
  overflow-wrap: anywhere;
}

.crud-scope {
  min-width: 0;
  padding: 3px 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 12px;
  color: var(--el-text-color-regular);
  white-space: nowrap;
  background: var(--el-fill-color-light);
  border-radius: 5px;
}

.crud-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.crud-actions :deep(.el-button:not(.is-link)) {
  border-radius: 6px;
}

.crud-actions:empty {
  display: none;
}

.crud-actions :deep(.el-button + .el-button) {
  margin-left: 0;
}

.crud-caret {
  width: 14px;
  height: 14px;
  margin-left: 4px;
}

.crud-danger-action {
  color: var(--el-color-danger);
}

.crud-main.is-compact .crud-keyword-form {
  flex: 1 1 235px;
  max-width: none;
}

.crud-input-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  margin-left: 2px;
  font-size: 14px;
  color: var(--el-text-color-secondary);
  cursor: pointer;
  background: transparent;
  border: none;
  border-radius: 4px;
}

.crud-input-btn:hover {
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
}

.crud-input-btn.is-clear {
  color: var(--el-text-color-placeholder);
}

.crud-table-tools {
  display: flex;
  flex: none;
  align-items: center;
}

.crud-table-tools :deep(.el-divider--vertical) {
  margin: 0 3px;
}

.crud-table-tools :deep(.crud-addon) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: var(--crud-control-height, 32px);
  padding: 0;
  color: var(--el-text-color-regular);
  cursor: pointer;
  background: transparent;
  border: none;
  border-radius: var(--el-border-radius-base);
}

.crud-table-tools :deep(.crud-addon.has-filter),
.crud-table-tools :deep(.crud-addon:hover:not(:disabled)),
.crud-table-tools :deep(.crud-addon:focus-visible) {
  color: var(--nav-tab-text, var(--el-color-primary));
  background: var(--nav-tab-bg, var(--el-color-primary-light-9));
}

.crud-table-tools :deep(.crud-addon:disabled) {
  color: var(--el-text-color-placeholder);
  cursor: default;
}

.crud-table-tools :deep(.crud-addon-icon) {
  width: 16px;
  height: 16px;
}

.crud-table-tools :deep(.crud-addon.is-loading .crud-addon-icon) {
  animation: crud-spin 1s linear infinite;
}

.crud-density-active {
  color: var(--el-color-primary) !important;
  background: var(--el-color-primary-light-9);
}

.crud-error {
  flex-shrink: 0;
  margin-bottom: 8px;
}

.crud-table {
  flex: 1;
  min-height: 0;
  overflow: hidden;
  border-radius: 6px 6px 0 0;

  /* 共用表头、行反馈及固定列底色，不干预虚拟列表的定位和高度。 */
  :deep(.el-table),
  :deep(.el-table-v2) {
    --el-table-header-bg-color: var(--el-fill-color-light);
    --el-table-header-text-color: var(--el-text-color-regular);
    --el-table-border-color: var(--el-border-color-lighter);
    --el-table-row-hover-bg-color: var(--el-fill-color-lighter);
    --crud-row-selected: var(--nav-tab-bg, var(--el-color-primary-light-9));
  }

  :deep(.el-table-v2__header-wrapper),
  :deep(.el-table-v2__header-row) {
    background-color: var(--el-table-header-bg-color);
  }

  :deep(.el-table th.el-table__cell),
  :deep(.el-table-v2__header-row .el-table-v2__header-cell) {
    font-weight: 600;
    background-color: var(--el-table-header-bg-color);
  }

  :deep(.el-table__row.crud-selected > td.el-table__cell),
  :deep(.el-table-v2__row.crud-selected) {
    --el-table-row-hover-bg-color: var(--crud-row-selected);

    background-color: var(--crud-row-selected);
  }

  :deep(.el-table__inner-wrapper::before) {
    display: none;
  }

  :deep(.el-table-v2__header-cell:focus-visible) {
    outline: 2px solid var(--el-color-primary);
    outline-offset: -2px;
  }
}

.crud-table-bounded {
  flex: none;
  height: min(360px, 50dvh);
}

.crud-muted {
  color: var(--el-text-color-secondary);
}

.crud-virtual-cell {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.crud-pagination {
  display: flex;
  flex-shrink: 0;
  justify-content: safe flex-end;
  padding: 10px 8px 2px;
  overflow-x: auto;
  border-top: 1px solid var(--el-border-color-lighter);

  :deep(.el-pagination.is-background .el-pager li),
  :deep(.el-pagination.is-background button) {
    background: transparent;
    border-radius: 6px;
  }

  :deep(.el-pagination.is-background .el-pager li.is-active) {
    font-weight: 600;
    color: var(--nav-tab-text, var(--el-color-primary));
    background: var(--nav-tab-bg, var(--el-color-primary-light-9));
  }
}

.crud-main.is-compact .crud-query-panel {
  padding: 8px 10px;
}

.crud-unavailable {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
  padding: 16px;
  background: var(--el-bg-color);
}
</style>

<style lang="scss">
.crud-default-detail {
  .el-dialog__title,
  .el-drawer__title {
    font-size: 17px;
    font-weight: 600;
    color: var(--el-text-color-primary);
  }

  &.el-dialog {
    --el-dialog-padding-primary: 20px;

    display: flex;
    flex-direction: column;
    max-height: calc(100dvh - min(8vh, 48px) - 24px);
    margin-block: min(8vh, 48px) 24px;
    border-radius: 12px;
  }

  > .el-dialog__body {
    min-height: 0;
    overflow: auto;
  }

  > .el-dialog__header {
    padding-bottom: 16px;
    margin-bottom: 16px;
    border-bottom: 1px solid var(--el-border-color-lighter);
  }

  > .el-dialog__footer {
    padding-top: 14px;
    margin-top: 6px;
    border-top: 1px solid var(--el-border-color-lighter);
  }
}
</style>

<style scoped>
.crud-editor-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 24px;
}

.crud-editor-main {
  min-width: 0;
}

.crud-editor-aside {
  min-width: 0;
  padding-left: 20px;
  border-left: 1px solid var(--el-border-color-lighter);
}

@media (width <= 760px) {
  .crud-quick-filter {
    flex: 1 0 112px;
  }

  .crud-editor-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .crud-editor-aside {
    padding: 20px 0 0;
    border-top: 1px solid var(--el-border-color-lighter);
    border-left: 0;
  }
}
</style>
