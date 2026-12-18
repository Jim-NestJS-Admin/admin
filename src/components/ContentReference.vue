<script setup lang="ts">
import { computed, ref, watch, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import { hasPerms } from "@/utils/auth";
import { permission } from "@/platform/system/resources";
import CrudRecordDetails from "@/components/Crud/CrudRecordDetails.vue";
import { loadAll, showFailure } from "@/platform/contentReference";
import type { components } from "@/api/schema";
type Cms = components["schemas"];
import { onSessionReset } from "@/platform/lifecycle";
import Article from "~icons/ri/article-line";
const props = defineProps<{
  modelValue?: string | null;
  readonly?: boolean;
  disabled?: boolean;
}>();
const emit = defineEmits<{
  "update:modelValue": [value: string | null];
  readable: [versionId: string | undefined];
}>();
const { t } = useI18n();
const canRead = computed(() => hasPerms(permission("cmsContentReference")));
const canPick = computed(
  () =>
    canRead.value &&
    hasPerms(permission("cmsContentPage")) &&
    hasPerms(permission("cmsSitePage"))
);
const detail = ref<Cms["CmsReference"]>(),
  loading = ref(false),
  failed = ref(false),
  open = ref(false);
const sites = ref<Cms["CmsSiteRow"][]>([]),
  siteId = ref(""),
  keyword = ref(""),
  page = ref(1),
  total = ref(0),
  busy = ref(false);
const options = ref<Cms["CmsEntry"][]>([]);
let request = 0;
const reset = () => {
  request++;
  open.value = false;
  detail.value = undefined;
  options.value = [];
  sites.value = [];
};
const remove = onSessionReset(reset);
onBeforeUnmount(() => {
  remove();
  reset();
});
watch(
  () => [props.modelValue, canRead.value] as const,
  async ([id, allowed], _, onCleanup) => {
    const controller = new AbortController();
    onCleanup(() => controller.abort());
    detail.value = undefined;
    emit("readable", undefined);
    failed.value = false;
    loading.value = false;
    if (!id || !allowed) return;
    loading.value = true;
    try {
      const { data } = await api.cmsContentReference(
        { body: { versionId: id } },
        { signal: controller.signal }
      );
      if (!controller.signal.aborted) {
        detail.value = data;
        if (data.current) emit("readable", data.versionId);
      }
    } catch {
      if (!controller.signal.aborted) failed.value = true;
    } finally {
      if (!controller.signal.aborted) loading.value = false;
    }
  },
  { immediate: true }
);
// 仅提取文本。模板片段不挂载到页面，审阅时也不会加载稿件里的外部图片。
function bodyText(html: string) {
  if (!html) return "";
  const doc = new DOMParser().parseFromString(
    "<template>" + html + "</template>",
    "text/html"
  );
  const fragment = doc.querySelector("template")?.content;
  if (!fragment) return html;
  fragment
    .querySelectorAll("br,p,li,div,h1,h2,h3,h4,h5,h6,tr,blockquote")
    .forEach(el => el.after("\n"));
  fragment
    .querySelectorAll("a[href]")
    .forEach(el => el.append(" (" + el.getAttribute("href") + ")"));
  fragment
    .querySelectorAll("img")
    .forEach(el =>
      el.replaceWith("[" + (el.getAttribute("alt") || t("studio.assets")) + "]")
    );
  return fragment.textContent.trim();
}
const items = computed(() => {
  const row = detail.value;
  if (!row) return [];
  return [
    {
      field: "siteName",
      label: t("cms.channel.site"),
      wide: false,
      value: row.siteName
    },
    {
      field: "slug",
      label: t("studio.path"),
      wide: false,
      value: "/" + row.slug
    },
    {
      field: "summary",
      label: t("studio.summary"),
      wide: true,
      value: row.summary
    },
    {
      field: "body",
      label: t("studio.body"),
      wide: true,
      value: bodyText(row.body)
    },
    ...Object.entries(row.extra).map(([key, value]) => ({
      field: "extra." + key,
      label: row.extraLabels?.[key] || key,
      wide: true,
      value:
        typeof value === "object" ? JSON.stringify(value) : String(value ?? "")
    })),
    ...Object.entries(row.seo).map(([key, value]) => ({
      field: "seo." + key,
      label: "SEO · " + t("studio.seo" + key),
      wide: true,
      value
    })),
    {
      field: "media",
      label: t("studio.assets"),
      wide: true,
      value: row.media.map(m => m.name).join(" · ")
    },
    {
      field: "createdAt",
      label: t("reference.created"),
      wide: false,
      value: new Date(row.createdAt).toLocaleString()
    },
    {
      field: "version",
      label: t("reference.version"),
      wide: false,
      value: row.versionId
    }
  ].filter(i => i.value);
});
async function search(next = 1) {
  const ticket = ++request;
  busy.value = true;
  page.value = next;
  options.value = [];
  total.value = 0;
  try {
    if (!sites.value.length) {
      const list = await loadAll(p =>
        api.cmsSitePage({ body: { page: p, size: 100 } })
      );
      if (ticket !== request) return;
      sites.value = list;
      siteId.value = detail.value?.siteId ?? list[0]?.id ?? "";
    }
    if (!siteId.value) return;
    const { data } = await api.cmsContentPage({
      body: {
        siteId: siteId.value,
        keyword: keyword.value.trim(),
        page: next,
        size: 10
      }
    });
    if (ticket === request) {
      options.value = data.list;
      total.value = data.total;
    }
  } catch (e) {
    if (ticket === request) showFailure(e, t);
  } finally {
    if (ticket === request) busy.value = false;
  }
}
function select(id: string | null) {
  if (!props.disabled && !props.readonly && canPick.value) {
    emit("update:modelValue", id);
    open.value = false;
  }
}
</script>
<template>
  <div v-loading="loading" class="ref-field">
    <el-alert
      v-if="!canRead || failed || (!readonly && !canPick)"
      :title="t('reference.unavailable')"
      :closable="false"
      type="info"
    />
    <article v-if="detail">
      <header>
        <Article aria-hidden="true" /><strong>{{ detail.title }}</strong
        ><el-tag size="small">{{ detail.locale }}</el-tag
        ><el-tag v-if="!detail.current" type="warning" size="small">{{
          t("reference.past")
        }}</el-tag>
      </header>
      <CrudRecordDetails :items="items"
        ><template #default="{ item }"
          ><span class="value">{{
            items.find(i => i.field === item.field)?.value
          }}</span></template
        ></CrudRecordDetails
      >
    </article>
    <div v-if="!readonly && canPick">
      <el-button
        :disabled="disabled"
        @click="
          open = true;
          search();
        "
        >{{
          t(modelValue ? "reference.replace" : "reference.choose")
        }}</el-button
      >
      <el-button
        v-if="modelValue"
        :disabled="disabled"
        text
        @click="select(null)"
        >{{ t("reference.clear") }}</el-button
      >
    </div>
    <el-dialog
      v-model="open"
      append-to-body
      width="min(640px,95vw)"
      :title="t('reference.choose')"
      @close="request++"
    >
      <div class="ref-search">
        <el-select
          v-model="siteId"
          :aria-label="t('cms.channel.site')"
          filterable
          @change="search()"
          ><el-option
            v-for="s in sites"
            :key="s.id"
            :value="s.id!"
            :label="s.name"
        /></el-select>
        <el-input
          v-model="keyword"
          clearable
          :placeholder="t('studio.search')"
          @keyup.enter="search()"
          @clear="search()"
        />
        <el-button type="primary" @click="search()">{{
          t("studio.find")
        }}</el-button>
      </div>
      <div v-loading="busy" class="ref-list">
        <template v-for="c in options" :key="c.id">
          <button
            v-for="e in c.editions"
            :key="e.locale"
            type="button"
            class="ref-option"
            :disabled="!e.draftId"
            @click="select(e.draftId!)"
          >
            <span
              ><strong>{{ e.title }}</strong
              ><small>/{{ c.slug }} · {{ e.locale }}</small></span
            >
            <el-tag effect="plain">{{ t("studio." + e.status) }}</el-tag>
          </button>
        </template>
        <el-empty
          v-if="!busy && !options.length"
          :description="t('studio.empty')"
          :image-size="60"
        />
      </div>
      <el-pagination
        v-if="total > 10"
        layout="prev, pager, next"
        :total="total"
        :current-page="page"
        :page-size="10"
        :pager-count="5"
        @current-change="search"
      />
    </el-dialog>
  </div>
</template>
<style scoped>
.ref-field {
  width: 100%;
  min-width: 0;
}

article {
  padding: 16px 18px;
  margin-bottom: 12px;
  line-height: 1.6;
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-light);
  border-radius: 10px;
}

header,
.ref-option,
.ref-search {
  display: flex;
  gap: 10px;
  align-items: center;
}

header {
  flex-wrap: wrap;
  padding-bottom: 12px;
  margin-bottom: 12px;
  font-size: 16px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

header svg {
  color: var(--el-color-primary);
}

strong,
.value {
  overflow-wrap: anywhere;
}

.value {
  white-space: pre-wrap;
}

.ref-list {
  min-height: 100px;
  max-height: 48vh;
  overflow: auto;
}

.ref-option {
  justify-content: space-between;
  width: 100%;
  padding: 12px;
  text-align: left;
  cursor: pointer;
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.ref-option:hover,
.ref-option:focus-visible {
  background: var(--el-color-primary-light-9);
}

.ref-option small {
  display: block;
  color: var(--el-text-color-secondary);
}

.ref-search {
  margin-bottom: 10px;
}

.ref-search .el-select {
  width: 38%;
}

.ref-search .el-input {
  flex: 1;
}
</style>
