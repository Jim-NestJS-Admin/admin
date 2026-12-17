<script setup lang="ts">
import {
  ref,
  watch,
  computed,
  defineAsyncComponent,
  onBeforeUnmount
} from "vue";
import { useRoute, useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { api } from "@/api/client";
import { RequestFailure } from "@/utils/http";
import { onSessionReset } from "@/platform/lifecycle";
import { permission } from "@/platform/system/resources";
import { useUserStoreHook } from "@/store/modules/user";
import type { components } from "@/api/schema";
import { useFillHeight } from "@/components/Crud/useFillHeight";
import ResourceSelect from "./ResourceSelect.vue";
import WorkflowCanvas from "./WorkflowCanvas.vue";
import { copy, useRequestScope } from "./model";

const FormPreview = defineAsyncComponent(
  () => import("../form/FormPreview.vue")
);
type Schema = components["schemas"];
const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const { busy, error, run, reset } = useRequestScope();
const graphRequest = useRequestScope();
const page = ref<HTMLElement>();
const height = useFillHeight(page, 320);
const definition = ref<Schema["WorkflowAvailableRow"]>();
const draft = ref<Schema["ApplicationDraftRow"]>();
const initialValues = ref<Record<string, unknown>>({});
const selections = ref<Record<string, string[]>>({});
const preview = ref<InstanceType<typeof FormPreview>>();
const user = useUserStoreHook();
const allowed = computed(() =>
  user.permissions.includes(permission("workflowInstanceStartApplication"))
);
const reselect = ref(false);
const changedNodes = ref(new Set<string>());
const direct = computed(
  () => definition.value?.selections.filter(n => !n.field) ?? []
);
const bound = computed(
  () => definition.value?.selections.filter(n => n.field) ?? []
);
const choices = computed(() =>
  bound.value.length
    ? Object.fromEntries(
        bound.value.map(n => [
          n.field!,
          (n.candidates ?? []).map(o => ({ label: o.name, value: o.id }))
        ])
      )
    : undefined
);
function fieldChoice(n: Schema["WorkflowSelection"]) {
  const value = preview.value?.fieldValue(n.field!);
  return typeof value === "string" && n.candidates?.some(o => o.id === value)
    ? value
    : "";
}
function previewSelections() {
  const selected = copy(selections.value);
  for (const n of bound.value) {
    const id = fieldChoice(n);
    if (id) selected[n.id] = [id];
  }
  return selected;
}
watch(
  () => JSON.stringify(bound.value.map(fieldChoice)),
  value => {
    if (value !== "[]" && preview.value) refreshPreview();
  },
  { flush: "post" }
);
const canStart = computed(
  () =>
    allowed.value &&
    !graphRequest.busy.value &&
    !graphRequest.error.value &&
    !!definition.value &&
    direct.value.every(node => shortfall(node) === 0) &&
    bound.value.every(fieldChoice)
);
function clear() {
  reset();
  graphRequest.reset();
  definition.value = undefined;
  draft.value = undefined;
  initialValues.value = {};
  selections.value = {};
  changedNodes.value.clear();
  reselect.value = false;
}
function invalidate() {
  clear();
  error.value = "workflow.applicationContextChanged";
}
const stop = onSessionReset(invalidate);
onBeforeUnmount(stop);
watch(
  allowed,
  value => {
    if (!value) invalidate();
  },
  { flush: "sync" }
);

// 草稿和预览都要按当前组织下的最新候选范围校对，不改用户已填写的主表单。
function reconcile(
  nodes: Schema["WorkflowSelection"][],
  saved: Record<string, string[]>
) {
  const next: Record<string, string[]> = {};
  for (const node of nodes) {
    if (node.field) continue;
    const selected = saved[node.id] ?? [];
    const ids =
      node.candidates && new Set(node.candidates.map(member => member.id));
    const kept = [...new Set(selected)].filter(id => !ids || ids.has(id));
    if (kept.length !== selected.length) changedNodes.value.add(node.id);
    if (kept.length) next[node.id] = kept;
  }
  selections.value = next;
}
function shortfall(node: Schema["WorkflowSelection"]) {
  return Math.max(
    0,
    (node.minApprovals ?? 1) - (selections.value[node.id]?.length ?? 0)
  );
}
function insufficient(node: Schema["WorkflowSelection"]) {
  return node.candidates && node.candidates.length < (node.minApprovals ?? 1);
}

async function available(
  id: string,
  signal: AbortSignal,
  selected?: Record<string, string[]>
) {
  const { data } = await api.workflowDefinitionAvailable(
    { body: { id, keyword: "", page: 1, size: 1, selections: selected } },
    { signal }
  );
  return data.list[0];
}

watch(
  () => [route.name, route.params.id],
  async ([name, id]) => {
    if (
      name === "WorkflowApplicationDraft" &&
      draft.value?.id === id &&
      definition.value
    )
      return;
    if (!allowed.value) return invalidate();
    clear();
    if (typeof id !== "string" || !/^[1-9]\d{0,19}$/.test(id)) {
      error.value = "crud.recordUnavailable";
      return;
    }
    await run(async signal => {
      const existing =
        name === "WorkflowApplicationDraft"
          ? (await api.workflowInstanceDraftInfo({ body: { id } }, { signal }))
              .data
          : undefined;
      if (signal.aborted) return;
      const definitionId = existing?.definitionId ?? id;
      let saved = existing?.selections;
      const row = await available(definitionId, signal, saved).catch(reason => {
        // 老草稿可能存有不符合预览约束的选人数据。只重试读取，不改写草稿。
        if (
          signal.aborted ||
          !(reason instanceof RequestFailure) ||
          reason.failure.status !== 400 ||
          !saved ||
          !Object.keys(saved).length
        )
          throw reason;
        saved = undefined;
        return available(definitionId, signal);
      });
      if (signal.aborted) return;
      if (!row?.form?.fields || !row.form.designer)
        throw Error(t("workflow.unavailableChoice"));
      draft.value = existing;
      initialValues.value = copy(existing?.values ?? {});
      reselect.value = !!existing?.selections && !saved;
      for (const n of row.selections)
        if (
          n.field &&
          initialValues.value[n.field] &&
          !n.candidates?.some(o => o.id === initialValues.value[n.field!])
        ) {
          delete initialValues.value[n.field];
          reselect.value = true;
        }
      reconcile(row.selections, saved ?? {});
      definition.value = row;
    });
  },
  { immediate: true }
);

const fromInbox = computed(() => route.query.from === "inbox");
function back() {
  if (fromInbox.value) {
    void router.push({
      path: "/notify/message",
      query: route.name === "WorkflowApplicationDraft" ? { tab: "drafts" } : {}
    });
    return;
  }
  void router.push({
    path: "/workflow/instance",
    query: route.name === "WorkflowApplicationDraft" ? { drafts: "1" } : {}
  });
}

function updateSelection(id: string, value: string[]) {
  if (busy.value || !definition.value) return;
  changedNodes.value.delete(id);
  reconcile(definition.value.selections, { ...selections.value, [id]: value });
  refreshPreview();
}
function refreshPreview() {
  const current = definition.value;
  if (!current || !allowed.value || busy.value) return;
  graphRequest.reset();
  void graphRequest.run(async signal => {
    const updated = await available(current.id, signal, previewSelections());
    if (signal.aborted || definition.value !== current) return;
    if (
      !updated ||
      updated.id !== current.id ||
      updated.formDefinitionId !== current.formDefinitionId
    )
      throw Error("workflow.unavailableChoice");
    reconcile(updated.selections, selections.value);
    current.selections = updated.selections;
    current.progress = updated.progress;
  });
}

async function submit(action: "draft" | "start") {
  if (
    busy.value ||
    !allowed.value ||
    graphRequest.busy.value ||
    !definition.value ||
    !preview.value ||
    (action === "start" && !canStart.value)
  )
    return;
  await run(async (signal, key) => {
    const values = await preview.value?.applicationValues(action === "start");
    if (
      !values ||
      signal.aborted ||
      !definition.value ||
      !allowed.value ||
      (action === "start" && !canStart.value)
    )
      return;
    const body = {
      definitionId: definition.value.id,
      values,
      selections: copy(selections.value),
      ...(draft.value
        ? { draftId: draft.value.id, version: draft.value.version }
        : {})
    };
    const config = {
      signal,
      headers: { "Idempotency-Key": key({ action, body }) }
    };
    if (action === "draft") {
      const { data } = await api.workflowInstanceDraftSave({ body }, config);
      if (signal.aborted) return;
      draft.value = data;
      reselect.value = false;
      ElMessage.success(t("workflow.applicationDraftSaved"));
      await router.replace({
        name: "WorkflowApplicationDraft",
        params: { id: data.id },
        query: fromInbox.value ? { from: "inbox" } : {}
      });
    } else {
      const { data } = await api.workflowInstanceStartApplication(
        { body },
        config
      );
      if (signal.aborted) return;
      ElMessage.success(t("workflow.started"));
      if (fromInbox.value) {
        await router.replace({
          path: "/notify/message",
          query: { tab: "mine" }
        });
        return;
      }
      await router.replace({
        path: "/workflow/instance",
        query: { instanceId: data.id, mine: "1" }
      });
    }
  });
}
</script>

<template>
  <section
    ref="page"
    class="application-editor"
    :style="{ height: `${height}px` }"
  >
    <el-page-header @back="back">
      <template #content>{{
        definition?.name || t("workflow.startApplication")
      }}</template>
    </el-page-header>
    <el-alert v-if="error" :title="t(error)" type="error" :closable="false" />
    <el-skeleton v-if="busy && !definition" :rows="4" animated />
    <template v-if="definition?.form?.fields && definition.form.designer">
      <div class="application-layout">
        <section
          class="application-form"
          :aria-label="t('workflow.fillApplication')"
        >
          <div class="application-fields" tabindex="0" :inert="busy">
            <el-alert
              v-if="reselect"
              type="warning"
              :closable="false"
              :title="t('workflow.draftSelectionInvalid')"
            />
            <FormPreview
              ref="preview"
              :key="definition.id"
              :definition-id="definition.formDefinitionId"
              :fields="definition.form.fields"
              :designer="definition.form.designer"
              :choices="choices"
              :initial-values="initialValues"
              embedded
            />
            <el-form label-position="top" :disabled="busy">
              <el-form-item
                v-for="node in direct"
                :key="node.id"
                :label="
                  node.minApprovals
                    ? t('workflow.selectAtLeast', {
                        name: node.name,
                        count: node.minApprovals
                      })
                    : node.name
                "
                required
              >
                <el-select
                  v-if="node.candidates"
                  :model-value="selections[node.id] ?? []"
                  multiple
                  :multiple-limit="50"
                  filterable
                  clearable
                  :no-data-text="t('workflow.noCandidates')"
                  @update:model-value="updateSelection(node.id, $event)"
                >
                  <el-option
                    v-for="candidate in node.candidates"
                    :key="candidate.id"
                    :value="candidate.id"
                    :label="candidate.name"
                  />
                </el-select>
                <ResourceSelect
                  v-else
                  :model-value="selections[node.id] ?? []"
                  kind="users"
                  multiple
                  show-avatars
                  :disabled="busy"
                  @update:model-value="
                    updateSelection(node.id, $event as string[])
                  "
                />
                <div class="selection-status" role="status">
                  <p v-if="changedNodes.has(node.id)" class="selection-warning">
                    {{ t("workflow.removedCandidate") }}
                  </p>
                  <p v-if="insufficient(node)" class="selection-warning">
                    {{
                      t("workflow.insufficientCandidates", {
                        available: node.candidates?.length,
                        required: node.minApprovals ?? 1
                      })
                    }}
                  </p>
                  <p v-else-if="shortfall(node)">
                    {{
                      t("workflow.selectionMissing", { count: shortfall(node) })
                    }}
                  </p>
                  <el-button
                    v-if="insufficient(node)"
                    link
                    type="primary"
                    :disabled="graphRequest.busy.value"
                    @click="refreshPreview"
                    >{{ t("crud.refresh") }}</el-button
                  >
                </div>
              </el-form-item>
            </el-form>
          </div>
          <el-space wrap class="application-actions">
            <el-button
              :disabled="busy || graphRequest.busy.value"
              @click="submit('draft')"
              >{{ t("workflow.saveApplicationDraft") }}</el-button
            >
            <el-button
              type="primary"
              :loading="busy"
              :disabled="!canStart"
              @click="submit('start')"
            >
              {{ t("workflow.startApplication") }}
            </el-button>
          </el-space>
        </section>
        <aside
          class="application-diagram"
          :aria-label="t('workflow.approvalFlow')"
        >
          <h2>{{ t("workflow.approvalFlow") }}</h2>
          <el-alert
            v-if="graphRequest.error.value"
            :title="t(graphRequest.error.value)"
            type="error"
            :closable="false"
            ><el-button link @click="refreshPreview">{{
              t("workflow.retry")
            }}</el-button></el-alert
          >
          <WorkflowCanvas
            v-else-if="definition.progress"
            v-loading="graphRequest.busy.value"
            :progress="definition.progress"
            readonly
            embedded
          />
        </aside>
      </div>
    </template>
  </section>
</template>

<style scoped>
.application-editor {
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  background: var(--el-bg-color);
  border-radius: var(--el-border-radius-base);
}

.application-editor :deep(.el-page-header) {
  padding: 14px 18px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.application-layout {
  display: grid;
  flex: 1;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  min-height: 0;
}

.application-form,
.application-diagram {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}

.application-fields {
  flex: 1;
  min-height: 0;
  padding: 20px;
  overflow: auto;
  overscroll-behavior: contain;
}

.application-fields :deep(.form-preview) {
  max-width: none;
}

.selection-status {
  width: 100%;
  font-size: var(--el-font-size-small);
  line-height: 1.6;
  color: var(--el-text-color-secondary);
}

.selection-status p {
  margin: 4px 0 0;
}

.selection-warning {
  color: var(--el-color-warning-dark-2);
}

.application-actions {
  padding: 12px 20px;
  border-top: 1px solid var(--el-border-color-lighter);
}

.application-diagram {
  border-inline-start: 1px solid var(--el-border-color-lighter);
}

.application-diagram h2 {
  padding: 12px 16px;
  margin: 0;
  font-size: 14px;
}

.application-diagram :deep(.workflow-canvas) {
  flex: 1;
}

@media (width <= 850px) {
  .application-layout {
    grid-template-rows: minmax(0, 1fr) minmax(0, 0.8fr);
    grid-template-columns: minmax(0, 1fr);
  }

  .application-diagram {
    border-inline-start: 0;
    border-top: 1px solid var(--el-border-color-lighter);
  }
}
</style>
