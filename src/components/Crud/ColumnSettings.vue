<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import Sortable from "sortablejs";
import SettingIcon from "@/assets/table-bar/settings.svg?component";
import DragIcon from "@/assets/table-bar/drag.svg?component";
import PinIcon from "~icons/bi/pin-angle";
import PinnedIcon from "~icons/bi/pin-angle-fill";
import { columnChoices } from "./model.mjs";
import type { CrudChoices, CrudSchema } from "./types";

/**
 * 列设置：勾选显示、拖动排序和固定列，改了马上生效并按用户保存。
 */
const props = defineProps<{
  schema: CrudSchema;
  choices: CrudChoices;
  /** 模块配置下的列（不含用户列设置），「恢复默认」回到它 */
  baseline?: CrudChoices;
  disabled?: boolean;
}>();
const emit = defineEmits<{ save: [value: CrudChoices] }>();
const { t } = useI18n();
const visible = ref(false);
const draft = ref<CrudChoices>({ columns: [], density: "default" });
const listEl = ref<HTMLElement>();
let sortable: Sortable | undefined;

const label = (field: string) =>
  props.schema.columns.find(column => column.field === field)?.label ?? field;
const pinLabel = (field: string, side: "left" | "right") =>
  t(side === "left" ? "crud.pinColumnLeft" : "crud.pinColumnRight", {
    column: label(field)
  });
const checked = computed(
  () => draft.value.columns.filter(column => column.visible).length
);
const allChecked = computed(
  () =>
    draft.value.columns.length > 0 &&
    checked.value === draft.value.columns.length
);

function load() {
  draft.value = columnChoices(props.schema, props.choices);
}
function apply() {
  emit("save", JSON.parse(JSON.stringify(draft.value)));
}
function toggleAll(value: unknown) {
  draft.value.columns.forEach(column => (column.visible = !!value));
  apply();
}
function reset() {
  draft.value = props.baseline?.columns.length
    ? JSON.parse(JSON.stringify(props.baseline))
    : columnChoices(props.schema);
  draft.value.density = props.choices.density;
  apply();
}
function toggleFixed(
  column: CrudChoices["columns"][number],
  side: "left" | "right"
) {
  column.fixed = column.fixed === side ? false : side;
  apply();
}
watch(visible, async open => {
  if (!open) {
    sortable?.destroy();
    sortable = undefined;
    return;
  }
  load();
  await nextTick();
  if (!listEl.value) return;
  sortable = Sortable.create(listEl.value, {
    handle: ".column-drag",
    animation: 150,
    onEnd: ({ oldIndex, newIndex }) => {
      if (oldIndex == null || newIndex == null || oldIndex === newIndex) return;
      const columns = [...draft.value.columns];
      const [moved] = columns.splice(oldIndex, 1);
      columns.splice(newIndex, 0, moved);
      draft.value.columns = columns;
      apply();
    }
  });
});
</script>
<template>
  <el-popover
    v-model:visible="visible"
    placement="bottom-end"
    trigger="click"
    :width="260"
    popper-class="crud-column-settings"
  >
    <template #reference>
      <button
        type="button"
        class="crud-addon"
        :aria-label="t('crud.columns')"
        :title="t('crud.columns')"
        :disabled="disabled"
      >
        <component :is="SettingIcon" class="crud-addon-icon" />
      </button>
    </template>
    <div class="column-settings">
      <div class="column-head">
        <el-checkbox
          :model-value="allChecked"
          :indeterminate="!allChecked && checked > 0"
          @change="toggleAll"
          >{{
            t("crud.columnsShown", {
              count: checked,
              total: draft.columns.length
            })
          }}</el-checkbox
        >
        <el-button link type="primary" @click="reset">{{
          t("crud.reset")
        }}</el-button>
      </div>
      <el-scrollbar max-height="360px">
        <div ref="listEl">
          <div
            v-for="column in draft.columns"
            :key="column.field"
            class="column-item"
          >
            <component :is="DragIcon" class="column-drag" />
            <el-checkbox
              v-model="column.visible"
              class="column-label"
              @change="apply"
            >
              <span :title="label(column.field)">{{
                label(column.field)
              }}</span>
            </el-checkbox>
            <el-tooltip
              v-for="side in ['left', 'right'] as const"
              :key="side"
              :content="pinLabel(column.field, side)"
              placement="top"
            >
              <button
                type="button"
                class="column-pin"
                :class="{ 'pin-right': side === 'right' }"
                :aria-label="pinLabel(column.field, side)"
                :aria-pressed="column.fixed === side"
                @click="toggleFixed(column, side)"
              >
                <component :is="column.fixed === side ? PinnedIcon : PinIcon" />
              </button>
            </el-tooltip>
          </div>
        </div>
      </el-scrollbar>
      <p class="column-tip">{{ t("crud.columnsTip") }}</p>
    </div>
  </el-popover>
</template>
<style scoped>
.column-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 6px;
  margin-bottom: 6px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.column-item {
  display: flex;
  gap: 6px;
  align-items: center;
  height: 32px;
  padding: 0 4px;
  border-radius: 4px;
}

.column-item:hover {
  background: var(--el-fill-color-light);
}

.column-drag {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  color: var(--el-text-color-placeholder);
  cursor: move;
}

.column-label {
  flex: 1;
  min-width: 0;
  margin-right: 0;
}

.column-label :deep(.el-checkbox__label) {
  overflow: hidden;
  text-overflow: ellipsis;
}

.column-pin {
  display: grid;
  flex: none;
  place-items: center;
  width: 22px;
  height: 24px;
  padding: 0;
  color: var(--el-text-color-regular);
  cursor: pointer;
  background: transparent;
  border: none;
}

.column-pin.pin-right svg {
  transform: scaleX(-1);
}

.column-pin:hover,
.column-pin[aria-pressed="true"] {
  color: var(--el-color-primary);
}

.column-tip {
  margin: 8px 0 0;
  font-size: 12px;
  line-height: 1.5;
  color: var(--el-text-color-secondary);
}
</style>
