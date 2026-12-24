<script setup lang="ts">
import { computed, onBeforeUnmount, ref, shallowRef, watch } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import CrudPage from "@/components/Crud/CrudPage.vue";
import { useUserStoreHook } from "@/store/modules/user";
import { onSessionReset } from "@/platform/lifecycle";
import { hasPerms } from "@/utils/auth";
import {
  describeResource,
  findTarget,
  resourcePage,
  type Resource
} from "./adapter";
import { readPluginView, type View } from "./view-sandbox";

const route = useRoute();
const { t } = useI18n();
const user = useUserStoreHook();
const target = computed(() => {
  const selected = findTarget(user.menus, route.path);
  return selected && hasPerms(selected.permission) ? selected : undefined;
});
const schema = shallowRef<Resource>();
const view = shallowRef<View>();
const loading = ref(false);
const running = ref(false);
const failed = ref(false);
const invalidView = ref(false);
const page = computed(() =>
  target.value && schema.value
    ? resourcePage(target.value, schema.value, view.value?.columns)
    : undefined
);
let scope: AbortController | undefined;
function clear() {
  scope?.abort();
  scope = undefined;
  schema.value = undefined;
  view.value = undefined;
  failed.value = false;
  invalidView.value = false;
  running.value = false;
  loading.value = false;
}
const stop = onSessionReset(clear);
onBeforeUnmount(() => {
  stop();
  clear();
});
async function reload() {
  clear();
  if (!target.value) return;
  const req = new AbortController();
  scope = req;
  loading.value = true;
  try {
    const data = await describeResource(target.value, req.signal);
    if (!req.signal.aborted) schema.value = data;
  } catch {
    if (!req.signal.aborted) failed.value = true;
  } finally {
    if (!req.signal.aborted) loading.value = false;
  }
}
watch(
  [
    target,
    () => user.organizationId,
    () => user.userId,
    () => user.tenant?.id,
    () => user.permissions.join(",")
  ],
  reload,
  { immediate: true }
);
async function toggle() {
  if (view.value) {
    view.value = undefined;
    return;
  }
  const request = scope;
  if (!request || !schema.value?.page || running.value) return;
  running.value = true;
  invalidView.value = false;
  try {
    const result = await readPluginView(schema.value, request.signal);
    if (!request.signal.aborted) view.value = result;
  } catch {
    if (!request.signal.aborted) invalidView.value = true;
  } finally {
    if (!request.signal.aborted) running.value = false;
  }
}
</script>
<template>
  <section class="plugin-resource">
    <el-alert
      v-if="!target"
      :title="t('pageStatus.denied')"
      type="warning"
      :closable="false"
    />
    <el-skeleton v-else-if="loading" animated :rows="4" />
    <template v-else-if="failed || !schema || !page">
      <el-alert
        :title="t('pluginManager.schemaError')"
        type="warning"
        :closable="false"
      />
      <el-button @click="reload">{{ t("crud.refresh") }}</el-button>
    </template>
    <template v-else>
      <header>
        <div>
          <h2>{{ view?.title || schema.title }}</h2>
          <p v-if="view?.description">{{ view.description }}</p>
        </div>
        <el-button v-if="schema.page" :loading="running" @click="toggle">{{
          t(view ? "pluginManager.standard" : "pluginManager.useCustom")
        }}</el-button>
      </header>
      <el-alert
        v-if="invalidView"
        type="warning"
        :closable="false"
        :title="t('pluginManager.invalidView')"
      />
      <CrudPage :key="page.pageKey + Boolean(view)" v-bind="page" />
    </template>
  </section>
</template>
<style scoped>
.plugin-resource {
  min-width: 0;
}

header {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  padding: 0 0 12px;
  overflow-wrap: anywhere;
}

h2 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

p {
  margin: 5px 0 0;
  font-size: 14px;
  color: var(--el-text-color-regular);
}

.el-alert {
  margin-bottom: 12px;
}
</style>
