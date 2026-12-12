<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { permission } from "@/platform/system/resources";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { useRequestScope } from "../workflow/model";
import { useTaskRefresh } from "./refresh";
import { useUserStoreHook } from "@/store/modules/user";
const user = useUserStoreHook();
import Runs from "./run.vue";
const { t } = useI18n();
const stats = ref<components["schemas"]["QueueStats"]>();
const { run, error } = useRequestScope();
function load() {
  return run(async signal => {
    const data = (await api.taskRunStats({}, { signal })).data;
    if (!signal.aborted) stats.value = data;
  });
}
onMounted(load);
useTaskRefresh(load);
</script>
<template>
  <div>
    <el-alert v-if="error" :title="error" type="error" />
    <section class="queue-metrics">
      <el-statistic
        v-for="k in [
          'queued',
          'running',
          'succeeded',
          'failed',
          'skipped'
        ] as const"
        :key="k"
        :value="stats?.[k] ?? 0"
        :title="t('scheduler.' + k)"
      />
    </section>
    <Runs v-if="user.permissions.includes(permission('taskRunPage'))" />
  </div>
</template>
<style scoped>
.queue-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(105px, 1fr));
  gap: 16px;
  padding: 16px 20px;
  margin-bottom: 8px;
  background: var(--el-bg-color);
  border-radius: 4px;
}
</style>
