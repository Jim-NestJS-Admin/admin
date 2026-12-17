<script lang="ts">
import { createSharedComposable, useNow } from "@vueuse/core";

// 待办列表和详情共用时钟，最后一个标签卸载后自动停止。
const useDeadlineClock = createSharedComposable(() =>
  useNow({ interval: 30000 })
);
</script>
<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
const props = defineProps<{ value?: unknown }>();
const { t, locale } = useI18n();
const now = useDeadlineClock();
const due = computed(() =>
  typeof props.value === "string" ? Date.parse(props.value) : NaN
);
const state = computed(() =>
  due.value <= now.value.getTime()
    ? "overdue"
    : due.value - now.value.getTime() <= 1800000
      ? "dueSoon"
      : "dueAt"
);
</script>
<template>
  <el-tag
    v-if="Number.isFinite(due)"
    size="small"
    :type="
      state === 'overdue' ? 'danger' : state === 'dueSoon' ? 'warning' : 'info'
    "
    >{{ t("workflow." + state) }} ·
    {{
      new Date(due).toLocaleString(locale, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    }}</el-tag
  ><span v-else>—</span>
</template>
