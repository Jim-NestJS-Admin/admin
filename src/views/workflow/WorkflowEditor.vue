<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from "vue";
import { onBeforeRouteLeave, onBeforeRouteUpdate } from "vue-router";
import { onSessionReset } from "@/platform/lifecycle";
import { useDocumentLabels } from "./document-labels";
import { useI18n } from "vue-i18n";
import { ElMessage, ElMessageBox } from "element-plus";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { permission } from "@/platform/system/resources";
import { issuesFrom } from "../form/model";
import {
  allNodes,
  copy,
  newNode,
  parallelApproverBlocks,
  useRequestScope,
  type Definition,
  type Designer,
  type Field,
  type Node
} from "./model";
import {
  type Source,
  workflowBinding,
  needsFormSettings,
  clearFormSettings
} from "./binding";
import WorkflowCanvas from "./WorkflowCanvas.vue";
import NodeSettings from "./NodeSettings.vue";
import ResourceSelect from "./ResourceSelect.vue";
import { useWorkflowPublish } from "./useWorkflowPublish";
const props = defineProps<{
  record: Definition | null;
  mode: "create" | "revise" | "view";
}>();
const emit = defineEmits<{ saved: []; close: [] }>();
const { t } = useI18n();
const documentLabel = useDocumentLabels();
const { busy, error, run } = useRequestScope();
const publishVersion = useWorkflowPublish(run);
const form = ref({
  name: props.record?.name ?? "",
  description: props.record?.description ?? "",
  category: props.record?.category ?? "",
  formDefinitionId: props.record?.formDefinitionId ?? ""
});
const designer = ref<Designer>(
  copy(
    props.record?.designer ?? {
      schemaVersion: 1,
      nodes: [newNode("approve", t("workflow.nodes.approve"))]
    }
  )
);
if (props.mode === "revise" && designer.value.subprocessId) {
  const prefix = "sub" + designer.value.subprocessId + "_";
  designer.value.nodes = designer.value.nodes.filter(
    n => !n.id.startsWith(prefix)
  );
}
function chooseChild(choice: string | string[]) {
  if (typeof choice === "string" && choice)
    designer.value.subprocessId = choice;
  else delete designer.value.subprocessId;
}
const boundForm = ref<components["schemas"]["FormDefinitionRow"]>(),
  formState = ref<"loading" | "ready" | "unavailable" | "error">("unavailable"),
  formLoadAttempt = ref(0),
  nodeTab = ref<"approval" | "fields">("approval"),
  selectedId = ref(""),
  panel = ref<"workflow" | "node" | "">(""),
  valid = ref(false),
  issues = ref<string[]>([]);
const readonly = computed(() => props.mode === "view");
const business = ref(!!props.record?.businessType);
const businessType = ref(props.record?.businessType ?? undefined);
const sources = ref<Source[]>([]);
const selectedSource = computed(() =>
  sources.value.find(s => s.businessType === businessType.value)
);
const binding = computed(() =>
  workflowBinding(
    business.value,
    form.value.formDefinitionId,
    selectedSource.value
  )
);
const fields = computed<Field[]>(() =>
  business.value
    ? (selectedSource.value?.fields ?? []).map(field => ({
        ...field,
        title: t("workflow.cmsFields." + field.field)
      }))
    : (boundForm.value?.fields ?? [])
);
const dates = computed(() => {
  const linked = new Set(
    boundForm.value?.designer?.linkages?.map(rule => rule.target)
  );
  return fields.value.filter(
    f =>
      f.visible &&
      f.required &&
      (f.type === "date" || !!f.duration) &&
      !f.generated &&
      !linked.has(f.field)
  );
});
const endDates = computed(() =>
  dates.value.some(
    f => f.field === designer.value.attendanceDateField && f.duration
  )
    ? []
    : dates.value.filter(
        f => !f.duration && f.field !== designer.value.attendanceDateField
      )
);
function selectAttendanceStart(value: string | undefined) {
  if (
    !value ||
    dates.value.some(f => f.field === value && f.duration) ||
    value === designer.value.attendanceEndDateField
  )
    delete designer.value.attendanceEndDateField;
  designer.value.attendanceDateField = value || undefined;
}
function selectForm(value: unknown) {
  if (form.value.formDefinitionId !== String(value)) {
    delete designer.value.subprocessId;
    for (const node of allNodes(designer.value.nodes))
      if (node.actor?.field !== undefined) delete node.actor;
    delete designer.value.attendanceDateField;
    delete designer.value.attendanceEndDateField;
  }
  form.value.formDefinitionId = String(value);
}
async function switchTarget(value: unknown) {
  if (readonly.value || busy.value) return;
  const nodes = allNodes(designer.value.nodes);
  if (
    value === true &&
    (designer.value.subprocessId ||
      designer.value.resumeRejected ||
      designer.value.smartReview ||
      designer.value.attendanceDateField ||
      nodes.some(needsFormSettings))
  ) {
    try {
      await ElMessageBox.confirm(
        t("workflow.resetFormSettings"),
        t("workflow.target"),
        { type: "warning" }
      );
    } catch {
      return;
    }
    clearFormSettings(nodes);
    delete designer.value.attendanceDateField;
    delete designer.value.attendanceEndDateField;
  }
  if (value === true) {
    delete designer.value.subprocessId;
    delete designer.value.resumeRejected;
    delete designer.value.smartReview;
  }
  business.value = value === true;
  issues.value = [];
}
const formLabel = computed(() => {
  const record = boundForm.value;
  return [record?.name, record?.revision && `v${record.revision}`]
    .filter(Boolean)
    .join(" · ");
});
const selected = computed(() =>
  allNodes(designer.value.nodes).find(
    node =>
      node.id === selectedId.value ||
      node.branches?.some(branch => branch.id === selectedId.value)
  )
);
const drawerOpen = computed({
  get: () => panel.value !== "",
  set: (open: boolean) => {
    if (!open) {
      panel.value = "";
      selectedId.value = "";
    }
  }
});
const routingFields = computed(() =>
  allNodes(designer.value.nodes).flatMap(n =>
    n.actor?.field ? [n.actor.field] : []
  )
);
const unavailableRoutingFields = computed(() => [
  ...(boundForm.value?.designer?.linkages ?? []).map(rule => rule.target),
  ...allNodes(designer.value.nodes).flatMap(n => [
    ...(n.id !== selected.value?.id && n.actor?.field ? [n.actor.field] : []),
    ...Object.keys(n.fieldPermissions ?? {}).filter(
      k => n.fieldPermissions?.[k] === "editable"
    )
  ])
]);
const blockedMembers = computed(() => {
  if (!selected.value) return {};
  const branches = parallelApproverBlocks(
    designer.value.nodes,
    selected.value.id
  );
  return Object.fromEntries(
    Object.entries(branches).map(([id, name]) => [
      id,
      t("workflow.memberInBranch", { name })
    ])
  );
});
function openNode(id: string) {
  nodeTab.value = "approval";
  selectedId.value = id;
  panel.value = "node";
}
function bindFormForNode() {
  nodeTab.value = "fields";
  panel.value = "workflow";
}
const snapshot = () =>
  JSON.stringify({
    form: form.value,
    designer: designer.value,
    business: business.value,
    businessType: businessType.value
  });
const initial = snapshot();
let canLeave = false;
const stop = onSessionReset(() => (canLeave = true));
onBeforeUnmount(stop);
watch(
  () =>
    [
      form.value.formDefinitionId,
      business.value,
      formLoadAttempt.value
    ] as const,
  async ([id, isBusiness], _, onCleanup) => {
    boundForm.value = undefined;
    formState.value = id || isBusiness ? "loading" : "unavailable";
    if (!id && !isBusiness) return;
    const request = new AbortController();
    onCleanup(() => request.abort());
    try {
      if (isBusiness) {
        sources.value = [];
        const { data } = await api.workflowDefinitionSources(
          {},
          { signal: request.signal }
        );
        if (request.signal.aborted) return;
        sources.value = data.list;
        if (!businessType.value && data.list.length === 1)
          businessType.value = data.list[0].businessType;
        formState.value = data.list.length ? "ready" : "unavailable";
        return;
      }
      const { data } = await api.formDefinitionInfo(
        { body: { id } },
        { signal: request.signal }
      );
      if (request.signal.aborted) return;
      boundForm.value = data;
      formState.value = Array.isArray(data.fields) ? "ready" : "unavailable";
    } catch {
      if (!request.signal.aborted) formState.value = "error";
    }
  },
  { immediate: true }
);
watch(
  [form, designer, business, businessType],
  () => {
    valid.value = false;
  },
  { deep: true }
);
function replace(nodes: Node[], value: Node): Node[] {
  return nodes.map(n =>
    n.id === value.id
      ? value
      : {
          ...n,
          ...(n.branches
            ? {
                branches: n.branches.map(b => ({
                  ...b,
                  nodes: replace(b.nodes, value)
                }))
              }
            : {})
        }
  );
}
function setNode(node: Node) {
  designer.value.nodes = replace(designer.value.nodes, node);
}
function validateLocal() {
  issues.value = [];
  if (!form.value.name.trim()) issues.value.push(t("workflow.needName"));
  if (!binding.value)
    issues.value.push(
      t(business.value ? "workflow.needSource" : "workflow.needForm")
    );
  const nodes = allNodes(designer.value.nodes);
  if (!nodes.some(n => n.type === "approve"))
    issues.value.push(t("workflow.needApproval"));
  for (const node of nodes) {
    if (!node.name.trim()) issues.value.push(t("workflow.needNodeName"));
    if (
      (node.type === "approve" || node.type === "copy") &&
      (!node.actor ||
        node.actor.field === "" ||
        ((node.actor.candidateType ||
          ["users", "roles"].includes(node.actor.type)) &&
          !node.actor.ids?.length))
    )
      issues.value.push(`${node.name}：${t("workflow.needPeople")}`);
    if (node.type === "approve" && node.actor?.type === "users") {
      const blocked = parallelApproverBlocks(designer.value.nodes, node.id);
      for (const branch of new Set(
        node.actor.ids?.map(id => blocked[id]).filter(Boolean)
      ))
        issues.value.push(
          `${node.name}：${t("workflow.memberInBranch", { name: branch })}`
        );
    }
    for (const b of node.branches ?? [])
      if (!b.name.trim()) issues.value.push(t("workflow.needBranchName"));
  }
  if (!form.value.name.trim() || !binding.value) panel.value = "workflow";
  return !issues.value.length;
}
async function inspect() {
  if (!validateLocal()) return;
  await run(async signal => {
    try {
      await api.workflowDefinitionInspect(
        {
          body: {
            ...binding.value,
            designer: designer.value
          }
        },
        { signal }
      );
      valid.value = true;
    } catch (e) {
      issues.value = issuesFrom(e).map(
        i =>
          `${i.field.replace(/^data\.designer\.nodes/, "")}: ${i.messages.join("；")}`
      );
      throw e;
    }
  });
}
async function save() {
  if (!validateLocal()) return;
  await run(async (signal, key) => {
    try {
      await api.workflowDefinitionInspect(
        {
          body: {
            ...binding.value,
            designer: designer.value
          }
        },
        { signal }
      );
      const data = {
        category: form.value.category,
        description: form.value.description,
        ...binding.value,
        name: form.value.name.trim(),
        designer: designer.value
      };
      const body =
        props.mode === "revise"
          ? {
              definitionId: props.record!.id,
              baseRevision: props.record!.revision!,
              data
            }
          : { data };
      const config = { signal, headers: { "Idempotency-Key": key(body) } };
      if (props.mode === "revise")
        await api.workflowDefinitionRevise(
          {
            body: body as Parameters<
              typeof api.workflowDefinitionRevise
            >[0]["body"]
          },
          config
        );
      else await api.workflowDefinitionAdd({ body: { data } }, config);
      ElMessage.success(t("workflow.savedDraft"));
      canLeave = true;
      emit("saved");
    } catch (e) {
      issues.value = issuesFrom(e).map(i => i.messages.join("；"));
      throw e;
    }
  });
}
async function publish() {
  if (!props.record) return;
  const { id, version } = props.record;
  if (await publishVersion({ id, version })) emit("saved");
}
async function confirmLeave() {
  if (canLeave || readonly.value) return true;
  if (busy.value) return false;
  if (initial === snapshot()) return true;
  try {
    await ElMessageBox.confirm(
      t("workflow.discardConfirm"),
      t("workflow.leave"),
      { type: "warning" }
    );
    return true;
  } catch {
    return false;
  }
}
onBeforeRouteLeave(confirmLeave);
onBeforeRouteUpdate(confirmLeave);
</script>
<template>
  <section class="workflow-designer-page page-panel">
    <header class="workflow-designer-page__header">
      <el-page-header @back="emit('close')">
        <template #content>
          {{
            t(
              readonly
                ? "workflow.viewDefinition"
                : mode === "revise"
                  ? "workflow.revise"
                  : "workflow.create"
            )
          }}
        </template>
      </el-page-header>
      <div class="workflow-designer-page__actions">
        <el-space wrap
          ><el-button :disabled="busy" @click="panel = 'workflow'">{{
            t("workflow.definitionDetails")
          }}</el-button
          ><el-button
            v-if="!readonly"
            :disabled="busy"
            @click="emit('close')"
            >{{ t("crud.cancel") }}</el-button
          ><el-button
            v-if="!readonly"
            v-perm="permission('workflowDefinitionInspect')"
            :loading="busy"
            @click="inspect"
            >{{ t("workflow.inspect") }}</el-button
          ><el-button
            v-if="!readonly"
            v-perm="
              permission(
                mode === 'revise'
                  ? 'workflowDefinitionRevise'
                  : 'workflowDefinitionAdd'
              )
            "
            type="primary"
            :loading="busy"
            @click="save"
            >{{ t("workflow.saveDraft") }}</el-button
          ><el-button
            v-if="readonly && record?.status === 'draft'"
            v-perm="permission('workflowDefinitionPublish')"
            type="primary"
            :loading="busy"
            @click="publish"
            >{{ t("workflow.publish") }}</el-button
          ></el-space
        >
      </div>
    </header>
    <div v-loading="busy" class="workflow-editor">
      <el-space v-if="record" wrap
        ><el-tag>{{ record.name }}</el-tag
        ><el-tag effect="plain">v{{ record.revision }}</el-tag
        ><span class="hint">{{ record.code }}</span></el-space
      >
      <el-alert
        v-if="error || issues.length"
        :title="error ? t(error) : t('workflow.correctFields')"
        type="error"
        :closable="false"
        role="alert"
        ><ul v-if="issues.length">
          <li v-for="(issue, i) in issues" :key="i">{{ issue }}</li>
        </ul></el-alert
      >
      <el-alert
        v-if="valid"
        :title="t('workflow.inspectionPassed')"
        type="success"
        :closable="false"
      />
      <WorkflowCanvas
        v-model:nodes="designer.nodes"
        :readonly="readonly || busy"
        :active-id="selected?.id ?? ''"
        :first-field="fields[0]?.field ?? ''"
        @select="openNode"
        @details="panel = 'workflow'"
      />
    </div>
    <el-drawer
      v-model="drawerOpen"
      :title="
        panel === 'workflow'
          ? t('workflow.definitionDetails')
          : selected?.name || t('workflow.nodeSettings')
      "
      size="min(600px, 100vw)"
      append-to-body
    >
      <template v-if="panel === 'workflow'">
        <el-form label-position="top" :disabled="readonly || busy">
          <el-form-item
            :label="t('workflow.name')"
            required
            :error="
              !form.name.trim() && issues.length
                ? t('workflow.needName')
                : undefined
            "
            ><el-input v-model="form.name" maxlength="100" show-word-limit
          /></el-form-item>
          <el-form-item :label="t('workflow.target')" required>
            <el-radio-group
              :model-value="business"
              @update:model-value="switchTarget"
            >
              <el-radio-button :value="false">{{
                t("workflow.formTarget")
              }}</el-radio-button>
              <el-radio-button :value="true">{{
                t("workflow.business")
              }}</el-radio-button>
            </el-radio-group>
          </el-form-item>
          <el-form-item
            v-if="business"
            :label="t('workflow.business')"
            required
          >
            <el-select
              v-model="businessType"
              :loading="formState === 'loading'"
              :placeholder="t('workflow.needSource')"
            >
              <el-option
                v-for="source in sources"
                :key="source.businessType"
                :value="source.businessType"
                :label="
                  ![
                    'order/test',
                    'purchasing/supplier',
                    'cms/content'
                  ].includes(source.businessType)
                    ? documentLabel(source.businessType)
                    : t(
                        source.businessType === 'purchasing/supplier'
                          ? 'supplierReview.source'
                          : source.businessType === 'order/test'
                            ? 'businessRef.order_test'
                            : 'workflow.cmsContent'
                      )
                "
              />
            </el-select>
            <p v-if="selectedSource" class="hint">
              {{
                t(
                  businessType === "purchasing/supplier"
                    ? "supplierReview.hint"
                    : businessType === "order/test"
                      ? "orderReview.hint"
                      : businessType === "cms/content"
                        ? "workflow.businessHint"
                        : "businessDoc.hint"
                )
              }}
            </p>
            <el-alert
              v-else-if="formState !== 'loading'"
              type="warning"
              :closable="false"
              :title="t('workflow.noSource')"
            >
              <el-button link type="primary" @click="formLoadAttempt++">{{
                t("workflow.retry")
              }}</el-button>
            </el-alert>
          </el-form-item>
          <el-form-item v-else :label="t('workflow.formVersion')" required
            ><ResourceSelect
              :model-value="form.formDefinitionId"
              kind="forms"
              :disabled="readonly || busy"
              @update:model-value="selectForm"
          /></el-form-item>
          <el-form-item
            v-if="!business && (dates.length || designer.attendanceDateField)"
            :label="t('workflow.attendanceField')"
          >
            <el-select
              :aria-label="t('workflow.attendanceField')"
              :model-value="designer.attendanceDateField"
              clearable
              :placeholder="t('workflow.noAttendance')"
              :disabled="readonly || busy"
              @update:model-value="selectAttendanceStart"
            >
              <el-option
                v-for="f in dates"
                :key="f.field"
                :label="f.title"
                :value="f.field"
              />
            </el-select>
          </el-form-item>
          <el-form-item
            v-if="
              !business &&
              designer.attendanceDateField &&
              (endDates.length || designer.attendanceEndDateField)
            "
            :label="t('workflow.attendanceEndField')"
          >
            <el-select
              :aria-label="t('workflow.attendanceEndField')"
              :model-value="designer.attendanceEndDateField"
              clearable
              :placeholder="t('workflow.attendanceSingleDay')"
              :disabled="readonly || busy"
              @update:model-value="
                designer.attendanceEndDateField = $event || undefined
              "
            >
              <el-option
                v-for="f in endDates"
                :key="f.field"
                :label="f.title"
                :value="f.field"
              />
            </el-select>
            <p class="hint">{{ t("workflow.attendancePeriodHint") }}</p>
          </el-form-item>
          <el-form-item v-if="!business" :label="t('workflow.smartReview')">
            <el-switch
              :model-value="designer.smartReview ?? false"
              :disabled="
                readonly ||
                busy ||
                !!designer.subprocessId ||
                !!designer.resumeRejected
              "
              @update:model-value="
                designer.smartReview = Boolean($event) || undefined
              "
            />
            <p class="hint">{{ t("workflow.smartHelp") }}</p>
          </el-form-item>
          <el-form-item v-if="!business" :label="t('workflow.resumeRejected')">
            <el-switch
              :model-value="designer.resumeRejected ?? false"
              :disabled="
                readonly ||
                busy ||
                !!designer.subprocessId ||
                !!designer.smartReview
              "
              @update:model-value="
                designer.resumeRejected = Boolean($event) || undefined
              "
            />
            <p class="hint">{{ t("workflow.resumeHelp") }}</p>
          </el-form-item>
          <el-form-item
            v-if="!business && form.formDefinitionId"
            v-perm="permission('workflowDefinitionInfo')"
            :label="t('workflow.subprocess')"
          >
            <ResourceSelect
              :key="form.formDefinitionId"
              kind="workflows"
              subprocess
              :parent-code="record?.code"
              :definition-id="form.formDefinitionId"
              :model-value="designer.subprocessId ?? ''"
              :disabled="
                readonly ||
                busy ||
                !!designer.resumeRejected ||
                !!designer.smartReview
              "
              @update:model-value="chooseChild"
            />
            <p class="hint">{{ t("workflow.subprocessHelp") }}</p>
          </el-form-item>
          <el-form-item :label="t('workflow.applicationCategory')">
            <el-input v-model="form.category" maxlength="50" />
          </el-form-item>
          <el-form-item :label="t('workflow.description')"
            ><el-input
              v-model="form.description"
              type="textarea"
              maxlength="500"
              show-word-limit
              :rows="2"
          /></el-form-item>
        </el-form>
        <p class="hint">{{ t("workflow.immutableHint") }}</p>
        <el-button
          v-if="selected && nodeTab === 'fields'"
          @click="panel = 'node'"
        >
          {{ t("workflow.returnToFieldPermissions") }}
        </el-button>
      </template>
      <NodeSettings
        v-else-if="selected"
        :key="selected.id"
        :model-value="selected"
        :fields="fields"
        :business="business"
        :form-definition-id="form.formDefinitionId"
        :form-label="formLabel"
        :form-state="formState"
        :initial-tab="nodeTab"
        :routing-fields="routingFields"
        :unavailable-routing-fields="unavailableRoutingFields"
        :blocked-members="blockedMembers"
        :readonly="readonly || busy"
        @update:model-value="setNode"
        @bind-form="bindFormForNode"
        @retry-form="formLoadAttempt++"
      />
    </el-drawer>
  </section>
</template>
<style scoped>
.workflow-designer-page {
  min-width: 0;
  overflow: hidden;
}

.workflow-designer-page__header {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.workflow-editor > .el-alert,
.workflow-editor > .el-space {
  margin: 12px 16px;
}

.hint {
  font-size: 13px;
  line-height: 1.6;
  color: var(--el-text-color-secondary);
}
</style>
