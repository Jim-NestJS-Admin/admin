<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import type { DropdownInstance } from "element-plus";
import { useIntersectionObserver } from "@vueuse/core";

const props = defineProps<{ scrollHost?: HTMLElement; disabled: boolean }>();
const dropdown = ref<DropdownInstance>();
let stop: (() => void) | undefined;

// 菜单挂在表格外。行滚出可视区域或虚拟列表复用行时，避免操作指向原记录。
function onVisibleChange(open: boolean) {
  stop?.();
  if (open && props.scrollHost) {
    stop = useIntersectionObserver(
      dropdown,
      ([entry]) => {
        if (entry && !entry.isIntersecting) dropdown.value?.handleClose();
      },
      { root: props.scrollHost }
    ).stop;
  }
}
onBeforeUnmount(() => stop?.());
</script>

<template>
  <el-dropdown
    ref="dropdown"
    trigger="click"
    placement="bottom-end"
    :persistent="false"
    :hide-timeout="0"
    :disabled="disabled"
    @visible-change="onVisibleChange"
  >
    <slot />
    <template #dropdown><slot name="dropdown" /></template>
  </el-dropdown>
</template>
