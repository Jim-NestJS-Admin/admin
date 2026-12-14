<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessageBox, ElMessage } from "element-plus";
import CirclePlus from "~icons/ri/add-circle-line";
import Refresh from "~icons/ri/refresh-line";
import Search from "~icons/ri/search-line";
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
const tab = ref("items"),
  keyword = ref(""),
  channel = ref(""),
  page = ref(1),
  results = ref<Cms["CmsPage"]>({ list: [], total: 0 });
const library = ref<Cms["CmsLibrary"]>({ types: [], media: [], mediaTotal: 0 });
const loading = ref(false),
  failed = ref(false),
  editor = ref<InstanceType<typeof ContentEditor>>();
const rows = computed(() =>
  results.value.list.map(item => ({
    ...item,
    translation: item.editions.find(e => e.locale === lang.value),
    channel: channels.value.find(c => c.id === item.channelId)?.name,
    type: library.value.types.find(c => c.id === item.typeId)?.name
  }))
);
let ticket = 0;
function reset() {
  ticket++;
  pending.value = undefined;
  schedule.value = undefined;
  target.value = undefined;
  sites.value = [];
  siteId.value = "";
  channels.value = [];
  results.value = { list: [], total: 0 };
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
    const [list, catalog, tree] = await Promise.all([
      api.cmsContentPage({
        body: {
          siteId: id,
          page: page.value,
          keyword: keyword.value.trim(),
          channelId: channel.value || undefined
        }
      }),
      fetchLibrary(id),
      api.cmsChannelTree({ body: { siteId: id } })
    ]);
    if (current !== ticket) return;
    results.value = list.data;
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
  keyword.value = "";
  channel.value = "";
  lang.value = site.value?.defaultLocale ?? "";
  search();
}
function search() {
  page.value = 1;
  void load();
}
onMounted(() => load(true));
const target = ref<Cms["CmsTranslation"]>(),
  pending = ref<Cms["CmsAction"]>(),
  schedule = ref<Date>(),
  saving = ref(false);
type EntryRow = (typeof rows.value)[number];
async function act(
  row: (typeof rows.value)[number],
  action: "offline" | "publish"
) {
  const translation = row.translation;
  if (!translation) return;
  target.value = translation;
  schedule.value = undefined;
  const body = {
    contentId: row.id,
    siteId: siteId.value,
    locale: lang.value,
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
    await load();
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
        v-model="siteId"
        filterable
        :aria-label="t('cms.channel.site')"
        @change="selectSite"
        ><el-option
          v-for="s in sites"
          :key="s.id"
          :label="s.name || s.code"
          :value="s.id"
      /></el-select>
      <el-button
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
      <el-tabs v-model="tab">
        <el-tab-pane
          v-for="name in ['items', 'models', 'assets', 'delivery'].filter(
            x => x !== 'delivery' || hasPerms(permission('cmsContentConfig'))
          )"
          :key="name"
          :name="name"
          :label="t('studio.' + name)"
        />
      </el-tabs>
      <template v-if="tab === 'items'">
        <div class="controls">
          <el-select
            v-model="lang"
            class="lang"
            :aria-label="t('studio.language')"
            ><el-option
              v-for="l in site.locales"
              :key="l"
              :label="l"
              :value="l"
          /></el-select>
          <el-select
            v-model="channel"
            filterable
            clearable
            :placeholder="t('studio.allChannels')"
            @change="search"
            ><el-option
              v-for="c in channels"
              :key="c.id"
              :label="c.name"
              :value="c.id"
          /></el-select>
          <el-input
            v-model="keyword"
            clearable
            :prefix-icon="Search"
            :placeholder="t('studio.search')"
            @keyup.enter="search"
            @clear="search"
          />
          <el-button type="primary" @click="search">{{
            t("studio.find")
          }}</el-button>
          <el-button
            v-perm="permission('cmsContentSave')"
            type="primary"
            :icon="CirclePlus"
            class="create"
            @click="editor?.open()"
            >{{ t("studio.add") }}</el-button
          >
        </div>
        <el-table :data="rows" row-key="id" height="100%" class="entries">
          <el-table-column :label="t('studio.headline')" min-width="210"
            ><template #default="{ row }"
              ><strong>{{
                row.translation?.title || t("studio.missing")
              }}</strong
              ><small>/{{ row.slug }}</small></template
            ></el-table-column
          >
          <el-table-column
            prop="channel"
            :label="t('studio.channel')"
            min-width="110"
          />
          <el-table-column
            prop="type"
            :label="t('studio.model')"
            min-width="100"
          />
          <el-table-column :label="t('studio.status')" min-width="152"
            ><template #default="{ row }"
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
                  new Date(row.translation.publishAt).toLocaleString()
                }}</small>
                <small
                  v-if="row.translation.translateStatus === 'stale'"
                  class="warning"
                  >{{ t("studio.stale") }}</small
                > </template
              ><span v-else>—</span></template
            ></el-table-column
          >
          <el-table-column
            fixed="right"
            :label="t('studio.actions')"
            width="208"
            ><template #default="{ row }">
              <el-button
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
            ></el-table-column
          >
          <template #empty
            ><el-empty
              :image-size="76"
              :description="
                t(
                  !channels.length
                    ? 'studio.noChannels'
                    : !library.types.length
                      ? 'studio.noModels'
                      : 'studio.empty'
                )
              "
            >
              <el-button
                v-if="!channels.length"
                @click="$router.push('/cms/channel')"
                >{{ t("studio.channels") }}</el-button
              ><el-button
                v-else-if="!library.types.length"
                @click="tab = 'models'"
                >{{ t("studio.addModel") }}</el-button
              >
            </el-empty></template
          >
        </el-table>
        <el-pagination
          v-model:current-page="page"
          :total="results.total"
          layout="total,prev,pager,next"
          :page-size="20"
          @current-change="load()"
        />
        <ContentEditor
          ref="editor"
          :key="siteId + lang"
          :site="site"
          :lang="lang"
          :channels="channels"
          :library="library"
          @saved="search"
        />
      </template>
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
header > div:first-child,
.controls {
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

.controls .lang {
  width: 116px;
}

.controls .el-input {
  width: 230px;
}

.create {
  margin-left: auto;
}

.entries {
  flex: 1;
  min-height: 260px;
}

.el-pagination {
  justify-content: flex-end;
}

@media (width <= 720px) {
  .studio {
    height: auto;
    padding: 12px;
  }

  .controls .el-select,
  .controls .el-input {
    flex: auto;
    width: 130px;
  }

  .create {
    margin-left: 0;
  }

  .entries {
    flex: none;
    height: 400px !important;
  }
}
</style>
