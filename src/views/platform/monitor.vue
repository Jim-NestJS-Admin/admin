<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { useRequestScope } from "../workflow/model";
import Refresh from "~icons/ri/refresh-line";
const { t, locale } = useI18n();
const { busy, error, run } = useRequestScope();
const data = ref<components["schemas"]["RuntimeSnapshot"]>();
const dependencies = ["database", "redis"] as const;
function refresh() {
  return run(async signal => {
    const response = await api.platformMonitorInfo({}, { signal });
    if (!signal.aborted) data.value = response.data;
  });
}
onMounted(refresh);
function memory(bytes: number) {
  return (
    (bytes / 1048576).toLocaleString(locale.value, {
      maximumFractionDigits: 1
    }) + " MiB"
  );
}
const runtime = computed(() => {
  const seconds = data.value?.uptimeSeconds ?? 0;
  return t("runtimeMonitor.duration", {
    hours: Math.floor(seconds / 3600),
    minutes: Math.floor(seconds / 60) % 60,
    seconds: seconds % 60
  });
});
</script>
<template>
  <section class="page-panel runtime-monitor" :aria-busy="busy">
    <header>
      <div>
        <h2>{{ t("runtimeMonitor.title") }}</h2>
        <p>{{ t("runtimeMonitor.note") }}</p>
      </div>
      <el-button :loading="busy" :icon="Refresh" @click="refresh">{{
        t("runtimeMonitor.refresh")
      }}</el-button>
    </header>
    <el-alert v-if="error" type="error" :title="error" :closable="false" />
    <el-skeleton v-else-if="!data" :rows="3" animated />
    <template v-else>
      <dl class="metrics">
        <div>
          <dt>{{ t("runtimeMonitor.uptime") }}</dt>
          <dd>{{ runtime }}</dd>
        </div>
        <div>
          <dt>{{ t("runtimeMonitor.rss") }}</dt>
          <dd>{{ memory(data.rssBytes) }}</dd>
        </div>
        <div>
          <dt>{{ t("runtimeMonitor.heap") }}</dt>
          <dd>
            {{ memory(data.heapUsedBytes) }} / {{ memory(data.heapTotalBytes) }}
          </dd>
        </div>
      </dl>
      <h3>{{ t("runtimeMonitor.dependencies") }}</h3>
      <ul aria-live="polite">
        <li v-for="name in dependencies" :key="name">
          <span>{{ t("runtimeMonitor." + name) }}</span>
          <el-tag :type="data[name] ? 'success' : 'danger'" effect="light">{{
            t(
              data[name]
                ? "runtimeMonitor.healthy"
                : "runtimeMonitor.unavailable"
            )
          }}</el-tag>
        </li>
      </ul>
      <footer>
        {{
          t("runtimeMonitor.sample", {
            time: new Date(data.sampledAt).toLocaleString(locale),
            duration: data.elapsedMs
          })
        }}
      </footer>
    </template>
  </section>
</template>
<style scoped lang="scss">
.runtime-monitor {
  padding: clamp(16px, 3vw, 28px);
  color: var(--el-text-color-primary);

  header,
  li {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    justify-content: space-between;
  }

  header {
    margin-bottom: 24px;
  }

  h2,
  h3,
  p,
  dl,
  dd,
  ul {
    margin: 0;
  }

  h2 {
    font-size: 18px;
  }

  h3 {
    margin-top: 24px;
    font-size: 15px;
  }

  p,
  footer,
  dt {
    font-size: 13px;
    color: var(--el-text-color-secondary);
  }

  p {
    margin-top: 6px;
  }

  .metrics {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(230px, 100%), 1fr));
    gap: 12px;
  }

  .metrics > div {
    padding: 16px;
    background: var(--el-fill-color-lighter);
    border-radius: var(--el-border-radius-base);
  }

  dd {
    margin-top: 8px;
    font-size: 18px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  ul {
    padding: 0;
  }

  li {
    padding: 14px 0;
    border-bottom: 1px solid var(--el-border-color-lighter);
  }

  footer {
    margin-top: 16px;
  }
}
</style>
