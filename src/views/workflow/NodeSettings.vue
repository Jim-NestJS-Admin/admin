<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { api } from "@/api/client";
import { useI18n } from "vue-i18n";
import {
  addWorkflowBranch,
  copy,
  type Node,
  type Field,
  type Branch
} from "./model";
import { nodeRequirement, taskFormBinding } from "./task-forms";
import ResourceSelect from "./ResourceSelect.vue";
import ConditionEditor from "./ConditionEditor.vue";
const props = defineProps<{
  modelValue: Node;
  fields: Field[];
  business?: boolean;
  formDefinitionId: string;
  formLabel: string;
  formState: "loading" | "ready" | "unavailable" | "error";
  initialTab: "approval" | "fields";
  routingFields?: string[];
  unavailableRoutingFields?: string[];
  blockedMembers?: Record<string, string>;
  readonly?: boolean;
}>();
const emit = defineEmits<{
  "update:modelValue": [value: Node];
  "bind-form": [];
  "retry-form": [];
}>();
const routed = computed(() => props.modelValue.actor?.field !== undefined);
const sourceKind = computed(() => {
  const actor = props.modelValue.actor;
  if (!routed.value) return actor?.candidateType ?? "unrestricted";
  return actor?.candidateType === "orgs"
    ? "fieldLeader"
    : actor?.candidateType === "roles"
      ? "fieldRole"
      : "fieldMember";
});
function selectScope(kind: string) {
  const route = kind.startsWith("field");
  const candidateType =
    kind === "fieldLeader"
      ? "orgs"
      : kind === "fieldRole" || kind === "roles"
        ? "roles"
        : "users";
  set({
    actor:
      kind === "unrestricted"
        ? { type: "self_select" }
        : {
            type: "self_select",
            candidateType,
            ids: [],
            ...(route ? { field: "" } : {})
          },
    ...(route
      ? {
          allowTransfer: false,
          allowDelegation: false,
          allowCollaboration: false,
          empty: "stop",
          skipRepeated: false,
          minApprovals: undefined,
          timeout: props.modelValue.timeout
            ? { ...props.modelValue.timeout, action: "remind" }
            : undefined
        }
      : {})
  });
}
const routeFields = computed(() =>
  props.fields.filter(
    f =>
      !props.unavailableRoutingFields?.includes(f.field) &&
      f.component === "input" &&
      f.type === "string" &&
      f.visible &&
      f.required &&
      !f.generated &&
      !f.business &&
      !f.reference &&
      !f.multilingual &&
      !f.multiple
  )
);
const previewFields = ref<Field[]>([]);
const formError = ref(false);
watch(
  () => props.modelValue.taskFormId,
  async (id, _, onCleanup) => {
    previewFields.value = [];
    formError.value = false;
    if (!id) return;
    const c = new AbortController();
    onCleanup(() => c.abort());
    try {
      const { data } = await api.formDefinitionInfo(
        { body: { id } },
        { signal: c.signal }
      );
      if (!c.signal.aborted) previewFields.value = data.fields ?? [];
    } catch {
      if (!c.signal.aborted) formError.value = true;
    }
  },
  { immediate: true }
);
function chooseTaskForm(value: string | string[]) {
  const id = typeof value === "string" ? value : "";
  set(taskFormBinding(id, props.modelValue.empty));
}
const tab = ref<string | number>(props.initialTab);
const { t, locale } = useI18n();
const hooks = ref<
  import("@/api/schema").components["schemas"]["WorkflowHookInfo"][]
>([]);
const hookError = ref(false);
const hookAttempt = ref(0);
watch(
  () => [tab.value, props.modelValue.type, hookAttempt.value],
  async ([active, type], _, onCleanup) => {
    if (active !== "advanced" || type !== "approve") return;
    const request = new AbortController();
    onCleanup(() => request.abort());
    hookError.value = false;
    hooks.value = [];
    try {
      const { data } = await api.workflowDefinitionHooks(
        {},
        { signal: request.signal }
      );
      if (!request.signal.aborted) hooks.value = data.list;
    } catch {
      if (!request.signal.aborted) hookError.value = true;
    }
  }
);
function set(change: Partial<Node>) {
  const next = { ...copy(props.modelValue), ...change };
  if (next.claimPool && !["users", "roles"].includes(next.actor?.type ?? ""))
    delete next.claimPool;
  emit("update:modelValue", next);
}
function branch(index: number, change: Partial<Branch>) {
  const branches = copy(props.modelValue.branches ?? []);
  Object.assign(branches[index], change);
  set({ branches });
}
function addBranch() {
  const node = copy(props.modelValue);
  addWorkflowBranch(
    node,
    `${t("workflow.branch")} ${(node.branches?.length ?? 0) + 1}`,
    props.fields[0]?.field ?? ""
  );
  emit("update:modelValue", node);
}
function removeBranch(index: number) {
  const branches = copy(props.modelValue.branches ?? []);
  branches.splice(index, 1);
  set({ branches });
}
const manual = computed(() =>
  Boolean(
    props.modelValue.minApprovals ||
      props.modelValue.taskFormId ||
      props.modelValue.requiredFields?.length ||
      props.modelValue.hooks?.length
  )
);
function fieldState(key: string, state: string) {
  const fieldPermissions = copy(props.modelValue.fieldPermissions ?? {});
  if (state === "normal") delete fieldPermissions[key];
  else
    fieldPermissions[key] = state as NonNullable<
      Node["fieldPermissions"]
    >[string];
  set({
    fieldPermissions,
    ...(state !== "editable"
      ? nodeRequirement(props.modelValue, key, false)
      : {})
  });
}
</script>
<template>
  <div class="node-settings">
    <el-tabs
      v-if="modelValue.type === 'approve' || modelValue.type === 'copy'"
      v-model="tab"
      stretch
    >
      <el-tab-pane name="approval" :label="t('workflow.approvalSettings')">
        <el-form label-position="top" :disabled="readonly">
          <el-form-item :label="t('workflow.nodeName')" required
            ><el-input
              :model-value="modelValue.name"
              maxlength="50"
              show-word-limit
              @update:model-value="set({ name: $event })"
          /></el-form-item>
          <el-form-item :label="t('workflow.delivery')">
            <el-select
              :model-value="modelValue.notification ?? 'configured'"
              @update:model-value="set({ notification: $event })"
            >
              <el-option
                v-for="key in ['configured', 'inbox']"
                :key="key"
                :value="key"
                :label="t('workflow.channel.' + key)"
              /> </el-select
          ></el-form-item>
          <el-form-item :label="t('workflow.actorSource')" required
            ><el-select
              :model-value="modelValue.actor?.type"
              @update:model-value="
                set({
                  minApprovals: ['users', 'roles', 'self_select'].includes(
                    $event
                  )
                    ? modelValue.minApprovals
                    : undefined,
                  actor: {
                    type: $event,
                    ...(['users', 'roles'].includes($event) ? { ids: [] } : {}),
                    ...(['supervisor', 'department_leader'].includes($event)
                      ? { level: 1 }
                      : {})
                  }
                })
              "
              ><el-option
                v-for="kind in [
                  'users',
                  'roles',
                  'department_leader',
                  'supervisor',
                  ...(business ? [] : ['self_select']),
                  'applicant'
                ]"
                :key="kind"
                :value="kind"
                :label="t(`workflow.actors.${kind}`)" /></el-select
          ></el-form-item>
          <template v-if="modelValue.actor?.type === 'self_select'">
            <el-form-item :label="t('workflow.candidateScope')">
              <el-select
                :model-value="sourceKind"
                @update:model-value="selectScope"
              >
                <el-option
                  value="unrestricted"
                  :label="t('workflow.allCandidates')"
                />
                <el-option
                  v-for="kind in ['users', 'roles']"
                  :key="kind"
                  :value="kind"
                  :label="t('workflow.actors.' + kind)"
                />
                <el-option
                  v-for="kind in modelValue.type === 'approve'
                    ? ['fieldMember', 'fieldRole', 'fieldLeader']
                    : []"
                  :key="kind"
                  :value="kind"
                  :label="t('workflow.' + kind)"
                />
              </el-select>
            </el-form-item>
            <el-form-item
              v-if="routed"
              required
              :label="t('workflow.routingField')"
            >
              <el-select
                :model-value="modelValue.actor.field"
                @update:model-value="
                  set({ actor: { ...modelValue.actor!, field: $event } })
                "
              >
                <el-option
                  v-for="f in routeFields"
                  :key="f.field"
                  :value="f.field"
                  :label="f.title"
                />
              </el-select>
              <small>{{ t("workflow.routingHelp") }}</small>
            </el-form-item>
          </template>
          <el-form-item
            v-if="
              modelValue.actor &&
              (modelValue.actor.candidateType ||
                ['users', 'roles'].includes(modelValue.actor.type))
            "
            :label="
              t(
                modelValue.actor.candidateType === 'orgs'
                  ? 'workflow.routingOrgs'
                  : 'workflow.people'
              )
            "
            required
            ><ResourceSelect
              :key="modelValue.actor.candidateType ?? modelValue.actor.type"
              :kind="
                modelValue.actor.candidateType ??
                (modelValue.actor.type === 'roles' ? 'roles' : 'users')
              "
              :model-value="modelValue.actor.ids ?? []"
              multiple
              :disabled="readonly"
              :blocked-members="
                modelValue.type === 'approve' ? blockedMembers : undefined
              "
              show-avatars
              @update:model-value="
                set({
                  actor: { ...modelValue.actor!, ids: $event as string[] }
                })
              "
          /></el-form-item>
          <el-form-item
            v-if="
              modelValue.actor &&
              ['supervisor', 'department_leader'].includes(
                modelValue.actor.type
              )
            "
            :label="t('workflow.level')"
            ><el-input-number
              :model-value="modelValue.actor.level ?? 1"
              :min="1"
              :max="10"
              @update:model-value="
                set({ actor: { ...modelValue.actor!, level: $event ?? 1 } })
              "
          /></el-form-item>
          <template v-if="modelValue.type === 'approve' && !routed">
            <el-form-item
              v-if="['users', 'roles'].includes(modelValue.actor?.type ?? '')"
              :label="t('workflow.pool')"
            >
              <el-switch
                :model-value="!!modelValue.claimPool"
                @update:model-value="
                  set(
                    $event
                      ? {
                          claimPool: true,
                          mode: 'any',
                          empty: 'stop',
                          minApprovals: undefined,
                          timeout: undefined,
                          allowTransfer: false,
                          allowDelegation: false,
                          allowCollaboration: false,
                          skipRepeated: false
                        }
                      : { claimPool: undefined }
                  )
                "
              />
              <p class="hint">{{ t("workflow.poolHint") }}</p></el-form-item
            >
            <el-form-item :label="t('workflow.approvalMode')"
              ><el-select
                :disabled="modelValue.claimPool"
                :model-value="modelValue.mode"
                @update:model-value="
                  set({ mode: $event, minApprovals: undefined })
                "
                ><el-option
                  v-for="kind in ['sequential', 'all', 'any']"
                  :key="kind"
                  :value="kind"
                  :label="t(`workflow.modes.${kind}`)" /></el-select
            ></el-form-item>
            <template
              v-if="
                !routed &&
                modelValue.mode === 'all' &&
                modelValue.actor &&
                ['users', 'roles', 'self_select'].includes(
                  modelValue.actor.type
                )
              "
            >
              <el-form-item :label="t('workflow.useMinimum')">
                <el-switch
                  :model-value="!!modelValue.minApprovals"
                  @update:model-value="
                    set(
                      $event
                        ? {
                            minApprovals: 2,
                            skipRepeated: false,
                            empty: 'stop'
                          }
                        : { minApprovals: undefined }
                    )
                  "
                />
              </el-form-item>
              <template v-if="modelValue.minApprovals">
                <el-form-item :label="t('workflow.minimum')" required
                  ><el-input-number
                    :model-value="modelValue.minApprovals"
                    :min="2"
                    :max="50"
                    :precision="0"
                    :value-on-clear="2"
                    @update:model-value="set({ minApprovals: $event ?? 2 })"
                /></el-form-item>
                <p class="hint">{{ t("workflow.minimumHelp") }}</p>
              </template></template
            >
          </template>
        </el-form>
      </el-tab-pane>
      <el-tab-pane
        v-if="modelValue.type === 'approve'"
        name="taskForm"
        :label="t('workflow.taskForm')"
      >
        <el-form label-position="top" :disabled="readonly">
          <el-form-item :label="t('workflow.formVersion')">
            <ResourceSelect
              :model-value="modelValue.taskFormId ?? ''"
              kind="forms"
              :disabled="readonly"
              @update:model-value="chooseTaskForm"
            />
          </el-form-item>
          <p class="hint">{{ t("workflow.taskFormHelp") }}</p>
          <template v-if="modelValue.taskFormId">
            <el-alert
              v-if="formError"
              type="warning"
              :title="t('workflow.boundFormLoadError')"
              :closable="false"
            />
            <section v-else class="task-form-preview">
              <strong>{{ t("workflow.taskPreview") }}</strong>
              <div
                v-for="field in previewFields.filter(item => item.visible)"
                :key="field.field"
              >
                <span>{{ field.title }}</span>
                <el-text v-if="field.required" size="small" type="primary">{{
                  t("workflow.taskFormRequired")
                }}</el-text>
              </div>
            </section>
            <p class="hint">{{ t("workflow.taskFormPolicy") }}</p>
          </template>
          <el-divider />
          <el-form-item :label="t('workflow.taskFormGrant')">
            <el-switch
              :model-value="modelValue.reviewForms ?? false"
              @update:model-value="set({ reviewForms: Boolean($event) })"
            />
          </el-form-item>
          <p class="hint">{{ t("workflow.taskFormGrantHint") }}</p>
        </el-form>
      </el-tab-pane>
      <el-tab-pane
        name="fields"
        :label="
          t(
            business ? 'workflow.sourceFields' : 'workflow.formFieldPermissions'
          )
        "
      >
        <div v-if="business" class="form-context">
          <p>{{ t("workflow.readOnlySource") }}</p>
          <el-space wrap
            ><el-tag
              v-for="field in fields"
              :key="field.field"
              effect="plain"
              >{{ field.title }}</el-tag
            ></el-space
          >
        </div>
        <div v-else-if="!formDefinitionId" class="form-context">
          <el-alert
            :title="t('workflow.noBoundForm')"
            type="info"
            :closable="false"
          />
          <el-button
            v-if="!readonly"
            link
            type="primary"
            @click="emit('bind-form')"
          >
            {{ t("workflow.formVersion") }}
          </el-button>
        </div>
        <el-skeleton v-else-if="formState === 'loading'" :rows="3" animated />
        <div v-else-if="formState !== 'ready'" class="form-context">
          <el-alert
            :title="
              t(
                formState === 'error'
                  ? 'workflow.boundFormLoadError'
                  : 'workflow.boundFormUnavailable'
              )
            "
            type="warning"
            :closable="false"
          />
          <el-button
            v-if="formState === 'error'"
            link
            type="primary"
            @click="emit('retry-form')"
          >
            {{ t("workflow.retry") }}
          </el-button>
        </div>
        <template v-else>
          <p class="form-context">
            {{ t("workflow.boundForm", { form: formLabel }) }}
          </p>
          <p class="hint">
            {{ t("workflow.fieldPermissionHint") }}
            <template v-if="modelValue.type === 'approve'">{{
              t("workflow.nodeRequiredHint")
            }}</template>
          </p>
          <el-form label-position="top" :disabled="readonly">
            <el-form-item
              v-for="field in fields"
              :key="field.field"
              :label="field.title"
              ><div class="node-field">
                <el-select
                  :aria-label="field.title"
                  :model-value="
                    modelValue.fieldPermissions?.[field.field] ?? 'normal'
                  "
                  @update:model-value="fieldState(field.field, $event)"
                  ><el-option
                    v-for="state in [
                      'normal',
                      'editable',
                      'readonly',
                      'masked',
                      'hidden'
                    ]"
                    :key="state"
                    :value="state"
                    :disabled="
                      state === 'editable' &&
                      (routingFields?.includes(field.field) ||
                        Boolean(field.generated) ||
                        !field.visible ||
                        modelValue.type === 'copy')
                    "
                    :label="t(`workflow.fields.${state}`)"
                /></el-select>
                <el-checkbox
                  v-if="modelValue.type === 'approve'"
                  :aria-label="field.title + ' ' + t('workflow.nodeRequired')"
                  :disabled="
                    modelValue.fieldPermissions?.[field.field] !== 'editable' ||
                    Boolean(field.generated) ||
                    !field.visible
                  "
                  :model-value="
                    modelValue.requiredFields?.includes(field.field) ?? false
                  "
                  @change="
                    set(
                      nodeRequirement(modelValue, field.field, Boolean($event))
                    )
                  "
                  >{{ t("workflow.nodeRequired") }}</el-checkbox
                >
              </div></el-form-item
            >
          </el-form>
        </template>
      </el-tab-pane>
      <el-tab-pane
        v-if="modelValue.type === 'approve'"
        name="advanced"
        :label="t('workflow.advancedSettings')"
      >
        <el-form label-position="top" :disabled="readonly">
          <template v-if="!business">
            <el-form-item :label="t('workflow.allowDelegation')">
              <el-switch
                :disabled="routed || modelValue.claimPool"
                :model-value="!!modelValue.allowDelegation"
                @update:model-value="
                  set({ allowDelegation: Boolean($event) || undefined })
                "
              />
            </el-form-item>
            <p v-if="modelValue.allowDelegation" class="hint">
              {{ t("workflow.delegationHelp") }}
            </p>
            <el-form-item :label="t('workflow.allowCollaboration')">
              <el-switch
                :disabled="routed || modelValue.claimPool"
                :model-value="!!modelValue.allowCollaboration"
                @update:model-value="
                  set({ allowCollaboration: Boolean($event) || undefined })
                "
              />
            </el-form-item>
            <p v-if="modelValue.allowCollaboration" class="hint">
              {{ t("workflow.collaborationHelp") }}
            </p>
          </template>
          <el-form-item class="hook-field" :label="t('workflow.nodeHooks')">
            <el-select
              multiple
              clearable
              :multiple-limit="8"
              :model-value="modelValue.hooks ?? []"
              :disabled="hookError || !hooks.length"
              :placeholder="t('workflow.hooksHint')"
              @update:model-value="
                keys =>
                  set(
                    keys.length
                      ? { hooks: keys, empty: 'stop', skipRepeated: false }
                      : { hooks: undefined }
                  )
              "
            >
              <el-option
                v-for="h in hooks"
                :key="h.key"
                :value="h.key"
                :label="
                  t('workflow.' + h.phase) +
                  ' · ' +
                  (locale.startsWith('zh') ? h.title : h.titleEn)
                "
              />
            </el-select>
            <el-button
              v-if="hookError"
              link
              type="primary"
              @click="hookAttempt++"
              >{{ t("workflow.hooksRetry") }}</el-button
            >
            <p v-else-if="modelValue.hooks?.length" class="hint">
              {{ t("workflow.hookManual") }}
            </p>
          </el-form-item>
          <el-form-item :label="t('workflow.allowTransfer')"
            ><el-switch
              :disabled="routed || modelValue.claimPool"
              :model-value="modelValue.allowTransfer !== false"
              @update:model-value="set({ allowTransfer: Boolean($event) })"
          /></el-form-item>
          <el-form-item :label="t('workflow.requireRejectComment')"
            ><el-switch
              :model-value="modelValue.requireRejectComment === true"
              @update:model-value="
                set({ requireRejectComment: Boolean($event) })
              "
          /></el-form-item>
          <el-form-item :label="t('workflow.emptyPolicy')"
            ><el-select
              :disabled="
                routed ||
                modelValue.claimPool ||
                !!modelValue.minApprovals ||
                !!modelValue.hooks?.length
              "
              :model-value="modelValue.empty ?? 'stop'"
              @update:model-value="set({ empty: $event })"
              ><el-option
                v-for="kind in ['stop', 'pass', 'administrator']"
                :key="kind"
                :value="kind"
                :disabled="kind === 'pass' && manual"
                :label="t(`workflow.empty.${kind}`)" /></el-select
          ></el-form-item>
          <p class="hint">{{ t("workflow.emptyPolicyHint") }}</p>
          <el-form-item :label="t('workflow.skipRepeated')"
            ><el-switch
              :disabled="routed || manual || modelValue.claimPool"
              :model-value="modelValue.skipRepeated"
              @update:model-value="set({ skipRepeated: Boolean($event) })"
          /></el-form-item>
          <p class="hint">{{ t("workflow.skipRepeatedHint") }}</p>
          <el-form-item :label="t('workflow.timeout')"
            ><el-switch
              :disabled="modelValue.claimPool"
              :model-value="Boolean(modelValue.timeout)"
              @update:model-value="
                set({
                  timeout: $event
                    ? { minutes: 60, action: 'remind' }
                    : undefined
                })
              "
          /></el-form-item>
          <el-form-item
            v-if="modelValue.timeout"
            :label="t('workflow.timeoutMinutes')"
            ><el-input-number
              :model-value="modelValue.timeout.minutes"
              :precision="0"
              :min="1"
              :max="525600"
              @update:model-value="
                set({
                  timeout: {
                    ...modelValue.timeout!,
                    minutes: $event ?? 1,
                    advanceMinutes:
                      Math.min(
                        modelValue.timeout!.advanceMinutes ?? 0,
                        ($event ?? 1) - 1
                      ) || undefined
                  }
                })
              "
          /></el-form-item>
          <el-form-item
            v-if="modelValue.timeout"
            :label="t('workflow.timeoutAction')"
            ><el-select
              :model-value="modelValue.timeout.action"
              @update:model-value="
                set({
                  timeout: {
                    ...modelValue.timeout!,
                    action: $event,
                    repeatCount: undefined,
                    repeatMinutes: undefined
                  }
                })
              "
              ><el-option
                value="remind"
                :label="t('workflow.remind')" /><el-option
                :disabled="routed || modelValue.claimPool"
                value="supervisor"
                :label="t('workflow.transferSupervisor')" /></el-select
          ></el-form-item>
          <template v-if="modelValue.timeout">
            <el-form-item :label="t('workflow.advanceMinutes')">
              <el-input-number
                :model-value="modelValue.timeout.advanceMinutes ?? 0"
                :min="0"
                :max="modelValue.timeout.minutes - 1"
                :precision="0"
                @update:model-value="
                  set({
                    timeout: {
                      ...modelValue.timeout!,
                      advanceMinutes: $event || undefined
                    }
                  })
                "
              />
            </el-form-item>
            <template v-if="modelValue.timeout.action === 'remind'">
              <el-form-item :label="t('workflow.repeatCount')">
                <el-input-number
                  :model-value="modelValue.timeout.repeatCount ?? 0"
                  :min="0"
                  :max="5"
                  :precision="0"
                  @update:model-value="
                    set({
                      timeout: {
                        ...modelValue.timeout!,
                        repeatCount: $event || undefined,
                        repeatMinutes: $event
                          ? (modelValue.timeout!.repeatMinutes ?? 30)
                          : undefined
                      }
                    })
                  "
                />
              </el-form-item>
              <el-form-item
                v-if="modelValue.timeout.repeatCount"
                :label="t('workflow.repeatMinutes')"
              >
                <el-input-number
                  :model-value="modelValue.timeout.repeatMinutes"
                  :min="1"
                  :max="525600"
                  :precision="0"
                  @update:model-value="
                    set({
                      timeout: {
                        ...modelValue.timeout!,
                        repeatMinutes: $event || 1
                      }
                    })
                  "
                />
              </el-form-item>
            </template>
          </template>
          <p class="hint">
            {{
              t(
                modelValue.timeout?.action === "supervisor"
                  ? "workflow.timeoutSupervisorHint"
                  : "workflow.timeoutHint"
              )
            }}
          </p>
        </el-form>
      </el-tab-pane>
    </el-tabs>
    <el-form v-else label-position="top" :disabled="readonly">
      <el-form-item :label="t('workflow.nodeName')" required
        ><el-input
          :model-value="modelValue.name"
          maxlength="50"
          show-word-limit
          @update:model-value="set({ name: $event })"
      /></el-form-item>
      <template v-if="modelValue.branches">
        <section
          v-for="(b, i) in modelValue.branches"
          :key="b.id"
          class="branch-settings"
        >
          <el-form-item
            :label="
              b.default ? t('workflow.defaultBranch') : t('workflow.branchName')
            "
            required
            ><el-input
              :model-value="b.name"
              maxlength="50"
              @update:model-value="branch(i, { name: $event })"
          /></el-form-item>
          <ConditionEditor
            v-if="b.condition"
            :model-value="b.condition"
            :fields="fields"
            :disabled="readonly"
            @update:model-value="branch(i, { condition: $event })"
          />
          <el-button
            v-if="!b.default"
            link
            type="danger"
            :disabled="readonly || modelValue.branches.length <= 2"
            @click="removeBranch(i)"
            >{{ t("workflow.removeBranch") }}</el-button
          >
        </section>
        <el-button
          :disabled="readonly || modelValue.branches.length >= 10"
          @click="addBranch"
          >{{ t("workflow.addBranch") }}</el-button
        >
      </template>
    </el-form>
  </div>
</template>
<style scoped>
.task-form-preview {
  padding: 14px 16px;
  margin: 16px 0;
  font-size: 14px;
  border: 1px solid var(--el-border-color-light);
  border-radius: 8px;
}

.task-form-preview div {
  display: flex;
  gap: 8px;
  justify-content: space-between;
  margin-top: 10px;
  color: var(--el-text-color-regular);
  overflow-wrap: anywhere;
}

.node-settings :deep(.el-select),
.node-settings :deep(.el-input-number) {
  width: 100%;
}

.node-field {
  display: flex;
  gap: 12px;
  align-items: center;
  width: 100%;
}

.node-field :deep(.el-select) {
  flex: 1;
  min-width: 0;
}

.branch-settings {
  padding: 12px 0;
  border-top: 1px solid var(--el-border-color-lighter);
}

.form-context {
  margin-bottom: 12px;
}

.hint {
  margin-bottom: 16px;
  font-size: 12px;
  line-height: 1.6;
  color: var(--el-text-color-secondary);
}

.hook-field :deep(.el-tag__content),
.hook-field :deep(.el-select__tags-text) {
  overflow-wrap: anywhere;
  white-space: normal;
}

.hook-field :deep(.el-tag) {
  height: auto;
  padding-block: 3px;
  line-height: 1.5;
}
</style>
