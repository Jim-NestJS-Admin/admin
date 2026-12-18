<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { permission } from "@/platform/system/resources";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { useRequestScope } from "@/platform/useRequestScope";
import { useTaskRefresh } from "./refresh";
import { useUserStoreHook } from "@/store/modules/user";
import Runs from "./run.vue";
const user = useUserStoreHook();
const { t } = useI18n();
const metrics = [
  "queued",
  "running",
  "succeeded",
  "failed",
  "skipped"
] as const;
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
    <el-alert v-if="error" type="error" :title="error" :closable="false">
      <el-button link type="primary" @click="load">{{
        t("crud.reload")
      }}</el-button>
    </el-alert>
    <section class="page-panel queue-metrics">
      <dl>
        <div v-for="key in metrics" :key="key" :class="key">
          <dt>{{ t("scheduler." + key) }}</dt>
          <dd>{{ error ? "—" : (stats?.[key] ?? "—") }}</dd>
        </div>
      </dl>
    </section>
    <Runs v-if="user.permissions.includes(permission('taskRunPage'))" />
  </div>
</template>
<style scoped lang="scss">
.queue-metrics {
  margin-bottom: 8px;
  container-type: inline-size;

  dl {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    row-gap: 14px;
    padding: 14px 0;
    margin: 0;
  }

  dl > div {
    padding-inline: 16px;
  }

  dl > div + div {
    border-inline-start: 1px solid var(--el-border-color-lighter);
  }

  dt {
    display: flex;
    gap: 7px;
    align-items: center;
    font-size: 13px;
    line-height: 1.5;
    color: var(--el-text-color-regular);
  }

  dt::before {
    flex: none;
    width: 7px;
    height: 7px;
    content: "";
    background: var(--status-color, var(--el-text-color-placeholder));
    border-radius: 50%;
  }

  dd {
    margin: 4px 0 0;
    font-size: 22px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    line-height: 1.25;
    color: var(--el-text-color-primary);
    overflow-wrap: anywhere;
  }

  .queued {
    --status-color: var(--el-color-warning);
  }

  .running {
    --status-color: var(--el-color-primary);
  }

  .succeeded {
    --status-color: var(--el-color-success);
  }

  .failed {
    --status-color: var(--el-color-danger);
  }
}

@container (width < 600px) {
  .queue-metrics {
    dl {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    dl > div {
      padding-inline: 10px;
    }

    dl > div:nth-child(4) {
      border-inline-start: 0;
    }

    dt {
      gap: 4px;
      font-size: 12px;
      overflow-wrap: anywhere;
    }

    dd {
      font-size: 18px;
    }
  }
}
</style>
