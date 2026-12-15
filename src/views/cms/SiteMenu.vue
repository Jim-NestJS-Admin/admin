<script setup lang="ts">
import { computed, watch, onMounted, onBeforeUnmount, ref } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage, ElMessageBox } from "element-plus";
import Up from "~icons/ri/arrow-up-line";
import Down from "~icons/ri/arrow-down-line";
import Add from "~icons/ri/add-line";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { hasPerms } from "@/utils/auth";
import { mutation, showFailure, type Cms } from "./content";
const props = defineProps<{ site: Cms["CmsSiteRow"] }>();
const emit = defineEmits<{ dirty: [value: boolean] }>();
const { t } = useI18n();
type Node = Cms["CmsMenuNode"];
type Slot = Cms["CmsMenuQuery"]["slot"];
const slot = ref<Slot>("header"),
  view = ref<Cms["CmsMenuView"]>(),
  selected = ref(""),
  busy = ref(false),
  saved = ref("");
const primary = props.site.defaultLocale!;
const items = computed(() => view.value?.items ?? []);
const node = computed(() => items.value.find(i => i.id === selected.value));
const dirty = computed(
  () => !!view.value && JSON.stringify(items.value) !== saved.value
);
watch(dirty, d => emit("dirty", d));
const locked = computed(
  () =>
    busy.value ||
    !hasPerms(permission("cmsMenuSave")) ||
    ["review", "scheduled"].includes(view.value?.translation?.status ?? "")
);
const pages = ref<Cms["CmsEntry"][]>([]);
const looking = ref(false);
let seq = 0,
  active = true;
onBeforeUnmount(() => {
  active = false;
  seq++;
  emit("dirty", false);
});
async function lookup(keyword = "") {
  const id = ++seq;
  looking.value = true;
  try {
    const { data } = await api.cmsContentPage({
      body: { siteId: props.site.id, keyword, size: 50 }
    });
    if (id === seq) pages.value = data.list;
  } catch (e) {
    if (active) showFailure(e, t);
  } finally {
    if (id === seq) looking.value = false;
  }
}
function siblings(parent: string) {
  return items.value.filter(n => n.parent === parent);
}
type Branch = Node & { children: Branch[] };
function tree(parent = ""): Branch[] {
  return siblings(parent).map(n => ({ ...n, children: tree(n.id) }));
}
const roots = computed(() => tree());
function add(parent = "") {
  const id = crypto.randomUUID();
  items.value.push({
    id,
    parent,
    kind: "path",
    labels: {},
    links: {},
    target: "",
    hidden: []
  });
  selected.value = id;
}
function move(n: Node, step: number) {
  const group = siblings(n.parent),
    other = group[group.indexOf(n) + step];
  if (!other) return;
  const a = items.value.indexOf(n),
    b = items.value.indexOf(other);
  items.value[a] = other;
  items.value[b] = n;
}
function remove(n: Node) {
  if (siblings(n.id).length) return;
  items.value.splice(items.value.indexOf(n), 1);
  selected.value = n.parent || items.value[0]?.id || "";
}
function visibility(n: Node, lang: string, visible: boolean) {
  n.hidden = visible ? n.hidden.filter(l => l !== lang) : [...n.hidden, lang];
}
async function run(fn: () => Promise<void>) {
  if (busy.value) return;
  busy.value = true;
  try {
    await fn();
  } catch (e) {
    if (active) showFailure(e, t);
  } finally {
    busy.value = false;
  }
}
async function load() {
  const { data } = await api.cmsMenuRead({
    body: { siteId: props.site.id, slot: slot.value }
  });
  if (!active) return;
  saved.value = JSON.stringify(data.items);
  view.value = data;
  if (!node.value) selected.value = data.items[0]?.id ?? "";
}
async function change(next: Slot) {
  if (next === slot.value || busy.value) return;
  if (
    dirty.value &&
    !(await ElMessageBox.confirm(t("studio.discard")).catch(() => false))
  )
    return;
  view.value = undefined;
  slot.value = next;
  await run(load);
}
function save() {
  const data = view.value;
  if (!data || locked.value) return;
  void run(async () => {
    await api.cmsMenuSave(
      {
        body: {
          siteId: props.site.id,
          slot: slot.value,
          version: data.version,
          items: data.items
        }
      },
      mutation()
    );
    await load();
    ElMessage.success(t("studio.saved"));
  });
}
async function act(action: "publish" | "offline") {
  const data = view.value;
  if (!data?.contentId || dirty.value) return;
  const { contentId, locale, version } = data;
  if (
    !(await ElMessageBox.confirm(
      t(action === "publish" ? "studio.publishMenu" : "studio.unpublishMenu"),
      t("studio." + slot.value),
      { type: "warning" }
    ).catch(() => false))
  )
    return;
  if (!active) return;
  void run(async () => {
    await api.cmsContentAction(
      { body: { siteId: props.site.id, contentId, locale, version, action } },
      mutation()
    );
    await load();
    ElMessage.success(t("studio.done"));
  });
}
onMounted(() => run(load));
</script>
<template>
  <div v-loading="busy" class="navigation">
    <div class="bar">
      <el-radio-group
        :model-value="slot"
        :disabled="busy"
        @change="change($event as Slot)"
        ><el-radio-button
          v-for="s in ['header', 'footer']"
          :key="s"
          :value="s"
          >{{ t("studio." + s) }}</el-radio-button
        ></el-radio-group
      >
      <el-tag
        v-if="view?.translation"
        :type="view.translation.status === 'published' ? 'success' : 'info'"
        >{{ t("studio." + view.translation.status) }}</el-tag
      >
      <span v-if="dirty">{{ t("studio.unsaved") }}</span>
      <div class="buttons">
        <el-button
          v-perm="permission('cmsMenuSave')"
          :disabled="locked || !dirty"
          @click="save"
          >{{ t("studio.saveDraft") }}</el-button
        >
        <el-button
          v-if="
            view?.translation?.online && view.translation.status !== 'review'
          "
          v-perm="permission('cmsContentAction')"
          :disabled="dirty"
          @click="act('offline')"
          >{{ t("studio.takeDown") }}</el-button
        >
        <el-button
          v-if="
            view?.translation &&
            ['draft', 'offline', 'returned'].includes(view.translation.status)
          "
          v-perm="permission('cmsContentAction')"
          type="primary"
          :disabled="dirty"
          @click="act('publish')"
          >{{ t("studio.publish") }}</el-button
        >
      </div>
    </div>
    <p>{{ t("studio.menuHint") }}</p>
    <div v-if="view" class="layout">
      <section>
        <el-tree
          :data="roots"
          node-key="id"
          highlight-current
          default-expand-all
          :current-node-key="selected"
          :expand-on-click-node="false"
          @node-click="selected = $event.id"
        >
          <template #default="{ data }"
            ><span class="name">{{
              data.labels[primary] || t("studio.untitled")
            }}</span
            ><small>{{ t("studio." + data.kind) }}</small></template
          >
        </el-tree>
        <el-button
          v-if="!locked"
          plain
          type="primary"
          :icon="Add"
          :disabled="items.length >= 100"
          @click="add()"
          >{{ t("studio.newItem") }}</el-button
        >
      </section>
      <el-form
        v-if="node"
        :key="node.id"
        :disabled="locked"
        label-position="top"
      >
        <div class="bar">
          <el-button-group>
            <el-button
              :icon="Up"
              :aria-label="t('studio.up')"
              :disabled="siblings(node.parent)[0] === node"
              @click="move(node, -1)"
            />
            <el-button
              :icon="Down"
              :aria-label="t('studio.down')"
              :disabled="siblings(node.parent).at(-1) === node"
              @click="move(node, 1)"
            />
          </el-button-group>
          <el-button
            v-if="
              !node.parent || !items.find(i => i.id === node?.parent)?.parent
            "
            link
            type="primary"
            :icon="Add"
            :disabled="items.length >= 100"
            @click="add(node.id)"
            >{{ t("studio.child") }}</el-button
          >
          <el-button
            link
            type="danger"
            :disabled="!!siblings(node.id).length"
            @click="remove(node)"
            >{{ t("studio.deleteItem") }}</el-button
          >
        </div>
        <el-form-item :label="t('studio.destination')">
          <el-radio-group
            v-model="node.kind"
            @change="
              node.target = '';
              node.links = {};
            "
            ><el-radio-button
              v-for="k in ['path', 'content', 'external', 'group']"
              :key="k"
              :value="k"
              >{{ t("studio." + k) }}</el-radio-button
            ></el-radio-group
          >
        </el-form-item>
        <el-form-item v-if="node.kind === 'path'" :label="t('studio.path')"
          ><el-input v-model="node.target" placeholder="/faq" maxlength="1024"
        /></el-form-item>
        <el-form-item
          v-if="node.kind === 'content'"
          :label="t('studio.content')"
          ><el-select
            v-model="node.target"
            filterable
            remote
            :remote-method="lookup"
            :loading="looking"
            @visible-change="$event && lookup()"
            ><el-option
              v-for="p in pages"
              :key="p.id"
              :value="p.id"
              :label="
                (p.editions.find(e => e.locale === primary)?.title ||
                  p.editions[0]?.title) +
                ' · /' +
                p.slug
              " /></el-select
        ></el-form-item>
        <div v-for="l in site.locales" :key="l" class="language">
          <div class="bar">
            <strong>{{ l }}</strong
            ><small v-if="l === primary">{{
              t("cms.site.defaultLocale")
            }}</small>
            <el-switch
              :model-value="!node.hidden.includes(l)"
              :active-text="t('studio.visible')"
              @change="visibility(node, l, !!$event)"
            />
          </div>
          <el-input
            v-model="node.labels[l]"
            :aria-label="l + ' ' + t('studio.headline')"
            :placeholder="t('studio.headline')"
            maxlength="96"
          />
          <el-input
            v-if="node.kind === 'external'"
            v-model="node.links[l]"
            :aria-label="l + ' URL'"
            placeholder="https://"
            maxlength="1024"
          />
        </div>
      </el-form>
      <el-empty v-else :description="t('studio.emptyMenu')" />
    </div>
    <el-button v-else-if="!busy" @click="run(load)">{{
      t("studio.refresh")
    }}</el-button>
  </div>
</template>
<style scoped>
.navigation {
  font-size: 14px;
}

.bar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.buttons,
.el-switch {
  margin-left: auto;
}

p,
small {
  color: var(--el-text-color-secondary);
}

p {
  margin: 14px 0;
}

.layout {
  display: grid;
  grid-template-columns: minmax(258px, 36%) 1fr;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 10px;
}

section,
.el-form {
  padding: 20px;
}

section {
  min-width: 0;
  background: var(--el-fill-color-lighter);
}

.el-tree {
  --el-tree-node-content-height: 42px;

  margin-bottom: 14px;
  background: transparent;
}

.name {
  overflow: hidden;
  text-overflow: ellipsis;
}

.el-tree small {
  padding: 0 8px;
  margin-left: auto;
  white-space: nowrap;
}

.el-form > .bar {
  margin-bottom: 16px;
}

.language {
  display: grid;
  gap: 8px;
  padding: 12px 0;
  border-top: 1px solid var(--el-border-color-lighter);
}

@media (width<=780px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
