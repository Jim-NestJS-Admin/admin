<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessageBox, ElMessage } from "element-plus";
import CirclePlus from "~icons/ri/add-circle-line";
import Refresh from "~icons/ri/refresh-line";
import CrudPage from "@/components/Crud/CrudPage.vue";
import type { CrudPort, CrudRecord } from "@/components/Crud/types";
import SiteMenu from "./SiteMenu.vue";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { hasPerms } from "@/utils/auth";
import { onSessionReset } from "@/platform/lifecycle";
import {
  loadAll,
  mutation,
  showFailure,
  fetchLibrary,
  type Cms
} from "./content";
import ContentEditor from "./ContentEditor.vue";
import ContentSettings from "./ContentSettings.vue";
defineOptions({ name: "CmsContent" });
const { t } = useI18n();
const sites = ref<Cms["CmsSiteRow"][]>([]),
  siteId = ref(""),
  lang = ref(""),
  channels = ref<Cms["CmsChannelRow"][]>([]);
const site = computed(() => sites.value.find(s => s.id === siteId.value));
const menuDirty = ref(false);
async function leaveMenu() {
  if (!menuDirty.value) return true;
  return !!(await ElMessageBox.confirm(t("studio.discard")).catch(() => false));
}
async function switchSite(id: string) {
  if (id === siteId.value || !(await leaveMenu())) return;
  siteId.value = id;
  selectSite();
}
const tab = ref("items"),
  channel = ref(""),
  typeId = ref(""),
  filter = ref<Cms["CmsContentQuery"]["filter"]>();
const table = ref<InstanceType<typeof CrudPage>>();
const library = ref<Cms["CmsLibrary"]>({ types: [], media: [], mediaTotal: 0 });
const loading = ref(false),
  failed = ref(false),
  editor = ref<InstanceType<typeof ContentEditor>>();
function present(item: Cms["CmsEntry"]) {
  const translation = item.editions.find(e => e.locale === lang.value);
  return {
    ...item,
    translation,
    headline:
      translation?.title ??
      item.editions.find(e => e.locale === site.value?.defaultLocale)?.title ??
      item.editions[0]?.title,
    model: library.value.types.find(c => c.id === item.typeId)?.name,
    channel: channels.value.find(c => c.id === item.channelId)?.name
  };
}
type EntryRow = ReturnType<typeof present>;
const entry = (row: CrudRecord) => row as EntryRow;
const port: CrudPort = {
  async describe() {
    const fields: [string, number][] = [
      ["headline", 288],
      ["model", 145],
      ["translation", 120]
    ];
    if (channels.value.length) fields.push(["channel", 126]);

    return {
      label: t("studio.items"),
      resource: "cms/content",
      permPrefix: "cms:content",
      api: ["page"],
      columns: fields.map(([field, width]) => ({
        field,
        width,
        label: t("studio." + (field === "translation" ? "status" : field)),
        type: "text",
        sortable: false
      })),
      actions: {
        page: {
          keyWords: ["headline", t("studio.slug")],
          readable: fields.map(([key]) => key),
          filterable: [],
          sortable: []
        }
      },
      children: [],
      defaultSort: [],
      defaultTableMode: "normal",
      deleteMode: "hard",
      dictionaries: {},
      form: [],
      maxSize: 100,
      query: [],
      tree: null
    };
  },
  async list(query, signal) {
    const { data } = await api.cmsContentPage(
      {
        body: {
          siteId: siteId.value,
          page: query.pageNumber,
          size: query.pageSize,
          keyword: query.search.trim(),
          channelId: channel.value || undefined,
          typeId: typeId.value || undefined,
          filter: filter.value || undefined,
          locale: lang.value
        }
      },
      { signal }
    );
    return { rows: data.list.map(present), totalRows: data.total };
  },
  async detail(id, signal) {
    return (
      await api.cmsContentDetail(
        { body: { siteId: siteId.value, contentId: id, locale: lang.value } },
        { signal }
      )
    ).data;
  }
};
let ticket = 0;
function reset() {
  ticket++;
  pending.value = undefined;
  schedule.value = undefined;
  target.value = undefined;
  sites.value = [];
  siteId.value = "";
  channels.value = [];

  library.value = { types: [], media: [], mediaTotal: 0 };
}
const remove = onSessionReset(reset);
onBeforeUnmount(() => {
  remove();
  reset();
});
async function load(restart = false) {
  const current = ++ticket;
  loading.value = true;
  failed.value = false;
  try {
    if (restart) {
      const options = await loadAll(p =>
        api.cmsSitePage({ body: { page: p, size: 100 } })
      );
      if (ticket !== current) return;
      sites.value = options.filter(s => s.locales?.length && s.defaultLocale);
      if (!site.value) siteId.value = sites.value[0]?.id ?? "";
    }
    if (!site.value) return;
    const id = siteId.value;
    if (!site.value.locales?.includes(lang.value))
      lang.value = site.value.defaultLocale!;
    const [catalog, tree] = await Promise.all([
      fetchLibrary(id),
      hasPerms(permission("cmsChannelTree"))
        ? api.cmsChannelTree({ body: { siteId: id } })
        : { data: { list: [] } }
    ]);
    if (current !== ticket) return;
    library.value = catalog;
    channels.value = tree.data.list.filter(
      c => c.type && c.type !== "external"
    );
  } catch (e) {
    if (current === ticket) {
      failed.value = true;
      showFailure(e, t);
    }
  } finally {
    if (ticket === current) loading.value = false;
  }
}
function selectSite() {
  tab.value = "items";
  typeId.value = "";
  filter.value = undefined;
  channel.value = "";
  lang.value = site.value?.defaultLocale ?? "";
  void load();
}
function search() {
  void table.value?.refresh();
}
onMounted(() => load(true));
const target = ref<Cms["CmsTranslation"]>(),
  pending = ref<Cms["CmsAction"]>(),
  schedule = ref<Date>(),
  saving = ref(false);

async function act(row: EntryRow, action: "offline" | "publish") {
  const translation = row.translation;
  if (!translation) return;
  target.value = translation;
  schedule.value = undefined;
  const body = {
    contentId: row.id,
    siteId: siteId.value,
    locale: translation.locale,
    version: translation.version,
    action
  };
  if (action === "offline") {
    try {
      await ElMessageBox.confirm(
        t(
          translation.status === "scheduled"
            ? "studio.cancelSchedule"
            : "studio.offlineConfirm"
        ),
        translation.title,
        { type: "warning" }
      );
    } catch {
      return;
    }
    await submit(body);
  } else pending.value = body;
}
async function submit(body: Cms["CmsAction"]) {
  if (saving.value) return;
  saving.value = true;
  try {
    await api.cmsContentAction(
      { body: { ...body, publishAt: schedule.value?.toISOString() } },
      mutation()
    );
    pending.value = undefined;
    ElMessage.success(t("studio.done"));
    search();
  } catch (e) {
    showFailure(e, t);
  } finally {
    saving.value = false;
  }
}
</script>
<template>
  <section v-loading="loading" class="studio">
    <header>
      <div>
        <h2>{{ t("studio.title") }}</h2>
        <span>{{ site?.code }}</span>
      </div>
      <el-select
        v-if="sites.length"
        :model-value="siteId"
        filterable
        :aria-label="t('cms.channel.site')"
        @change="switchSite"
        ><el-option
          v-for="s in sites"
          :key="s.id"
          :label="s.name || s.code"
          :value="s.id"
      /></el-select>
      <small v-if="site?.locales && site.locales.length > 1">{{
        t(site.fallbackToDefault ? "studio.withFallback" : "studio.strict", {
          lang: site.defaultLocale
        })
      }}</small>
      <el-button
        v-if="tab !== 'menus'"
        :icon="Refresh"
        :aria-label="t('studio.refresh')"
        @click="load(true)"
      />
    </header>
    <el-result v-if="failed" icon="warning" :title="t('crud.requestFailed')"
      ><template #extra
        ><el-button @click="load(true)">{{
          t("studio.refresh")
        }}</el-button></template
      ></el-result
    >
    <el-empty v-else-if="!site && !loading" :description="t('studio.noSite')"
      ><el-button type="primary" @click="$router.push('/cms/site')">{{
        t("cms.channel.goToSites")
      }}</el-button></el-empty
    >
    <template v-else-if="site">
      <el-tabs v-model="tab" :before-leave="leaveMenu">
        <el-tab-pane
          v-for="name in [
            'items',
            'menus',
            'models',
            'assets',
            'delivery'
          ].filter(
            x =>
              (x !== 'delivery' || hasPerms(permission('cmsContentConfig'))) &&
              (x !== 'models' || hasPerms(permission('cmsContentType'))) &&
              (x !== 'menus' || hasPerms(permission('cmsMenuRead')))
          )"
          :key="name"
          :name="name"
          :label="t('studio.' + name)"
        />
      </el-tabs>
      <template v-if="tab === 'items'">
        <CrudPage
          v-if="!loading"
          ref="table"
          :key="siteId"
          :port="port"
          page-key="cms:content"
          :fill="false"
          :row-actions-width="158"
          class="entries"
        >
          <template #query-before>
            <el-select
              v-model="typeId"
              style="width: 150px"
              clearable
              :placeholder="t('studio.allTypes')"
              @change="search"
              ><el-option
                v-for="m in library.types"
                :key="m.id"
                :label="m.name"
                :value="m.id"
            /></el-select>
            <el-select
              v-if="site.locales!.length > 1"
              v-model="lang"
              style="width: 114px"
              :aria-label="t('studio.language')"
              @change="search"
              ><el-option v-for="l in site.locales" :key="l" :value="l"
            /></el-select>
            <el-select
              v-model="filter"
              clearable
              style="width: 136px"
              :placeholder="t('studio.allStates')"
              @change="search"
              ><el-option
                v-for="k in site.locales!.length > 1
                  ? ['missing', 'stale', 'published']
                  : ['published']"
                :key="k"
                :value="k"
                :label="t('studio.' + k)"
            /></el-select>
            <el-select
              v-if="channels.length"
              v-model="channel"
              style="width: 128px"
              clearable
              filterable
              :placeholder="t('studio.allChannels')"
              @change="search"
              ><el-option
                v-for="c in channels"
                :key="c.id"
                :value="c.id"
                :label="c.name"
            /></el-select>
          </template>
          <template #toolbar>
            <el-button
              v-if="!library.types.length"
              v-perm="permission('cmsContentType')"
              type="primary"
              @click="tab = 'models'"
              >{{ t("studio.addModel") }}</el-button
            >
            <el-button
              v-else
              v-perm="permission('cmsContentSave')"
              :icon="CirclePlus"
              type="primary"
              @click="editor?.open()"
              >{{ t("studio.add") }}</el-button
            >
          </template>
          <template #cell-headline="{ row }"
            ><strong>{{ row.headline }}</strong
            ><small>/{{ row.slug }}</small>
            <div
              v-if="site.locales!.length > 1"
              class="langs"
              :aria-label="t('studio.editions')"
            >
              <el-button
                v-for="l in site.locales"
                :key="l"
                size="small"
                :type="lang === l ? 'primary' : 'default'"
                plain
                @click="
                  lang = l;
                  search();
                "
              >
                <span
                  :class="[
                    'dot',
                    entry(row).editions.some(e => e.locale === l && e.online)
                      ? 'online'
                      : entry(row).editions.some(e => e.locale === l)
                        ? 'working'
                        : ''
                  ]"
                />{{ l }}</el-button
              >
            </div></template
          >
          <template #cell-translation="{ row: record }"
            ><template v-for="row in [entry(record)]" :key="row.id"
              ><template v-if="row.translation">
                <el-tag
                  :type="
                    row.translation.status === 'published'
                      ? 'success'
                      : row.translation.status === 'returned'
                        ? 'danger'
                        : 'info'
                  "
                  effect="light"
                  >{{ t("studio." + row.translation.status) }}</el-tag
                >
                <small
                  v-if="
                    row.translation.online &&
                    row.translation.status !== 'published'
                  "
                  >{{ t("studio.live") }}</small
                >
                <small v-if="row.translation.status === 'scheduled'">{{
                  new Date(row.translation.publishAt!).toLocaleString()
                }}</small>
                <small
                  v-if="row.translation.translateStatus === 'stale'"
                  class="warning"
                  >{{ t("studio.stale") }}</small
                > </template
              ><el-tag v-else type="warning">{{
                t("studio.missing")
              }}</el-tag></template
            ></template
          >
          <template #row-actions="{ row: record }"
            ><template v-for="row in [entry(record)]" :key="row.id"
              ><el-button
                v-if="row.translation || hasPerms(permission('cmsContentSave'))"
                v-perm="permission('cmsContentDetail')"
                link
                type="primary"
                @click="editor?.open(row as EntryRow)"
                >{{
                  t(
                    !row.translation
                      ? "studio.translate"
                      : !hasPerms(permission("cmsContentSave")) ||
                          ["review", "scheduled"].includes(
                            row.translation.status
                          )
                        ? "studio.view"
                        : "studio.edit"
                  )
                }}</el-button
              >
              <template v-if="row.translation">
                <el-button
                  v-if="
                    ['draft', 'returned', 'offline'].includes(
                      row.translation.status
                    )
                  "
                  v-perm="permission('cmsContentAction')"
                  link
                  type="primary"
                  @click="act(row as EntryRow, 'publish')"
                  >{{ t("studio.publish") }}</el-button
                >
                <el-button
                  v-if="
                    row.translation.status !== 'review' &&
                    (row.translation.online ||
                      row.translation.status === 'scheduled')
                  "
                  v-perm="permission('cmsContentAction')"
                  link
                  type="danger"
                  @click="act(row as EntryRow, 'offline')"
                  >{{
                    t(
                      row.translation.status === "scheduled"
                        ? "studio.cancel"
                        : "studio.takeDown"
                    )
                  }}</el-button
                >
              </template></template
            ></template
          >
        </CrudPage>
        <ContentEditor
          ref="editor"
          :key="siteId + lang"
          :site="site"
          :lang="lang"
          :type-id="typeId"
          :channels="channels"
          :library="library"
          @saved="search"
        />
      </template>
      <SiteMenu
        v-else-if="tab === 'menus'"
        :key="siteId"
        :site="site"
        @dirty="menuDirty = $event"
      />
      <ContentSettings
        v-else
        :key="siteId + tab"
        :tab="tab"
        :site="site"
        :library="library"
        @saved="load()"
      />
    </template>
    <el-dialog
      :model-value="!!pending"
      width="min(440px,94vw)"
      :title="t('studio.publish')"
      @close="pending = undefined"
      ><p>{{ target?.title }} · {{ lang }}</p>
      <p>{{ t("studio.reviewHint") }}</p>
      <el-date-picker
        v-model="schedule"
        type="datetime"
        :placeholder="t('studio.now')"
        style="width: 100%"
      /><template #footer
        ><el-button @click="pending = undefined">{{
          t("studio.back")
        }}</el-button
        ><el-button
          type="primary"
          :loading="saving"
          @click="pending && submit(pending)"
          >{{ t("studio.confirm") }}</el-button
        ></template
      ></el-dialog
    >
  </section>
</template>
<style scoped>
.studio {
  display: flex;
  flex-direction: column;
  gap: 14px;
  height: calc(100dvh - 154px);
  min-height: 460px;
  padding: 20px 24px;
  overflow: auto;
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 12px;
}

header,
header > div:first-child {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

header > div:first-child {
  margin-right: auto;
}

h2 {
  margin: 0;
  font-size: 19px;
  font-weight: 600;
}

small,
header > div:first-child > span {
  display: block;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.warning {
  color: var(--el-color-warning);
}

.studio :deep(.el-tabs__header) {
  margin: 0;
}

.el-select {
  width: 190px;
}

.langs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 6px;
}

.langs .el-button {
  margin: 0;
}

.dot {
  width: 6px;
  height: 6px;
  margin-right: 5px;
  background: var(--el-text-color-placeholder);
  border-radius: 50%;
}

.online {
  background: var(--el-color-success);
}

.working {
  background: var(--el-color-warning);
}

.entries {
  flex: 1;
  min-height: 340px;
}

@media (width <= 720px) {
  .studio {
    height: auto;
    padding: 12px;
  }

  .entries {
    flex: none;
    height: 520px;
  }
}
</style>
