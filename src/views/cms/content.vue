<script setup lang="ts">
import {
  computed,
  ref,
  onMounted,
  onBeforeUnmount,
  defineAsyncComponent
} from "vue";
import { onBeforeRouteLeave } from "vue-router";
import { useI18n } from "vue-i18n";
import { ElMessageBox, ElMessage } from "element-plus";
import CirclePlus from "~icons/ri/add-circle-line";
import Search from "~icons/ri/search-line";
import Add from "~icons/ri/add-line";
import PageIcon from "~icons/ri/file-text-line";
import ListIcon from "~icons/ri/list-unordered";
import Arrow from "~icons/ri/arrow-right-s-line";
import { useFillHeight } from "@/components/Crud/useFillHeight";
import {
  currentGroup,
  groupsFor,
  matchesGroup,
  translatedTitle
} from "./workspace";
import ModelDialog from "./ModelDialog.vue";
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
const WorkflowDocument = defineAsyncComponent(
  () => import("../workflow/WorkflowDocument.vue")
);
const reviewId = ref<string>();
const { t, locale } = useI18n();
const sites = ref<Cms["CmsSiteRow"][]>([]),
  siteId = ref(""),
  lang = ref(""),
  channels = ref<Cms["CmsChannelRow"][]>([]);
const site = computed(() => sites.value.find(s => s.id === siteId.value));
const menuDirty = ref(false);
const root = ref<HTMLElement>();
const height = useFillHeight(root, 440);
const tab = ref("settings"),
  channel = ref(""),
  selected = ref({ single: "", collection: "" }),
  keyword = ref(""),
  revision = ref(0),
  filter = ref<Cms["CmsContentQuery"]["filter"]>();
const editing = computed(() => ["settings", "items"].includes(tab.value));
const inline = computed(() => tab.value === "settings");
const mode = computed(() => (inline.value ? "single" : "collection"));
const groups = computed(() => groupsFor(library.value.types, mode.value));
const matching = computed(() =>
  groups.value.filter(m => matchesGroup(m, keyword.value))
);
const model = computed(() =>
  currentGroup(groups.value, selected.value[mode.value])
);
const typeId = computed(() => model.value?.id);
const groupTitle = computed(() =>
  t(inline.value ? "studio.groups" : "studio.categories")
);
const groupDialog = ref<InstanceType<typeof ModelDialog>>();
const languages = computed(() => {
  const names = new Intl.DisplayNames([locale.value], { type: "language" });
  return (
    site.value?.locales?.map(code => ({
      code,
      name: names.of(code) || code
    })) ?? []
  );
});
async function canLeave() {
  if (saving.value || groupDialog.value?.busy) return false;
  if (menuDirty.value)
    return !!(await ElMessageBox.confirm(t("studio.discard")).catch(
      () => false
    ));
  return (await editor.value?.canLeave()) ?? true;
}
onBeforeRouteLeave(canLeave);
function clearQuery() {
  keyword.value = "";
  channel.value = "";
  filter.value = undefined;
}
async function switchTab() {
  if (!(await canLeave())) return false;
  clearQuery();
  return true;
}
async function switchSite(id: string) {
  if (id === siteId.value || !(await canLeave())) return;
  siteId.value = id;
  clearQuery();
  lang.value = site.value?.locales?.includes(lang.value)
    ? lang.value
    : (site.value?.defaultLocale ?? "");
  await load();
}
async function choose(id: string) {
  if (id === typeId.value || !(await canLeave())) return;
  clearQuery();
  selected.value[mode.value] = id;
}
async function switchLanguage(code: string) {
  if (code === lang.value || !(await canLeave())) return;
  lang.value = code;
}
async function refresh() {
  if (await canLeave()) await load(true);
}
async function newGroup() {
  if (await canLeave()) groupDialog.value?.open(mode.value);
}
async function groupAdded(id: string) {
  clearQuery();
  selected.value[mode.value] = id;
  await load();
}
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
    headline: translatedTitle(item, lang.value, site.value?.defaultLocale),
    channel: channels.value.find(c => c.id === item.channelId)?.name
  };
}
type EntryRow = ReturnType<typeof present>;
const entry = (row: CrudRecord) => row as EntryRow;
const port: CrudPort = {
  async describe() {
    const fields: [string, number][] = [
      ["headline", 184],
      ["translation", 114]
    ];
    if ((site.value?.locales?.length ?? 0) > 1) fields.push(["editions", 176]);
    fields.push(["sort", 80]);
    if (channels.value.length) fields.push(["channel", 126]);

    return {
      label: model.value?.name ?? t("studio.items"),
      resource: "cms/content",
      permPrefix: "cms:content",
      api: ["page"],
      columns: fields.map(([field, width]) => ({
        field,
        width,
        label: t(
          "studio." +
            (field === "translation"
              ? "status"
              : field === "headline" && model.value?.code === "faq"
                ? "question"
                : field)
        ),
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
    if (!typeId.value) return { rows: [], totalRows: 0 };
    const { data } = await api.cmsContentPage(
      {
        body: {
          siteId: siteId.value,
          page: query.pageNumber,
          size: query.pageSize,
          keyword: query.search.trim(),
          channelId: channel.value || undefined,
          typeId: typeId.value,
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
  reviewId.value = undefined;
  pending.value = undefined;
  schedule.value = undefined;
  target.value = undefined;
  selected.value = { single: "", collection: "" };
  clearQuery();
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
    if (restart && !hasPerms(permission("cmsContentDetail")) && inline.value)
      tab.value = "items";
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
function search() {
  if (inline.value) revision.value++;
  else void table.value?.refresh();
}
onMounted(() => load(true));
const target = ref<Cms["CmsTranslation"]>(),
  pending = ref<Cms["CmsAction"]>(),
  schedule = ref<Date>(),
  saving = ref(false);

async function act(item: Cms["CmsEntry"], action: "offline" | "publish") {
  const row = present(item);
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
  <section
    ref="root"
    v-loading="loading"
    class="studio"
    :style="{ height: height + 'px' }"
  >
    <header v-if="site">
      <el-tabs v-model="tab" :before-leave="switchTab">
        <el-tab-pane
          v-for="name in [
            'settings',
            'items',
            'menus',
            'assets',
            'models',
            'delivery'
          ].filter(
            x =>
              (x !== 'settings' || hasPerms(permission('cmsContentDetail'))) &&
              (x !== 'delivery' || hasPerms(permission('cmsContentConfig'))) &&
              (x !== 'models' || hasPerms(permission('cmsContentType'))) &&
              (x !== 'menus' || hasPerms(permission('cmsMenuRead')))
          )"
          :key="name"
          :name="name"
          :label="t('studio.' + name)"
        />
      </el-tabs>
      <div class="context">
        <el-select
          :model-value="siteId"
          filterable
          :aria-label="t('cms.channel.site')"
          @change="switchSite"
        >
          <el-option
            v-for="s in sites"
            :key="s.id"
            :label="s.name || s.code || s.id"
            :value="s.id"
          />
        </el-select>
        <el-select
          v-if="editing && languages.length > 1"
          :model-value="lang"
          :aria-label="t('studio.language')"
          @change="switchLanguage"
        >
          <el-option
            v-for="l in languages"
            :key="l.code"
            :label="l.name"
            :value="l.code"
            >{{ l.name }} · {{ l.code }}</el-option
          >
        </el-select>
        <el-button
          v-if="tab !== 'menus'"
          :icon="Refresh"
          :aria-label="t('studio.refresh')"
          @click="refresh"
        />
      </div>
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
    <template v-else-if="site && !loading">
      <div v-if="editing" class="workspace" :class="{ collection: !inline }">
        <aside>
          <div class="rail-title">
            <strong>{{ groupTitle }}</strong>
            <el-button
              v-perm="permission('cmsContentType')"
              :icon="Add"
              text
              :aria-label="t('studio.addGroup', { group: groupTitle })"
              :title="t('studio.addGroup', { group: groupTitle })"
              @click="newGroup"
            />
          </div>
          <el-input
            v-model="keyword"
            clearable
            :prefix-icon="Search"
            :placeholder="t('studio.searchGroup')"
            :aria-label="t('studio.searchGroup')"
          />
          <nav :aria-label="groupTitle">
            <button
              v-for="m in matching"
              :key="m.id"
              type="button"
              :aria-current="typeId === m.id ? 'page' : undefined"
              :title="m.name + ' · ' + m.code"
              @click="choose(m.id)"
            >
              <el-icon><PageIcon v-if="inline" /><ListIcon v-else /></el-icon>
              <span>{{ m.name }}</span>
              <small v-if="!m.enabled">{{ t("studio.disabled") }}</small>
              <el-icon v-else-if="typeId === m.id"><Arrow /></el-icon>
            </button>
            <small v-if="!matching.length && keyword">{{
              t("studio.noMatches")
            }}</small>
          </nav>
          <small v-if="languages.length > 1" class="policy">{{
            t(
              site.fallbackToDefault ? "studio.withFallback" : "studio.strict",
              { lang: site.defaultLocale }
            )
          }}</small>
        </aside>
        <div class="mobile-group">
          <el-select
            filterable
            :model-value="typeId"
            :aria-label="groupTitle"
            :placeholder="groupTitle"
            @change="choose"
          >
            <el-option
              v-for="m in groups"
              :key="m.id"
              :label="m.name"
              :value="m.id"
            />
          </el-select>
          <el-button
            v-perm="permission('cmsContentType')"
            :icon="Add"
            :aria-label="t('studio.addGroup', { group: groupTitle })"
            @click="newGroup"
          />
        </div>
        <ModelDialog ref="groupDialog" @saved="groupAdded" />
        <el-empty
          v-if="!model"
          :description="t('studio.noGroups', { group: groupTitle })"
        >
          <el-button
            v-perm="permission('cmsContentType')"
            type="primary"
            :icon="Add"
            @click="newGroup"
            >{{ t("studio.addGroup", { group: groupTitle }) }}</el-button
          >
        </el-empty>
        <div v-else class="panel" :class="{ inline }" :inert="saving">
          <CrudPage
            v-if="!inline"
            ref="table"
            :key="[siteId, typeId, lang].join(':')"
            :port="port"
            :page-key="'cms:content:' + typeId"
            :fill="false"
            :row-actions-width="142"
            class="entries"
          >
            <template #query-before>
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
                v-if="model.enabled && hasPerms(permission('cmsContentDetail'))"
                v-perm="permission('cmsContentSave')"
                :icon="CirclePlus"
                type="primary"
                @click="editor?.open()"
                >{{ t("studio.createEntry", { name: model.name }) }}</el-button
              >
            </template>
            <template #cell-headline="{ row }"
              ><strong>{{ row.headline }}</strong></template
            >
            <template #cell-editions="{ row }">
              <div class="langs">
                <el-tooltip
                  v-for="l in site.locales"
                  :key="l"
                  :content="
                    t(
                      'studio.' +
                        (entry(row).editions.find(e => e.locale === l)
                          ?.status ?? 'missing')
                    )
                  "
                >
                  <el-button
                    size="small"
                    :type="lang === l ? 'primary' : 'default'"
                    plain
                    :aria-pressed="lang === l"
                    @click="switchLanguage(l)"
                  >
                    <span
                      :class="[
                        'dot',
                        entry(row).editions.some(
                          e => e.locale === l && e.online
                        )
                          ? 'online'
                          : entry(row).editions.some(e => e.locale === l)
                            ? 'working'
                            : ''
                      ]"
                    />{{ l }}
                  </el-button>
                </el-tooltip>
              </div>
            </template>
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
                  <el-button
                    v-if="row.translation.reviewId"
                    v-perm="permission('workflowInstanceDocument')"
                    link
                    type="primary"
                    @click="reviewId = row.translation.reviewId"
                    >{{ t("reference.progress") }}</el-button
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
                  v-if="
                    row.translation ||
                    (model.enabled && hasPerms(permission('cmsContentSave')))
                  "
                  v-perm="permission('cmsContentDetail')"
                  link
                  type="primary"
                  @click="editor?.open(row as EntryRow)"
                  >{{
                    t(
                      !row.translation
                        ? "studio.translate"
                        : !model.enabled ||
                            !hasPerms(permission("cmsContentSave")) ||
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
                      model.enabled &&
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
            :key="[siteId, typeId, lang, revision].join(':')"
            :inline="inline"
            :submitting="saving"
            :site="site"
            :lang="lang"
            :type-id="model.id"
            :channels="channels"
            :library="library"
            @review="reviewId = $event"
            @act="act"
            @saved="search"
          />
        </div>
      </div>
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
    <WorkflowDocument
      v-if="reviewId"
      :key="reviewId"
      :instance-id="reviewId"
      @close="reviewId = undefined"
      @changed="search"
    />
    <el-dialog
      :close-on-click-modal="!saving"
      :show-close="!saving"
      :close-on-press-escape="!saving"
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
        ><el-button :disabled="saving" @click="pending = undefined">{{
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
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  min-width: 0;
  container-type: inline-size;
  overflow: auto;
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 12px;
}

header,
.context,
.rail-title,
.mobile-group,
nav button {
  display: flex;
  gap: 8px;
  align-items: center;
}

header {
  box-sizing: border-box;
  flex: none;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 0 20px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

header .el-tabs {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
}

header :deep(.el-tabs__header) {
  margin: 0;
}

header :deep(.el-tabs__nav-wrap::after) {
  display: none;
}

header :deep(.el-tabs__item) {
  height: 56px;
}

.context {
  padding: 8px 0;
}

.context .el-select {
  width: 144px;
}

.workspace {
  display: flex;
  flex: 1;
  min-height: 0;
}

aside {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 12px;
  width: 216px;
  padding: 16px;
  background: var(--el-fill-color-lighter);
  border-right: 1px solid var(--el-border-color-lighter);
}

.rail-title {
  justify-content: space-between;
  font-size: 14px;
}

.rail-title .el-button {
  padding: 8px;
}

nav {
  flex: 1;
  overflow: auto;
}

nav button {
  width: 100%;
  height: 40px;
  padding: 0 12px;
  margin-bottom: 4px;
  font: inherit;
  font-size: 14px;
  color: var(--el-text-color-regular);
  text-align: left;
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: 8px;
}

nav button:hover {
  background: var(--el-fill-color);
}

nav button:focus-visible {
  outline: 2px solid var(--el-color-primary);
  outline-offset: -2px;
}

nav button[aria-current] {
  font-weight: 600;
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
}

nav button span {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

small {
  display: block;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.policy {
  padding-top: 12px;
  border-top: 1px solid var(--el-border-color-lighter);
}

.mobile-group {
  display: none;
  padding: 12px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.panel,
.workspace > .el-empty {
  flex: 1;
  min-width: 0;
  padding: 16px;
  overflow: auto;
}

.panel.inline {
  padding: 0 20px 20px;
}

.entries {
  height: 100%;
  min-height: 360px;
  overflow: auto;
}

.studio > :deep(.settings),
.studio > :deep(.navigation) {
  padding: 20px;
}

.warning {
  color: var(--el-color-warning);
}

.langs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.langs .el-button {
  margin: 0;
}

.dot {
  width: 6px;
  height: 6px;
  margin-right: 4px;
  background: var(--el-text-color-placeholder);
  border-radius: 50%;
}

.online {
  background: var(--el-color-success);
}

.working {
  background: var(--el-color-warning);
}

@container (width <= 980px) {
  header {
    gap: 0;
  }

  .context {
    flex: 1 1 100%;
    order: -1;
    min-width: 0;
    padding-bottom: 0;
  }

  .context .el-select {
    flex: 1;
    min-width: 0;
    max-width: 200px;
  }

  header :deep(.el-tabs__item) {
    height: 44px;
  }

  .collection {
    flex-direction: column;
  }

  .collection aside {
    display: none;
  }

  .collection .mobile-group {
    display: flex;
  }
}

@container (width <= 760px) {
  header {
    padding: 0 12px;
  }

  .workspace {
    flex-direction: column;
  }

  aside {
    display: none;
  }

  .mobile-group {
    display: flex;
  }

  .panel.inline {
    padding: 0 12px 12px;
  }

  .panel {
    padding: 8px;
  }
}
</style>
