<script setup lang="ts">
import {
  ref,
  computed,
  defineAsyncComponent,
  onMounted,
  onBeforeUnmount
} from "vue";
import { createReusableTemplate } from "@vueuse/core";
import { ElMessage, ElMessageBox } from "element-plus";
import { useI18n } from "vue-i18n";
import { permission } from "@/platform/system/resources";
import { hasPerms } from "@/utils/auth";
import { api } from "@/api/client";
import { mutation, showFailure, type Cms } from "./content";
import { initialSlug } from "./workspace";
import ContentMedia from "./ContentMedia.vue";
const FormPreview = defineAsyncComponent(
  () => import("../form/FormPreview.vue")
);
const [DefineEditor, Editor] = createReusableTemplate();
const [DefineActions, Actions] = createReusableTemplate();
const [DefineMetadata, Metadata] = createReusableTemplate();
const [DefineTextFields, TextFields] = createReusableTemplate<{
  more: boolean;
}>();
const props = defineProps<{
  site: Cms["CmsSiteRow"];
  lang: string;
  typeId: string;
  inline: boolean;
  submitting: boolean;
  channels: Cms["CmsChannelRow"][];
  library: Cms["CmsLibrary"];
}>();
const emit = defineEmits<{
  saved: [];
  review: [id: string];
  act: [entry: Cms["CmsEntry"], action: "publish" | "offline"];
}>();
const { t } = useI18n();
const visible = ref(false),
  busy = ref(false),
  uploading = ref(false),
  loading = ref(false),
  tab = ref("body"),
  advanced = ref<string[]>([]);
const draft = ref<Cms["CmsDraftSave"]>();
const currentEntry = ref<Cms["CmsEntry"]>();
const original = ref<Cms["CmsDetail"]>();
const details = ref<Cms["CmsDetail"]>(),
  compare = ref<Cms["CmsDetail"]>(),
  previous = ref("");
const schema = ref<Cms["CmsSchema"]>(),
  preview = ref<InstanceType<typeof FormPreview>>();
const model = computed(() =>
  props.library.types.find(item => item.id === props.typeId)
);
const faq = computed(() => model.value?.code === "faq");
const customSingle = computed(() => props.inline && !!schema.value?.designer);
const titleLabel = computed(() =>
  t(faq.value ? "studio.question" : "studio.headline")
);
const canRead = computed(() => hasPerms(permission("cmsContentDetail")));
const edition = computed(() =>
  currentEntry.value?.editions.find(e => e.locale === props.lang)
);
const locked = computed(
  () =>
    !model.value?.enabled ||
    !hasPerms(permission("cmsContentSave")) ||
    ["review", "scheduled"].includes(edition.value?.status ?? "")
);
const disabled = computed(() => locked.value || busy.value || props.submitting);
const working = computed(
  () => props.submitting || busy.value || uploading.value
);
const waiting = computed(
  () => working.value || (!!model.value?.formId && !preview.value)
);
const media = computed(() => [
  ...new Map(
    [...props.library.media, ...(details.value?.media ?? [])].map(m => [
      m.id,
      m
    ])
  ).values()
]);
const baseline = ref("");
const dirty = computed(
  () =>
    !!draft.value &&
    (JSON.stringify(draft.value) !== baseline.value || !!preview.value?.dirty)
);
let opening = 0;
let pendingSave:
  | { signature: string; options: ReturnType<typeof mutation> }
  | undefined;
onBeforeUnmount(() => opening++);
onMounted(() => {
  if (props.inline) void open();
});
async function canLeave(): Promise<boolean> {
  if (working.value) return false;
  if (!visible.value || !dirty.value) return true;
  return !!(await ElMessageBox.confirm(t("studio.discardContent"), {
    type: "warning"
  }).catch(() => false));
}
async function close(done?: () => void) {
  if (!(await canLeave())) return;
  opening++;
  if (done) done();
  else visible.value = false;
}
async function open(entry?: Cms["CmsEntry"]) {
  if (working.value) return;
  const selected = model.value;
  if (!selected || (entry && entry.typeId !== selected.id)) {
    ElMessage.warning(t("studio.noModels"));
    return;
  }
  const seq = ++opening;
  const { id: siteId, defaultLocale: primary } = props.site;
  const locale = props.lang;
  currentEntry.value = entry;
  visible.value = true;
  loading.value = true;
  pendingSave = undefined;
  draft.value = undefined;
  tab.value = "body";
  advanced.value = [];
  previous.value = "";
  compare.value = undefined;
  try {
    if (!canRead.value && (entry || props.inline || selected.formId)) return;
    // 单例按站点和模型定位。当前语言缺译时仍要沿用已有的内容 ID。
    if (props.inline) {
      const { data } = await api.cmsContentPage({
        body: { siteId, typeId: selected.id, page: 1, size: 1 }
      });
      if (seq !== opening) return;
      currentEntry.value = data.list[0];
    }
    const item = currentEntry.value;
    async function read(lang: string) {
      if (!item || !item.editions.some(e => e.locale === lang)) return;
      return (
        await api.cmsContentDetail({
          body: { siteId, contentId: item.id, locale: lang }
        })
      ).data;
    }
    const [existing, reference, form] = await Promise.all([
      read(locale),
      primary && locale !== primary ? read(primary) : undefined,
      selected.formId
        ? api.cmsContentSchema({ body: { id: selected.id } })
        : undefined
    ]);
    if (seq !== opening) return;
    if (selected.formId && !form?.data.designer) return;
    original.value = reference;
    details.value = existing;
    schema.value = form?.data;
    draft.value = {
      siteId,
      locale,
      contentId: item?.id,
      version: existing?.version ?? 0,
      channelId: item?.channelId ?? undefined,
      typeId: selected.id,
      sort: item?.sort ?? 0,
      slug: item?.slug ?? initialSlug(selected),
      title: existing?.title ?? (props.inline ? selected.name : ""),
      body: existing?.body ?? "",
      summary: existing?.summary ?? "",
      seo: { ...existing?.seo },
      extra: existing?.extra ?? {},
      mediaIds: [...(existing?.mediaIds ?? [])],
      translateStatus:
        existing?.translateStatus === "reviewed" ? "reviewed" : "pending"
    };
    baseline.value = JSON.stringify(draft.value);
  } catch (e) {
    if (seq === opening) showFailure(e, t);
  } finally {
    if (seq === opening) loading.value = false;
  }
}
defineExpose({ open, canLeave });

function finish() {
  pendingSave = undefined;
  visible.value = false;
  emit("saved");
}
async function save(publish = false) {
  const b = draft.value;
  if (
    !b ||
    locked.value ||
    waiting.value ||
    (publish && !hasPerms(permission("cmsContentAction")))
  )
    return;
  if (
    !b.title.trim() ||
    (faq.value && !schema.value?.designer && !b.body.trim())
  ) {
    tab.value = "body";
    ElMessage.warning(
      t("studio.requiredTitle", {
        field: b.title.trim() ? t("studio.answer") : titleLabel.value
      })
    );
    return;
  }
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$/.test(b.slug)) {
    tab.value = "body";
    advanced.value = ["technical"];
    ElMessage.warning(t("studio.required"));
    return;
  }
  const seq = opening;
  busy.value = true;
  try {
    const extra = model.value?.formId
      ? await preview.value?.applicationValues(true)
      : b.extra;
    if (!extra) {
      tab.value = "body";
      return;
    }
    if (
      publish &&
      !(await ElMessageBox.confirm(t("studio.savePublishConfirm"), b.title, {
        type: "warning"
      }).catch(() => false))
    )
      return;
    if (seq !== opening) return;
    const body = { ...b, extra };
    // 响应丢失时，原样重试仍是同一次保存。
    const signature = JSON.stringify(body);
    if (pendingSave?.signature !== signature)
      pendingSave = { signature, options: mutation() };
    const { data } = await api.cmsContentSave({ body }, pendingSave.options);
    if (seq !== opening) return;
    if (publish) {
      try {
        // 保存为当前语言新建或更新一次快照，乐观锁版本从 1 开始。
        await api.cmsContentAction(
          {
            body: {
              contentId: data.id,
              siteId: b.siteId,
              locale: b.locale,
              version: b.version + 1,
              action: "publish"
            }
          },
          mutation()
        );
      } catch (e) {
        if (seq === opening) {
          ElMessage.warning(t("studio.publishFailed"));
          showFailure(e, t);
          finish();
        }
        return;
      }
    }
    if (seq !== opening) return;
    ElMessage.success(t(publish ? "studio.done" : "studio.saved"));
    finish();
  } catch (e) {
    if (seq === opening) showFailure(e, t);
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
  if (!b?.contentId || locked.value || working.value || !compare.value) return;
  if (!(await canLeave())) return;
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
    finish();
    ElMessage.success(t("studio.saved"));
  } catch (e) {
    showFailure(e, t);
  } finally {
    busy.value = false;
  }
}
</script>
<template>
  <DefineActions>
    <div class="actions">
      <el-button v-if="!inline" :disabled="working" @click="close()">{{
        t("studio.back")
      }}</el-button>
      <template v-if="draft">
        <el-button
          v-if="edition?.reviewId"
          v-perm="permission('workflowInstanceDocument')"
          @click="emit('review', edition.reviewId)"
          >{{ t("reference.progress") }}</el-button
        >
        <el-button
          v-if="!locked"
          v-perm="permission('cmsContentSave')"
          :type="
            hasPerms(permission('cmsContentAction')) &&
            (!inline || dirty || !edition)
              ? 'default'
              : 'primary'
          "
          :disabled="waiting || (inline && !!edition && !dirty)"
          @click="save()"
          >{{ t("studio.saveDraft") }}</el-button
        >
        <el-button
          v-if="!locked && (!inline || dirty || !edition)"
          v-perm="permission('cmsContentAction')"
          type="primary"
          :disabled="waiting"
          @click="save(true)"
          >{{ t("studio.savePublish") }}</el-button
        >
        <template v-if="inline && currentEntry && edition && !dirty">
          <el-button
            v-if="
              edition.status !== 'review' &&
              (edition.online || edition.status === 'scheduled')
            "
            v-perm="permission('cmsContentAction')"
            type="danger"
            link
            :disabled="working"
            @click="emit('act', currentEntry, 'offline')"
            >{{
              t(
                edition.status === "scheduled"
                  ? "studio.cancel"
                  : "studio.takeDown"
              )
            }}</el-button
          >
          <el-button
            v-if="
              model?.enabled &&
              ['draft', 'offline', 'returned'].includes(edition.status)
            "
            v-perm="permission('cmsContentAction')"
            :disabled="working"
            type="primary"
            @click="emit('act', currentEntry, 'publish')"
            >{{ t("studio.publish") }}</el-button
          >
        </template>
      </template>
    </div>
  </DefineActions>
  <DefineTextFields v-slot="{ more }">
    <template v-if="draft">
      <el-form-item
        v-if="!faq && more === (customSingle && !details?.summary)"
        :label="t('studio.summary')"
      >
        <el-input
          v-model="draft.summary"
          type="textarea"
          :rows="2"
          maxlength="600"
        />
      </el-form-item>
      <el-form-item
        v-if="
          (!faq || !schema?.designer) &&
          more === (customSingle && !details?.body)
        "
        :required="faq"
        :label="t(faq ? 'studio.answer' : 'studio.bodyHint')"
      >
        <el-input
          v-model="draft.body"
          type="textarea"
          :rows="inline || schema?.designer || faq ? 4 : 10"
          maxlength="100000"
          show-word-limit
        />
      </el-form-item>
    </template>
  </DefineTextFields>
  <DefineEditor>
    <el-skeleton v-if="loading" animated />
    <el-empty
      v-else-if="!draft && !canRead"
      :description="t('pageStatus.denied')"
    />
    <el-empty v-else-if="!draft" :description="t('studio.loadFailed')">
      <el-button @click="open(currentEntry)">{{
        t("studio.refresh")
      }}</el-button>
    </el-empty>
    <template v-else>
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
        <p v-if="original.body">{{ original.body }}</p>
      </aside>
      <el-tabs v-model="tab">
        <el-tab-pane name="body" :label="t('studio.body')">
          <el-form label-position="top" :disabled="disabled" @submit.prevent>
            <el-form-item required :label="titleLabel">
              <el-input v-model="draft.title" maxlength="180" show-word-limit />
            </el-form-item>
          </el-form>
          <fieldset
            v-if="schema?.designer"
            :disabled="disabled"
            :inert="disabled"
          >
            <FormPreview
              ref="preview"
              :key="draft.typeId"
              :designer="schema.designer"
              :fields="schema.fields"
              :initial-values="draft.extra"
              embedded
            />
          </fieldset>
          <el-form label-position="top" :disabled="disabled" @submit.prevent>
            <TextFields :more="false" />
            <el-collapse v-model="advanced">
              <el-collapse-item name="technical" :title="t('studio.advanced')">
                <TextFields :more="true" />
                <div class="pair">
                  <el-form-item required :label="t('studio.slug')">
                    <el-input
                      v-model="draft.slug"
                      :disabled="disabled || !!draft.contentId"
                      maxlength="48"
                    />
                  </el-form-item>
                  <el-form-item :label="t('studio.sort')">
                    <el-input-number
                      v-model="draft.sort"
                      :min="0"
                      :max="1000000"
                      :disabled="disabled || !!draft.contentId"
                    />
                  </el-form-item>
                  <el-form-item
                    v-if="channels.length"
                    :label="t('studio.optionalChannel')"
                  >
                    <el-select-v2
                      v-model="draft.channelId"
                      clearable
                      :disabled="disabled || !!draft.contentId"
                      filterable
                      :options="
                        channels.map(c => ({
                          value: c.id,
                          label: c.name || c.slug || c.id
                        }))
                      "
                    />
                  </el-form-item>
                  <el-checkbox
                    v-model="draft.translateStatus"
                    true-value="reviewed"
                    false-value="pending"
                    >{{ t("studio.reviewed") }}</el-checkbox
                  >
                </div>
              </el-collapse-item>
            </el-collapse>
          </el-form>
          <el-divider v-if="inline" content-position="left">{{
            t("studio.meta")
          }}</el-divider>
          <Metadata v-if="inline" />
        </el-tab-pane>
        <el-tab-pane v-if="!inline" name="meta" :label="t('studio.meta')"
          ><Metadata
        /></el-tab-pane>
        <el-tab-pane v-if="details" name="history" :label="t('studio.history')">
          <el-select
            v-model="previous"
            :aria-label="t('studio.pickVersion')"
            :disabled="busy"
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
              :loading="busy"
              :disabled="uploading"
              @click="restore"
              >{{ t("studio.restore") }}</el-button
            ></template
          >
        </el-tab-pane>
      </el-tabs>
    </template>
  </DefineEditor>
  <DefineMetadata>
    <el-form
      v-if="draft"
      label-position="top"
      :disabled="disabled"
      @submit.prevent
    >
      <el-form-item :label="t('studio.assets')">
        <ContentMedia
          v-model="draft.mediaIds"
          :site-id="site.id"
          :media="media"
          :disabled="disabled"
          @uploading="uploading = $event"
        />
      </el-form-item>
      <el-form-item
        v-for="field in ['title', 'description', 'keywords']"
        :key="field"
        :label="t('studio.seo' + field)"
      >
        <el-input
          v-model="draft.seo[field]"
          :type="field === 'description' ? 'textarea' : 'text'"
          maxlength="500"
        />
      </el-form-item>
    </el-form>
  </DefineMetadata>
  <section v-if="inline" class="inline-editor">
    <div class="bar">
      <strong>{{ model?.name }}</strong>
      <el-tag
        v-if="draft"
        :type="edition?.status === 'published' ? 'success' : 'info'"
        >{{
          t(
            "studio." +
              (edition?.status ?? (currentEntry ? "missing" : "unsaved"))
          )
        }}</el-tag
      >
      <small v-if="edition?.online && edition.status !== 'published'">{{
        t("studio.live")
      }}</small>
      <small v-if="edition?.translateStatus === 'stale'">{{
        t("studio.stale")
      }}</small>
      <small v-if="edition?.publishAt">{{
        new Date(edition.publishAt).toLocaleString()
      }}</small>
      <small v-if="dirty && currentEntry">{{ t("studio.unsaved") }}</small>
      <Actions />
    </div>
    <Editor />
  </section>
  <el-drawer
    v-else
    v-model="visible"
    :title="
      [
        t(
          !currentEntry
            ? 'studio.add'
            : !edition
              ? 'studio.translate'
              : locked
                ? 'studio.view'
                : 'studio.edit'
        ),
        model?.name,
        lang
      ].join(' · ')
    "
    size="min(790px,100vw)"
    :close-on-click-modal="false"
    :before-close="close"
    destroy-on-close
  >
    <Editor />
    <template #footer><Actions /></template>
  </el-drawer>
</template>
<style scoped>
.inline-editor {
  min-width: 0;
}

.bar,
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.bar {
  position: sticky;
  top: 0;
  z-index: 5;
  padding: 16px 0;
  margin-bottom: 12px;
  overflow-wrap: anywhere;
  background: var(--el-bg-color);
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.bar small {
  color: var(--el-text-color-secondary);
}

.actions {
  justify-content: flex-end;
  margin-left: auto;
}

.actions .el-button {
  margin-left: 0;
}

fieldset :deep(.preview-paper) {
  padding: 0;
  border: 0;
}

fieldset :deep(.form-preview) {
  max-width: none;
}

.pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 16px;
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
