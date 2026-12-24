<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed, watch } from "vue";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { useUserStoreHook } from "@/store/modules/user";
import { hasPerms } from "@/utils/auth";
import { RequestFailure } from "@/utils/http";
import { onSessionReset } from "@/platform/lifecycle";
import type { components } from "@/api/schema";
import { useRequestScope } from "@/platform/useRequestScope";
import Refresh from "~icons/ri/refresh-line";
const { t, locale } = useI18n();
const user = useUserStoreHook();
const allowed = computed(
  () =>
    user.tenant?.platform === true &&
    hasPerms(permission("platformMonitorInfo"))
);
const { busy, error, run, reset } = useRequestScope();
const data = ref<components["schemas"]["RuntimeSnapshot"]>();
const dependencies = ["database", "redis"] as const;
// 会话切换时即使页面被缓存，也不沿用上一身份的运行快照。
onBeforeUnmount(
  onSessionReset(() => {
    data.value = undefined;
  })
);
watch(
  [allowed, () => user.userId, () => user.organizationId],
  () => {
    reset();
    data.value = undefined;
  },
  { flush: "sync" }
);
function refresh() {
  if (!allowed.value) return;
  return run(async signal => {
    data.value = undefined;
    try {
      const response = await api.platformMonitorInfo({}, { signal });
      if (!signal.aborted) data.value = response.data;
    } catch (reason) {
      throw new Error(
        reason instanceof RequestFailure && reason.failure.status === 403
          ? "pageStatus.denied"
          : "runtimeMonitor.failed",
        { cause: reason }
      );
    }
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
      <el-button
        v-if="allowed"
        :loading="busy"
        :icon="Refresh"
        @click="refresh"
        >{{ t("runtimeMonitor.refresh") }}</el-button
      >
    </header>
    <el-alert
      v-if="!allowed"
      type="warning"
      :title="t('pageStatus.denied')"
      :closable="false"
    />
    <el-alert
      v-else-if="error"
      type="error"
      :title="t(error)"
      :closable="false"
    />
    <el-skeleton v-else-if="busy" :rows="3" animated />
    <el-alert
      v-else-if="!data"
      type="info"
      :title="t('runtimeMonitor.cleared')"
      :closable="false"
    />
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
      <h3>{{ t("runtimeMonitor.services") }}</h3>
      <p>{{ t("runtimeMonitor.routeNote") }}</p>
      <p v-if="!data.services?.length">{{ t("runtimeMonitor.noServices") }}</p>
      <ul v-else class="service-list">
        <li v-for="service in data.services" :key="service.name">
          <div>
            <strong>{{ service.name }}</strong>
            <p>
              {{
                t("runtimeMonitor.version", {
                  version: service.version,
                  contract: service.contract
                })
              }}
            </p>
          </div>
          <div>
            <el-tag :type="service.fallback ? 'warning' : 'info'">
              {{
                service.fallback
                  ? service.mode === "remote"
                    ? t("runtimeMonitor.retained", { target: service.active })
                    : t("runtimeMonitor.fallback")
                  : service.mode === "remote"
                    ? t("runtimeMonitor.remote", { target: service.active })
                    : t("runtimeMonitor.local")
              }}
            </el-tag>
            <p>
              {{
                t("runtimeMonitor.calls", {
                  count: service.calls,
                  active: service.inFlight
                })
              }}
            </p>
          </div>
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

  .service-list li > div {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .service-list .el-tag {
    height: auto;
    min-height: 24px;
    white-space: normal;
  }

  footer {
    margin-top: 16px;
  }
}
</style>
