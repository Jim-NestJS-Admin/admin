<script setup lang="ts">
import { computed, onBeforeUnmount, ref, defineAsyncComponent } from "vue";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { onSessionReset } from "@/platform/lifecycle";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
import ModuleState from "./ModuleState.vue";
import ModulesIcon from "~icons/ri/apps-2-line";
import { requestMessage } from "./request";
const PluginGraph = defineAsyncComponent(() => import("./PluginGraph.vue"));
const view = ref("list");
type Plugin = components["schemas"]["PluginSummary"];
const { t } = useI18n();
const visible = ref(false),
  loading = ref(false),
  error = ref(""),
  keyword = ref("");
const modules = ref<Plugin[]>([]);
const shown = computed(() =>
  modules.value.filter(m =>
    [m.id, m.title, ...m.permissions, ...m.dictionaries]
      .join(" ")
      .toLowerCase()
      .includes(keyword.value.trim().toLowerCase())
  )
);
let request: AbortController | undefined;
function clear() {
  request?.abort();
  keyword.value = "";
  view.value = "list";
  error.value = "";
  modules.value = [];
  visible.value = false;
}
const stop = onSessionReset(clear);
onBeforeUnmount(() => {
  stop();
  clear();
});
async function load() {
  request?.abort();
  const pending = new AbortController();
  request = pending;
  loading.value = true;
  error.value = "";
  try {
    const result = await api.devCodegenPlugins({}, { signal: pending.signal });
    if (!pending.signal.aborted) modules.value = result.data;
  } catch (reason) {
    if (!pending.signal.aborted) error.value = requestMessage(reason, t);
  } finally {
    if (!pending.signal.aborted) loading.value = false;
  }
}
const fields = ["requires", "optional", "dictionaries", "permissions"] as const;
</script>

<template>
  <el-button :icon="useRenderIcon(ModulesIcon)" @click="visible = true">{{
    t("plugins.title")
  }}</el-button>
  <el-drawer
    v-model="visible"
    append-to-body
    :title="t('plugins.title')"
    size="min(620px, 100vw)"
    @open="load"
    @close="clear"
  >
    <section class="plugin-panel">
      <el-radio-group v-model="view" :aria-label="t('plugins.title')">
        <el-radio-button value="list">{{ t("plugins.list") }}</el-radio-button>
        <el-radio-button value="graph">{{
          t("plugins.graph")
        }}</el-radio-button>
      </el-radio-group>
      <div class="plugin-tools">
        <el-input
          v-model="keyword"
          :aria-label="t('plugins.search')"
          :placeholder="t('plugins.search')"
          clearable
        />
        <el-button :loading="loading" @click="load">{{
          t("crud.reload")
        }}</el-button>
      </div>
      <el-alert v-if="error" type="error" :title="error" :closable="false" />
      <el-empty
        v-else-if="!loading && !shown.length"
        :description="t(keyword ? 'plugins.noMatch' : 'plugins.empty')"
      />
      <PluginGraph
        v-else-if="view === 'graph'"
        :modules="modules"
        :shown="shown"
      />
      <el-collapse v-else>
        <el-collapse-item v-for="item in shown" :key="item.id" :name="item.id">
          <template #title>
            <span class="plugin-heading"
              ><span
                ><strong>{{ item.title }}</strong
                ><small>{{ item.id }}</small>
                <el-tag
                  v-if="
                    item.declaration &&
                    item.declaration !==
                      (item.state === 'degraded' ? 'enabled' : item.state)
                  "
                  type="warning"
                  size="small"
                  >{{
                    t("plugins.waiting", {
                      state: t("plugins.target." + item.declaration)
                    })
                  }}</el-tag
                ></span
              >
              <el-tag
                :type="
                  item.state === 'enabled'
                    ? 'success'
                    : ['stale', 'incomplete', 'degraded'].includes(item.state)
                      ? 'warning'
                      : 'info'
                "
                effect="light"
                >{{ t("plugins." + item.state) }}</el-tag
              >
            </span>
          </template>
          <div
            v-if="item.missing.length && item.state === 'degraded'"
            class="plugin-warning"
          >
            {{ t("plugins.unavailable", { names: item.missing.join(", ") }) }}
            <div v-if="item.blocked.length">
              {{ t("plugins.blocked", { names: item.blocked.join(", ") }) }}
            </div>
          </div>
          <p v-else class="plugin-note">
            {{ t("plugins.help." + item.state) }}
          </p>
          <ModuleState
            v-if="item.source"
            :key="item.id + item.declaration"
            :item="item"
            @saved="load"
          />
          <dl>
            <dt>{{ t("plugins.path") }}</dt>
            <dd>{{ item.path || "—" }}</dd>
            <template v-for="field in fields" :key="field">
              <dt>{{ t("plugins." + field) }}</dt>
              <dd>
                <span
                  v-for="value in item[field]"
                  :key="value"
                  :class="{
                    blocked:
                      item.blocked.includes(value) ||
                      item.missing.includes(value)
                  }"
                  >{{ value }}</span
                >{{ item[field].length ? "" : "—" }}
              </dd>
            </template>
          </dl>
        </el-collapse-item>
      </el-collapse>
      <p class="plugin-note">{{ t("plugins.hint") }}</p>
    </section>
  </el-drawer>
</template>
<style scoped>
.plugin-panel {
  display: grid;
  gap: 16px;
  min-width: 0;
  overflow-wrap: anywhere;
}

.plugin-tools,
.plugin-heading {
  display: flex;
  gap: 12px;
  align-items: center;
}

.plugin-heading {
  flex: 1;
  justify-content: space-between;
  min-width: 0;
  padding: 10px 8px 10px 0;
  line-height: 1.6;
  text-align: left;
}

.plugin-panel :deep(.el-collapse-item__header) {
  height: auto;
}

.plugin-heading small {
  display: block;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.plugin-note {
  font-size: 13px;
  line-height: 1.65;
  color: var(--el-text-color-regular);
}

.plugin-warning {
  padding: 8px 12px;
  color: var(--el-text-color-primary);
  background: var(--el-color-warning-light-9);
  border-left: 3px solid var(--el-color-warning);
}

dl {
  display: grid;
  grid-template-columns: minmax(68px, 24%) 1fr;
  gap: 10px;
  margin-top: 16px;
}

dt {
  color: var(--el-text-color-secondary);
}

dd {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
}

dd span {
  padding: 0 6px;
  font-size: 12px;
  background: var(--el-fill-color-light);
  border-radius: 4px;
}

.blocked {
  color: var(--el-color-danger);
  background: var(--el-color-danger-light-9);
}
</style>
