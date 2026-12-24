<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import MoreIcon from "~icons/ri/more-fill";
import { hasPerms } from "@/utils/auth";
import CrudRowMenu from "./CrudRowMenu.vue";
import { splitRowActions } from "./row-actions.mjs";
import type { CrudRowAction } from "./types";
const props = defineProps<{
  actions: CrudRowAction[];
  disabled: boolean;
  compact: boolean;
  scrollHost?: HTMLElement;
  size: "small" | "default" | "large";
}>();
const { t } = useI18n();
const groups = computed(() =>
  splitRowActions(props.actions, props.compact, hasPerms)
);
function run(action: CrudRowAction) {
  if (
    !props.disabled &&
    !action.disabled &&
    (action.permission === undefined || hasPerms(action.permission))
  )
    return action.onClick();
}
function activate(event: MouseEvent, action: CrudRowAction) {
  if (action.href) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
  }
  return run(action);
}
</script>
<template>
  <div
    v-if="groups.inline.length || groups.more.length"
    class="row-actions"
    :class="{
      single: groups.inline.length < 2,
      paired: !groups.more.length && groups.inline.length === 2
    }"
    @click.stop
  >
    <el-button
      v-for="action in groups.inline"
      :key="action.key"
      :tag="action.href ? 'a' : 'button'"
      :href="!disabled && !action.disabled ? action.href : undefined"
      class="direct"
      type="primary"
      link
      :size="size"
      :disabled="disabled || action.disabled"
      :title="action.label"
      @click="activate($event, action)"
    >
      <span>{{ action.label }}</span>
    </el-button>
    <div v-if="groups.more.length" class="more">
      <CrudRowMenu :scroll-host="scrollHost" :disabled="disabled">
        <el-button
          link
          type="primary"
          :disabled="disabled"
          :aria-label="t('crud.moreActions')"
          :title="t('crud.moreActions')"
        >
          <MoreIcon aria-hidden="true" />
        </el-button>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              v-for="(action, i) in groups.more"
              :key="action.key"
              :disabled="disabled || action.disabled"
              :divided="action.danger && i > 0 && !groups.more[i - 1].danger"
              @click="run(action)"
            >
              <span
                :class="{
                  danger: action.danger && !action.disabled && !disabled
                }"
                >{{ action.label }}</span
              >
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </CrudRowMenu>
    </div>
  </div>
</template>
<style scoped>
.row-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr)) 24px;
  column-gap: 0;
  align-items: center;
  width: 100%;
  min-width: 0;
}

.paired {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 4px;
}

.row-actions :deep(button:focus-visible) {
  outline: 2px solid var(--el-color-primary);
  outline-offset: -2px;
}

.direct.el-button {
  justify-content: flex-start;
  width: 100%;
  min-width: 0;
  padding: 0;
  margin: 0;
}

.direct :deep(span) {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.single .direct {
  grid-column: 1/3;
}

.single .direct:only-child {
  grid-column: 1/-1;
}

.more {
  display: flex;
  grid-column: 3;
  justify-content: flex-end;
}

.more .el-button {
  width: 24px;
  height: 24px;
  padding: 0;
  font-size: 18px;
}

.danger {
  color: var(--el-color-danger);
}
</style>
