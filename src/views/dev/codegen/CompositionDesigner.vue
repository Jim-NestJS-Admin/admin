<script setup lang="ts">
import { ref, computed, watch, onBeforeUnmount } from "vue";
import Sortable from "sortablejs";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { useRequestScope } from "@/platform/useRequestScope";
import Drag from "~icons/ep/rank";
import Up from "~icons/ep/top";
import Down from "~icons/ep/bottom";
import Delete from "~icons/ep/delete";
const { t } = useI18n(),
  l = (key: string) => t("planner." + key);
const { run, busy, error } = useRequestScope();
const open = ref(false),
  container = ref<HTMLElement>(),
  name = ref("MaterialIssue"),
  scope = ref("issue"),
  saga = ref(false),
  required = ref(["issue.check"]);
let uid = 0;
function row(action = "", compensate = "") {
  return {
    id: ++uid,
    action,
    compensate,
    custom: false,
    after: [] as string[],
    field: "",
    equals: "true",
    retries: 0,
    timeoutMs: 5000
  };
}
const steps = ref([
  row("issue.check", "issue.release"),
  row("issue.post", "issue.reverse")
]);
const preview = ref<components["schemas"]["PlanResult"]>();
const options = computed(() => steps.value.map(x => x.action).filter(Boolean));
const draft = computed(() => ({
  plan: {
    name: name.value,
    module: scope.value || undefined,
    mode: saga.value ? "saga" : "atomic",
    steps: steps.value.map(s => ({
      action: s.action,
      retries: s.retries,
      timeoutMs: s.timeoutMs,
      ...(saga.value
        ? { compensate: s.compensate, ...(s.custom ? { after: s.after } : {}) }
        : {}),
      ...(s.field
        ? { when: { field: s.field, equals: JSON.parse(s.equals) } }
        : {})
    }))
  },
  ...(scope.value
    ? { policy: { scope: scope.value, required: required.value } }
    : {})
}));
let version = 0;
watch(
  [steps, name, scope, required, saga],
  () => {
    preview.value = undefined;
    version++;
  },
  { deep: true, flush: "sync" }
);
let sortable: Sortable | undefined;
function move(from: number, to: number) {
  if (from !== to) steps.value.splice(to, 0, steps.value.splice(from, 1)[0]);
}
function mount() {
  sortable?.destroy();
  if (container.value)
    sortable = Sortable.create(container.value, {
      handle: ".grip",
      animation: 120,
      onEnd: ({ oldIndex, newIndex, item, from }) => {
        if (
          oldIndex === undefined ||
          newIndex === undefined ||
          oldIndex === newIndex
        )
          return;
        item.remove();
        from.insertBefore(item, from.children[oldIndex] ?? null);
        move(oldIndex, newIndex);
      }
    });
}
function destroy() {
  sortable?.destroy();
  sortable = undefined;
}
onBeforeUnmount(destroy);
async function validate() {
  const current = version;
  preview.value = undefined;
  let body;
  try {
    body = draft.value;
  } catch {
    ElMessage.warning(l("invalid"));
    return;
  }
  const result = await run(
    async signal => (await api.devCodegenPlan({ body }, { signal })).data
  );
  if (current === version) preview.value = result;
}
async function restore(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = "";
  if (!file) return;
  const current = version;
  try {
    if (file.size > 131072) throw Error();
    const plan = JSON.parse(await file.text()) as typeof draft.value.plan;
    const result = await run(
      async signal =>
        (await api.devCodegenPlan({ body: { plan } }, { signal })).data
    );
    if (!result || current !== version || !open.value) return;
    const imported = plan.steps.map(s => ({
      ...row(s.action, s.compensate),
      custom: !!s.after,
      after: s.after ?? [],
      field: s.when?.field ?? "",
      equals: JSON.stringify(
        s.when?.equals === undefined ? true : s.when.equals
      ),
      timeoutMs: s.timeoutMs ?? 5000,
      retries: s.retries ?? 0
    }));
    name.value = plan.name;
    scope.value = plan.module ?? "";
    saga.value = plan.mode === "saga";
    steps.value = imported;
    required.value = [];
    ElMessage.info(l("recheck"));
  } catch {
    ElMessage.warning(l("badFile"));
  }
}
function download(value: object, filename: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(value, null, 2)], { type: "application/json" })
  );
  a.download = filename + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
</script>
<template>
  <el-button @click="open = true">{{ l("title") }}</el-button>
  <el-drawer
    v-model="open"
    append-to-body
    destroy-on-close
    :title="l('title')"
    size="min(880px,100vw)"
    @opened="mount"
    @closed="destroy"
  >
    <el-alert type="info" :title="l('hint')" :closable="false" show-icon />
    <label class="importer"
      >{{ l("import") }}
      <input type="file" accept=".json" :disabled="busy" @change="restore"
    /></label>
    <el-form label-position="top" class="editor" @submit.prevent>
      <div class="grid">
        <el-form-item :label="l('name')"
          ><el-input v-model.trim="name" maxlength="64"
        /></el-form-item>
        <el-form-item :label="l('scope')"
          ><el-input v-model.trim="scope" clearable :placeholder="l('any')"
        /></el-form-item>
        <el-form-item :label="l('mode')"
          ><el-radio-group v-model="saga"
            ><el-radio-button :value="false">{{ l("atomic") }}</el-radio-button
            ><el-radio-button :value="true">{{
              l("saga")
            }}</el-radio-button></el-radio-group
          ></el-form-item
        >
      </div>
      <el-form-item v-if="scope" :label="l('required')"
        ><el-select v-model="required" multiple filterable allow-create
          ><el-option
            v-for="opt in options"
            :key="opt"
            :value="opt" /></el-select
      ></el-form-item>
      <div ref="container">
        <article v-for="(s, i) in steps" :key="s.id">
          <header>
            <el-icon class="grip"><Drag /></el-icon
            ><strong>{{ i + 1 }} · {{ s.action || l("action") }}</strong>
            <el-button
              link
              :icon="Up"
              :aria-label="l('up')"
              :disabled="!i"
              @click="move(i, i - 1)"
            />
            <el-button
              link
              :icon="Down"
              :aria-label="l('down')"
              :disabled="i === steps.length - 1"
              @click="move(i, i + 1)"
            />
            <el-button
              link
              :icon="Delete"
              type="danger"
              :aria-label="l('remove')"
              :disabled="steps.length === 1"
              @click="steps.splice(i, 1)"
            />
          </header>
          <div class="grid">
            <el-form-item :label="l('action')"
              ><el-input v-model.trim="s.action" placeholder="issue.post"
            /></el-form-item>
            <el-form-item :label="l('retries')"
              ><el-input-number
                v-model="s.retries"
                :min="0"
                :max="3"
                :precision="0"
            /></el-form-item>
            <el-form-item :label="l('timeout')"
              ><el-input-number
                v-model="s.timeoutMs"
                :min="10"
                :max="30000"
                :precision="0"
                :step="100"
            /></el-form-item>
            <template v-if="saga">
              <el-form-item :label="l('undo')"
                ><el-input v-model.trim="s.compensate"
              /></el-form-item>
              <el-form-item :label="l('depends')"
                ><el-switch v-model="s.custom" :active-text="l('custom')"
              /></el-form-item>
              <el-form-item v-if="s.custom" :label="l('after')"
                ><el-select v-model="s.after" multiple :placeholder="l('root')"
                  ><el-option
                    v-for="opt in options.filter(x => x !== s.action)"
                    :key="opt"
                    :value="opt" /></el-select
              ></el-form-item>
            </template>
          </div>
          <el-collapse
            ><el-collapse-item
              :title="s.field ? s.field + ' = ' + s.equals : l('always')"
              ><div class="grid">
                <el-form-item :label="l('field')"
                  ><el-input
                    v-model.trim="s.field"
                    clearable
                    placeholder="status"
                /></el-form-item>
                <el-form-item :label="l('equals')"
                  ><el-input
                    v-model="s.equals"
                    :disabled="!s.field"
                    placeholder='"approved"'
                /></el-form-item></div></el-collapse-item
          ></el-collapse>
        </article>
      </div>
      <el-button plain :disabled="steps.length >= 16" @click="steps.push(row())"
        >+ {{ l("add") }}</el-button
      >
    </el-form>
    <el-alert v-if="error" :title="error" type="error" :closable="false" />
    <section v-if="preview" aria-live="polite">
      <h4>{{ l("waves") }}</h4>
      <el-space wrap
        ><el-tag v-for="(wave, i) in preview.waves" :key="i"
          >{{ i + 1 }} · {{ wave }}</el-tag
        ></el-space
      >
      <p>{{ l("rollback") }} · {{ preview.rollback.join(" → ") }}</p>
      <el-button @click="download(draft.plan, 'plan')">plan.json ↓</el-button>
      <el-button v-if="draft.policy" @click="download(draft.policy, 'policy')"
        >policy.json ↓</el-button
      >
    </section>
    <template #footer
      ><el-button type="primary" :loading="busy" @click="validate">{{
        l("preview")
      }}</el-button></template
    >
  </el-drawer>
</template>
<style scoped>
.importer {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
  font-size: 14px;
}

.editor,
section {
  margin: 18px 0;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(205px, 100%), 1fr));
  gap: 0 16px;
}

article,
section {
  padding: 14px;
  margin-bottom: 14px;
  border: 1px solid var(--el-border-color);
  border-radius: 8px;
}

header {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 12px;
}

strong {
  margin-right: auto;
  overflow-wrap: anywhere;
}

.grip {
  cursor: grab;
}

p {
  font-size: 14px;
  overflow-wrap: anywhere;
}

:deep(.el-input-number) {
  width: 100%;
}

:deep(.el-collapse) {
  border-bottom: 0;
}

section {
  line-height: 2;
  background: var(--el-fill-color-light);
}
</style>
