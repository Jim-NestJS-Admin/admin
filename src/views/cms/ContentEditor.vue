<script setup lang="ts">
import { ref, computed, defineAsyncComponent } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { useI18n } from "vue-i18n";
import { permission } from "@/platform/system/resources";
import { hasPerms } from "@/utils/auth";
import { api } from "@/api/client";
import { mutation, showFailure, fetchLibrary, type Cms } from "./content";
const FormPreview = defineAsyncComponent(
  () => import("../form/FormPreview.vue")
);
const props = defineProps<{
  site: Cms["CmsSiteRow"];
  lang: string;
  typeId?: string;
  channels: Cms["CmsChannelRow"][];
  library: Cms["CmsLibrary"];
}>();
const emit = defineEmits<{ saved: [] }>();
const { t } = useI18n();
const visible = ref(false),
  busy = ref(false),
  locked = ref(false),
  tab = ref("body");
const draft = ref<Cms["CmsDraftSave"]>();
const original = ref<Cms["CmsDetail"]>();
const details = ref<Cms["CmsDetail"]>(),
  compare = ref<Cms["CmsDetail"]>(),
  previous = ref("");
const schema = ref<Cms["CmsSchema"]>(),
  preview = ref<InstanceType<typeof FormPreview>>();
const media = ref<Cms["CmsMediaItem"][]>([]);
const selected = computed(
  () =>
    draft.value?.mediaIds
      .map(id => media.value.find(m => m.id === id))
      .filter(m => !!m) ?? []
);
let lookup = 0,
  opening = 0;
async function searchMedia(keyword: string) {
  const seq = ++lookup;
  try {
    const result = await fetchLibrary(props.site.id, 1, keyword);
    if (seq === lookup)
      media.value = [
        ...new Map(
          [...selected.value, ...result.media].map(m => [m.id, m])
        ).values()
      ];
  } catch (e) {
    showFailure(e, t);
  }
}
async function fields(id: string) {
  schema.value = undefined;
  if (!props.library.types.find(type => type.id === id)?.formId) return;
  const result = await api.cmsContentSchema({ body: { id } });
  if (draft.value?.typeId === id) schema.value = result.data;
}
async function changeType() {
  if (!draft.value) return;
  draft.value.extra = {};
  try {
    await fields(draft.value.typeId);
  } catch (e) {
    draft.value.typeId = "";
    showFailure(e, t);
  }
}
async function open(entry?: Cms["CmsEntry"]) {
  const seq = ++opening;
  const edition = entry?.editions.find(e => e.locale === props.lang);
  if (!entry && !props.library.types.some(type => type.enabled)) {
    ElMessage.warning(t("studio.noModels"));
    return;
  }
  try {
    const existing =
      entry && edition
        ? (
            await api.cmsContentDetail({
              body: {
                siteId: props.site.id,
                contentId: entry.id,
                locale: props.lang
              }
            })
          ).data
        : undefined;
    if (seq !== opening) return;
    const primary = props.site.defaultLocale;
    const reference =
      entry &&
      primary &&
      props.lang !== primary &&
      entry.editions.some(e => e.locale === primary)
        ? (
            await api.cmsContentDetail({
              body: {
                siteId: props.site.id,
                contentId: entry.id,
                locale: primary
              }
            })
          ).data
        : undefined;
    if (seq !== opening) return;
    original.value = reference;
    details.value = existing;
    locked.value =
      !hasPerms(permission("cmsContentSave")) ||
      ["review", "scheduled"].includes(edition?.status ?? "");
    previous.value = "";
    compare.value = undefined;
    media.value = [
      ...new Map(
        [...(existing?.media ?? []), ...props.library.media].map(m => [m.id, m])
      ).values()
    ];
    tab.value = "body";
    draft.value = {
      siteId: props.site.id,
      locale: props.lang,
      contentId: entry?.id,
      version: existing?.version ?? 0,
      channelId: entry?.channelId ?? undefined,
      typeId:
        entry?.typeId ??
        props.library.types.find(
          type => type.enabled && type.id === props.typeId
        )?.id ??
        props.library.types.find(type => type.enabled)?.id ??
        "",
      sort: entry?.sort ?? 0,
      slug: entry?.slug ?? "",
      title: existing?.title ?? "",
      body: existing?.body ?? "",
      summary: existing?.summary ?? "",
      seo: { ...existing?.seo },
      extra: existing?.extra ?? {},
      mediaIds: [...(existing?.mediaIds ?? [])],
      translateStatus:
        existing?.translateStatus === "reviewed" ? "reviewed" : "pending"
    };
    await fields(draft.value.typeId);
    if (seq === opening) visible.value = true;
  } catch (e) {
    showFailure(e, t);
  }
}
defineExpose({ open });
async function save() {
  const b = draft.value;
  if (!b || busy.value || locked.value) return;
  if (
    !b.title.trim() ||
    !/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$/.test(b.slug) ||
    !b.typeId
  ) {
    tab.value = "body";
    ElMessage.warning(t("studio.required"));
    return;
  }
  busy.value = true;
  try {
    if (props.library.types.find(model => model.id === b.typeId)?.formId) {
      const extra = await preview.value?.applicationValues(true);
      if (!extra) {
        tab.value = "body";
        return;
      }
      b.extra = extra;
    }
    await api.cmsContentSave({ body: b }, mutation());
    ElMessage.success(t("studio.saved"));
    visible.value = false;
    emit("saved");
  } catch (e) {
    showFailure(e, t);
  } finally {
    busy.value = false;
  }
}
async function version(id: string) {
  compare.value = undefined;
  const b = draft.value;
  if (!b?.contentId) return;
  try {
    const result = await api.cmsContentDetail({
      body: {
        siteId: b.siteId,
        contentId: b.contentId,
        locale: b.locale,
        versionId: id
      }
    });
    if (id === previous.value && b === draft.value) compare.value = result.data;
  } catch (e) {
    showFailure(e, t);
  }
}
const differences = computed(() => {
  const old = compare.value,
    current = details.value;
  if (!old || !current) return [];
  return (
    [
      "title",
      "summary",
      "body",
      "seo",
      "extra",
      "mediaIds",
      "translateStatus"
    ] as const
  )
    .filter(key => JSON.stringify(old[key]) !== JSON.stringify(current[key]))
    .map(key => ({ key, old: old[key], current: current[key] }));
});
async function restore() {
  const b = draft.value;
  if (!b?.contentId || busy.value) return;
  try {
    await ElMessageBox.confirm(t("studio.restoreHint"), t("studio.restore"), {
      type: "warning"
    });
  } catch {
    return;
  }
  busy.value = true;
  try {
    await api.cmsContentAction(
      {
        body: {
          siteId: b.siteId,
          contentId: b.contentId,
          locale: b.locale,
          version: b.version,
          action: "restore",
          versionId: previous.value
        }
      },
      mutation()
    );
    visible.value = false;
    emit("saved");
    ElMessage.success(t("studio.saved"));
  } catch (e) {
    showFailure(e, t);
  } finally {
    busy.value = false;
  }
}
</script>
<template>
  <el-drawer
    v-model="visible"
    :title="
      (draft?.contentId ? t('studio.edit') : t('studio.add')) + ' · ' + lang
    "
    size="min(790px,100vw)"
    :close-on-click-modal="false"
    destroy-on-close
  >
    <template v-if="draft">
      <el-alert
        v-if="locked"
        type="info"
        :closable="false"
        :title="t('studio.locked')"
      />
      <aside v-if="original" class="source">
        <strong>{{ t("studio.source") }} · {{ site.defaultLocale }}</strong>
        <p>{{ original.title }}</p>
        <p
          v-for="field in schema?.fields.filter(
            f => original?.extra[f.field] != null
          )"
          :key="field.field"
        >
          {{ field.title }} · {{ original.extra[field.field] }}
        </p>
        <p v-if="original.summary">{{ original.summary }}</p>
      </aside>
      <el-tabs v-model="tab">
        <el-tab-pane name="body" :label="t('studio.body')">
          <el-form label-position="top" :disabled="locked || busy">
            <el-form-item required :label="t('studio.headline')"
              ><el-input v-model="draft.title" maxlength="180" show-word-limit
            /></el-form-item>
            <div class="pair">
              <el-form-item
                v-if="channels.length"
                :label="t('studio.optionalChannel')"
                ><el-select-v2
                  v-model="draft.channelId"
                  clearable
                  :disabled="!!draft.contentId"
                  filterable
                  :options="
                    channels.map(c => ({
                      value: c.id,
                      label: c.name || c.slug || c.id
                    }))
                  "
              /></el-form-item>
              <el-form-item required :label="t('studio.model')"
                ><el-select
                  v-model="draft.typeId"
                  :disabled="!!draft.contentId"
                  @change="changeType"
                  ><el-option
                    v-for="model in library.types"
                    :key="model.id"
                    :label="model.name"
                    :value="model.id"
                    :disabled="!model.enabled" /></el-select
              ></el-form-item>
              <el-form-item required :label="t('studio.slug')"
                ><el-input
                  v-model="draft.slug"
                  :disabled="!!draft.contentId"
                  maxlength="48"
                  placeholder="shipping"
              /></el-form-item>
              <el-form-item :label="t('studio.sort')"
                ><el-input-number
                  v-model="draft.sort"
                  :min="0"
                  :max="1000000"
                  :disabled="!!draft.contentId"
              /></el-form-item>
            </div>
          </el-form>
          <template v-if="schema?.designer"
            ><fieldset :disabled="locked || busy">
              <FormPreview
                ref="preview"
                :key="draft.typeId"
                :designer="schema.designer"
                :fields="schema.fields"
                :initial-values="draft.extra"
                embedded
              /></fieldset
          ></template>
          <el-form label-position="top" :disabled="locked || busy">
            <el-form-item :label="t('studio.summary')"
              ><el-input
                v-model="draft.summary"
                type="textarea"
                :rows="2"
                maxlength="600"
            /></el-form-item>
            <el-form-item :label="t('studio.bodyHint')"
              ><el-input
                v-model="draft.body"
                type="textarea"
                :rows="schema?.designer ? 3 : 10"
                maxlength="100000"
                show-word-limit
            /></el-form-item>
            <el-checkbox
              v-model="draft.translateStatus"
              true-value="reviewed"
              false-value="pending"
              >{{ t("studio.reviewed") }}</el-checkbox
            >
          </el-form>
        </el-tab-pane>

        <el-tab-pane name="meta" :label="t('studio.meta')">
          <el-form label-position="top" :disabled="locked || busy">
            <el-form-item :label="t('studio.assets')"
              ><el-select
                v-model="draft.mediaIds"
                multiple
                filterable
                remote
                :remote-method="searchMedia"
                :multiple-limit="24"
                :placeholder="t('studio.mediaSearch')"
                ><el-option
                  v-for="m in media"
                  :key="m.id"
                  :value="m.id"
                  :label="
                    [m.folder, m.name].filter(Boolean).join(' / ')
                  " /></el-select
            ></el-form-item>
            <el-form-item
              v-for="field in ['title', 'description', 'keywords']"
              :key="field"
              :label="t('studio.seo' + field)"
              ><el-input
                v-model="draft.seo[field]"
                :type="field === 'description' ? 'textarea' : 'text'"
                maxlength="500" /></el-form-item></el-form
        ></el-tab-pane>
        <el-tab-pane v-if="details" name="history" :label="t('studio.history')">
          <el-select
            v-model="previous"
            :placeholder="t('studio.pickVersion')"
            @change="version"
          >
            <el-option
              v-for="v in details.history"
              :key="v.id"
              :value="v.id"
              :label="
                '#' + v.id + ' · ' + new Date(v.createdAt).toLocaleString()
              "
              :disabled="v.id === details.draftId"
            />
          </el-select>
          <template v-if="compare"
            ><div class="pair">
              <h4>{{ t("studio.previous") }}</h4>
              <h4>{{ t("studio.current") }}</h4>
            </div>
            <article v-for="diff in differences" :key="diff.key">
              <strong>{{
                t(
                  diff.key === "title"
                    ? "studio.headline"
                    : "studio." + diff.key
                )
              }}</strong>
              <div class="pair">
                <pre>{{ diff.old }}</pre>
                <pre>{{ diff.current }}</pre>
              </div>
            </article>
            <el-empty
              v-if="!differences.length"
              :description="t('studio.same')"
            />
            <el-button
              v-if="!locked && differences.length"
              v-perm="permission('cmsContentAction')"
              type="primary"
              @click="restore"
              >{{ t("studio.restore") }}</el-button
            ></template
          >
        </el-tab-pane>
      </el-tabs>
    </template>
    <template #footer
      ><el-button @click="visible = false">{{ t("studio.back") }}</el-button
      ><el-button v-if="!locked" type="primary" :loading="busy" @click="save">{{
        t("studio.saveDraft")
      }}</el-button></template
    >
  </el-drawer>
</template>
<style scoped>
.pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 18px;
}

.source {
  padding: 12px 16px;
  margin-bottom: 12px;
  overflow-wrap: anywhere;
  background: var(--el-fill-color-light);
  border-radius: 8px;
}

.source strong {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.source p {
  margin: 4px 0;
}

fieldset {
  min-width: 0;
  padding: 0;
  border: 0;
}

pre {
  padding: 12px;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
  background: var(--el-fill-color-light);
  border-radius: 6px;
}

@media (width <= 560px) {
  .pair {
    grid-template-columns: 1fr;
  }
}
</style>
