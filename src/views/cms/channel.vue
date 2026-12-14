<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import { ENUMS } from "@/api/constants";
import CrudPage from "@/components/Crud/CrudPage.vue";
import { defaultCell } from "@/components/Crud/model.mjs";
import type { CrudCell, CrudPort, CrudRecord } from "@/components/Crud/types";
import { generatedCrud } from "@/platform/generated-crud";
import { onSessionReset } from "@/platform/lifecycle";
import { useCmsPort } from "./catalog";
import {
  loadSites,
  siteQuery,
  validateChannel,
  type SiteOption
} from "./channels";
import ChannelParent from "./ChannelParent.vue";
defineOptions({ name: "CmsChannel" });
const { t, locale } = useI18n();
const router = useRouter();
const sitePath = "/cms/site";
const canManageSites = router
  .getRoutes()
  .some(route => route.path === sitePath);
const generated = generatedCrud("cmsChannel");
const source = useCmsPort(generated.port, "channel", validateChannel);
const types = ENUMS["components.schemas.CmsChannelAddData.properties.type"];
const page = ref<InstanceType<typeof CrudPage>>();
const sites = shallowRef<SiteOption[]>([]);
const siteId = ref("");
const site = computed(() => sites.value.find(s => s.id === siteId.value));
const loading = ref(true),
  failed = ref(false);
let request: AbortController | undefined;
function reset() {
  request?.abort();
  siteId.value = "";
  sites.value = [];
}
async function load() {
  reset();
  const controller = (request = new AbortController());
  loading.value = true;
  failed.value = false;
  try {
    const result = await loadSites(controller.signal);
    if (controller.signal.aborted) return;
    sites.value = result;
    siteId.value = result[0]?.id ?? "";
  } catch {
    if (!controller.signal.aborted) failed.value = true;
  } finally {
    if (!controller.signal.aborted) loading.value = false;
  }
}
const stop = onSessionReset(reset);
onMounted(load);
onBeforeUnmount(() => {
  stop();
  reset();
});

// 端口和栏目缓存随站点一起更换，旧请求不会把结果填回新站点。
const scope = computed(() => {
  const id = siteId.value;
  const rows = shallowRef<CrudRecord[]>([]);
  const names = computed(
    () =>
      new Map(rows.value.map(row => [row.id, defaultCell(row, "name").display]))
  );
  let sequence = 0,
    dirty = false;
  async function invalidate<T>(write: Promise<T>) {
    const result = await write;
    dirty = true;
    sequence++;
    return result;
  }
  async function tree(signal: AbortSignal) {
    const current = ++sequence;
    const { data } = await api.cmsChannelTree(
      { body: { siteId: id } },
      { signal }
    );
    if (!signal.aborted && current === sequence) {
      rows.value = data.list;
      dirty = false;
    }
    return data.list;
  }
  const port: CrudPort = {
    ...source,
    tree,
    create: (values, context) => invalidate(source.create!(values, context)),
    update: (identity, values, context) =>
      invalidate(source.update!(identity, values, context)),
    remove: (ids, context) => invalidate(source.remove!(ids, context)),
    async list(query, signal) {
      // 写入后停留在筛选结果时，仅刷新一次上级候选，避免翻页重复下载整树。
      if (dirty) await tree(signal);
      return source.list(siteQuery(query, id), signal);
    }
  };
  function cell(row: CrudRecord, field: string): CrudCell {
    const result = defaultCell(row, field) as CrudCell;
    if (result.state !== "visible" && result.state !== "readonly")
      return result;
    if (field === "siteId") return { ...result, display: site.value?.label };
    if (field === "parentId")
      return {
        ...result,
        display: result.display
          ? (names.value.get(result.display) ?? result.display)
          : t("cms.channel.root")
      };
    if (field === "type" && result.display)
      return { ...result, display: t("cms.channel." + result.display) };
    return result;
  }
  return { port, cell, rows };
});
function showFormField(field: string, values: CrudRecord, record?: CrudRecord) {
  return field !== "linkUrl" || (values.type ?? record?.type) === "external";
}
function changeType(values: CrudRecord, value: unknown) {
  values.type = value;
  if (value !== "external" && Object.hasOwn(values, "linkUrl"))
    values.linkUrl = null;
}
</script>

<template>
  <CrudPage
    v-if="site"
    :key="site.id"
    ref="page"
    page-key="cms:channel"
    :permissions="generated.permissions"
    :port="scope.port"
    :cell="scope.cell"
    :show-form-field="showFormField"
    :record-label="t('cms.channel.record')"
    :row-actions-width="locale.startsWith('en') ? 330 : 276"
    :add-defaults="{ siteId: site.id, parentId: null, type: 'list', sort: 0 }"
    collapse-tree
  >
    <template #query-before>
      <el-select
        v-model="siteId"
        class="channel-site"
        filterable
        :aria-label="t('cms.channel.chooseSite')"
      >
        <template #prefix>{{ t("cms.channel.site") }}</template>
        <el-option
          v-for="option in sites"
          :key="option.id"
          :value="option.id"
          :label="option.label"
        />
      </el-select>
    </template>
    <template #row-actions-extra="{ row, disabled }">
      <el-button
        v-perm="generated.permissions.create"
        link
        type="primary"
        :disabled="disabled"
        @click="page?.create({ parentId: row.id })"
        >{{ t("cms.channel.addChild") }}</el-button
      >
    </template>
    <template #form-siteId>{{ site.label }}</template>
    <template #form-parentId="{ values, record, disabled }">
      <ChannelParent
        :rows="scope.rows.value"
        :current="record?.id"
        :disabled="disabled"
        :model-value="values.parentId"
        @update:model-value="values.parentId = $event"
      />
    </template>
    <template #form-type="{ values, disabled }">
      <el-radio-group
        :model-value="values.type as string"
        :disabled="disabled"
        :aria-label="t('cms.channel.type')"
        @update:model-value="changeType(values, $event)"
      >
        <el-radio-button v-for="item in types" :key="item" :value="item">{{
          t("cms.channel." + item)
        }}</el-radio-button>
      </el-radio-group>
    </template>
    <template #form-slug="{ values, disabled }">
      <el-input
        :model-value="values.slug as string"
        :disabled="disabled"
        maxlength="100"
        :placeholder="t('cms.channel.slugHint')"
        :aria-label="t('cms.channel.slug')"
        @update:model-value="values.slug = $event"
      />
    </template>
    <template #form-linkUrl="{ values, disabled }">
      <el-input
        :model-value="values.linkUrl as string"
        :disabled="disabled"
        maxlength="2048"
        placeholder="https://"
        :aria-label="t('cms.channel.linkUrl')"
        @update:model-value="values.linkUrl = $event"
      />
    </template>
  </CrudPage>
  <el-card v-else v-loading="loading" class="page-panel" shadow="never">
    <el-empty
      v-if="!loading"
      :description="t(failed ? 'cms.channel.loadError' : 'cms.channel.empty')"
    >
      <el-button
        v-if="!failed && canManageSites"
        type="primary"
        @click="router.push(sitePath)"
        >{{ t("cms.channel.goToSites") }}</el-button
      >
      <el-button @click="load">{{ t("cms.retry") }}</el-button>
    </el-empty>
  </el-card>
</template>
<style scoped>
.channel-site {
  width: 240px;
  max-width: 100%;
}
</style>
