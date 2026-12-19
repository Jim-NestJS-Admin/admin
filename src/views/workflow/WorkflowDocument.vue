<script setup lang="ts">
import DeadlineTag from "../workflow/DeadlineTag.vue";
import { formUploads } from "../form/uploads";
import {
  computed,
  ref,
  nextTick,
  onBeforeUnmount,
  onDeactivated,
  provide,
  watch
} from "vue";
import { useI18n } from "vue-i18n";
import {
  ElDrawer,
  ElMessage,
  type UploadRequestOptions,
  type UploadUserFile
} from "element-plus";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { generatedCrud } from "@/platform/generated-crud";
import { useUserStoreHook } from "@/store/modules/user";
import { useWorkflowCounts } from "@/store/modules/workflow-counts";
import { onSessionReset } from "@/platform/lifecycle";
import type {
  CrudPort,
  CrudRecord,
  CrudSavedChoices,
  CrudSchema
} from "@/components/Crud/types";
import { defaultCell } from "@/components/Crud/model.mjs";
import CrudPage from "@/components/Crud/CrudPage.vue";
import MemberPicker from "@/components/MemberPicker/index.vue";
import { issuesFrom } from "../form/model";
import {
  useRequestScope,
  copy,
  pendingNodes,
  type Document,
  type Task
} from "./model";
import { editableAnswers, issueTitle } from "./task-forms";
import DocumentPane from "./DocumentPane.vue";
import DocumentFields from "./DocumentFields.vue";
import SubmissionHistory from "./SubmissionHistory.vue";
import ReviewTrail from "./ReviewTrail.vue";
import ReviewSnapshot from "./ReviewSnapshot.vue";
import ContentReference from "@/components/ContentReference.vue";
import WorkflowCanvas from "./WorkflowCanvas.vue";
import { workflowMemberDirectory } from "./member-directory";
const props = defineProps<{
  instanceId: string;
  taskId?: string;
  inline?: boolean;
  historyTab?: "progress" | "records";
}>();
const emit = defineEmits<{ close: []; changed: []; loaded: [name: string] }>();
const { t } = useI18n();
const user = useUserStoreHook();
const workflowCounts = useWorkflowCounts();
const { busy, error, run } = useRequestScope();
const document = ref<Document>(),
  task = ref<Task>(),
  values = ref<Record<string, unknown>>({}),
  taskValues = ref<Record<string, unknown>>({}),
  original = ref<Record<string, unknown>>({}),
  patch = ref<Record<string, unknown>>({});
const currentNodes = computed(() =>
  pendingNodes(document.value?.progress ?? [])
);
const expandedForms = ref<string[]>([]);
const detailTab = ref<string>(props.historyTab ?? "form");
const inspect = ref<{ id: string; tab: "progress" | "records" }>();
const nodeNames = computed(() => {
  const names = new Map<string, string>();
  function visit(nodes: Document["progress"]) {
    for (const node of nodes) {
      names.set(node.id, node.name);
      for (const branch of node.branches ?? []) visit(branch.nodes);
    }
  }
  visit(document.value?.progress ?? []);
  return names;
});
const operations = {
  approve: "workflowTaskApprove",
  reject: "workflowTaskReject",
  recall: "workflowTaskRecall",
  rework: "workflowTaskRework",
  transfer: "workflowTaskTransfer",
  sign: "workflowTaskTransfer",
  consult: "workflowTaskTransfer",
  resubmit: "workflowInstanceResubmit",
  withdraw: "workflowInstanceWithdraw",
  urge: "workflowInstanceUrge"
} as const;
type Action = keyof typeof operations;
const actionStyles = {
  approve: "success",
  reject: "danger",
  recall: "warning",
  rework: "warning",
  resubmit: "primary",
  withdraw: "danger",
  urge: "primary"
} as const;
const commentInput = ref<{ focus: () => void }>();
const missingComment = ref("");
const comment = ref(""),
  activeAction = ref<Action>();
const attachments = ref<{ id: string; name: string; uid: number }[]>([]),
  uploads = ref<UploadUserFile[]>([]),
  uploading = ref(0),
  issues = ref<string[]>([]),
  previewing = ref(false),
  previewError = ref("");
provide(formUploads, uploading);
const fieldForm = ref<InstanceType<typeof DocumentFields>>(),
  taskFields = ref<InstanceType<typeof DocumentFields>>(),
  records = ref<InstanceType<typeof CrudPage>>();
let previewRequest: AbortController | undefined,
  previewTimer: ReturnType<typeof setTimeout> | undefined;
const uploadRequests = new Set<AbortController>();
const own = computed(
  () => document.value?.instance.applicantId === user.userId
);
const supplierReview = computed(
  () => document.value?.instance.businessType === "purchasing/supplier"
);
const reviewKey = computed(() =>
  supplierReview.value
    ? "supplierReview"
    : document.value?.instance.businessType === "order/test"
      ? "orderReview"
      : "businessDoc"
);
const reviewDocument = computed(
  () =>
    !!document.value?.instance.businessType &&
    !["form/submission", "cms/content"].includes(
      document.value.instance.businessType
    )
);
const readableVersion = ref<string>();
const canAct = computed(
  () =>
    (reviewDocument.value
      ? !!document.value?.businessSnapshot
      : !document.value?.businessVersionId ||
        readableVersion.value === document.value.businessVersionId) &&
    task.value?.kind === "approve" &&
    task.value.status === "pending" &&
    task.value.round === document.value?.instance.round &&
    document.value?.instance.status === "running"
);
const cmsReview = computed(
  () => document.value?.instance.businessType === "cms/content"
);
const originalVersion = computed(() => {
  const doc = document.value;
  if (!doc || !cmsReview.value) return;
  if (doc.businessVersionId) return doc.businessVersionId;
  if (
    !doc.form ||
    // 仅兼容字段完整可读的旧标题表单。隐藏或脱敏的引用不能通过原稿卡片重新显示。
    doc.form.fieldStates.title !== "readonly" ||
    Object.values(doc.form.fieldStates).some(state => state !== "readonly") ||
    doc.form.fields.some(f => f.reference === "cms/content")
  )
    return;
  return /^(\d+):\d+$/.exec(doc.instance.businessId ?? "")?.[1];
});
const canResubmit = computed(
  () =>
    !cmsReview.value &&
    !reviewDocument.value &&
    own.value &&
    user.permissions.includes(permission(operations.resubmit)) &&
    document.value?.instance.status === "returned"
);
const recallOpen = ref(false);
watch(
  () => document.value?.recallUntil,
  (until, _, cleanup) => {
    const remaining = until ? Date.parse(until) - Date.now() : 0;
    recallOpen.value = remaining > 0;
    if (remaining > 0) {
      const timer = setTimeout(() => {
        recallOpen.value = false;
      }, remaining);
      cleanup(() => clearTimeout(timer));
    }
  }
);
const permittedActions = computed(() => {
  const available: Action[] = [];
  if (props.historyTab) return available;
  if (canAct.value) {
    available.push("approve");
    if (document.value?.collaboration !== "consult") available.push("reject");
    if (document.value?.reworkTarget) available.push("rework");
    if (document.value?.allowCollaboration) available.push("sign", "consult");
    if (document.value?.allowTransfer !== false) available.push("transfer");
  }
  if (
    recallOpen.value &&
    task.value?.status === "approved" &&
    task.value.round === document.value?.instance.round &&
    document.value?.instance.status === "running"
  )
    available.push("recall");
  if (canResubmit.value) available.push("resubmit");
  if (
    own.value &&
    (document.value?.instance.status === "running" ||
      (!reviewDocument.value && document.value?.instance.status === "returned"))
  )
    available.push("withdraw");
  if (own.value && document.value?.instance.status === "running")
    available.push("urge");
  return available.filter(a =>
    user.permissions.includes(permission(operations[a]))
  );
});
const commentLabel = computed(() => {
  const actions = permittedActions.value;
  if (actions.includes("recall")) return "workflow.recallReason";
  const rejectRequired =
    actions.includes("reject") && document.value?.requireRejectComment;
  if (actions.includes("rework"))
    return rejectRequired
      ? "workflow.bothReturnReason"
      : "workflow.reworkReason";
  return rejectRequired ? "workflow.commentOnReject" : "workflow.comment";
});
type Prompt = Action | "discard";
const prompt = ref<Prompt>("discard");
const confirming = ref(false);
let resolvePrompt: ((result: boolean) => void) | undefined;
function ask(value: Prompt) {
  if (confirming.value) return Promise.resolve(false);
  prompt.value = value;
  confirming.value = true;
  return new Promise<boolean>(resolve => {
    resolvePrompt = resolve;
  });
}
function answer(result: boolean) {
  confirming.value = false;
  resolvePrompt?.(result);
  resolvePrompt = undefined;
}
function dismissConfirmation() {
  answer(false);
}
const selfBlock = computed(() => ({
  [user.userId]: t("workflow.cannotSelectSelf")
}));
const inviteBlock = computed(() => {
  const blocked = { ...selfBlock.value };
  const applicant = document.value?.instance.applicantId;
  if (applicant) blocked[applicant] = t("workflow.cannotInviteApplicant");
  return blocked;
});
watch(
  permittedActions,
  allowed => {
    if (
      confirming.value &&
      prompt.value !== "discard" &&
      !allowed.includes(prompt.value)
    )
      dismissConfirmation();
  },
  { flush: "sync" }
);
onDeactivated(dismissConfirmation);
function actionDisabled(action: Action) {
  if (busy.value || uploading.value > 0 || previewing.value) return true;
  // 撤回只提交申请版本和意见，主单预览失败不应阻止申请人结束流程。
  if (action === "withdraw") return false;
  return Boolean(
    previewError.value ||
      (action === "approve" && document.value?.taskForm?.blocked) ||
      ((action === "resubmit" || action === "approve") &&
        document.value?.form?.blocked)
  );
}
const hasChanges = computed(() => Object.keys(patch.value).length > 0);
const confirmationHint = computed(() => {
  if (prompt.value === "recall") return "workflow.recallConfirm";
  if (prompt.value === "rework") return "workflow.reworkConfirm";
  if (prompt.value === "withdraw") return "workflow.withdrawConfirm";
  if (prompt.value !== "resubmit") return;
  if (document.value?.smartReview) return "workflow.smartConfirm";
  if (!document.value?.resumeRejected) return "workflow.restartConfirm";
  return hasChanges.value ? "workflow.resumeRestart" : "workflow.resumeConfirm";
});
const generated = generatedCrud("workflowRecord");
const recordFields = [
  "action",
  "round",
  "nodeId",
  "actorId",
  "comment",
  "attachmentIds",
  "createdAt"
];
function recordPerson(row: CrudRecord, field: "actorId" | "targetUserId") {
  const cell = defaultCell(row, field);
  if (cell.state !== "visible" && cell.state !== "readonly") return;
  if (row[field] === null && field === "actorId")
    return t("workflow.systemActor");
  const display = row._display as Record<string, unknown> | undefined;
  const name = display?.[field];
  return typeof name === "string" && name ? name : undefined;
}
function transferDescription(row: CrudRecord) {
  const from = recordPerson(row, "actorId");
  const to = recordPerson(row, "targetUserId");
  return from && to ? t("workflow.transferRecord", { from, to }) : undefined;
}
function orderRecordColumns<T extends { field: string }>(columns: T[]) {
  const byField = new Map(columns.map(column => [column.field, column]));
  return recordFields.map(field => byField.get(field) ?? { field });
}
function orderRecordView(view: CrudSchema["view"]): CrudSchema["view"] {
  const config = view as
    | { list?: { columns?: { field: string }[] } }
    | undefined;
  if (!config?.list?.columns) return view;
  return {
    ...config,
    list: {
      ...config.list,
      columns: orderRecordColumns(config.list.columns)
    }
  } as unknown as CrudSchema["view"];
}
const recordPreferences = generated.port.preferences;
const recordPort: CrudPort = {
  describe: async signal => {
    const schema = await generated.port.describe(signal);
    const byField = new Map(
      schema.columns.map(column => [column.field, column])
    );
    return {
      ...schema,
      view: orderRecordView(schema.view),
      moduleView: orderRecordView(schema.moduleView),
      columns: recordFields.flatMap(field => {
        const column = byField.get(field);
        return column ? [column] : [];
      })
    };
  },
  detail: generated.port.detail,
  ...(recordPreferences && {
    preferences: {
      ...recordPreferences,
      load: async (page, signal) => {
        const saved = (await recordPreferences.load(page, signal)) as
          | Partial<CrudSavedChoices>
          | undefined;
        if (!Array.isArray(saved?.columns)) return saved;
        return {
          ...saved,
          columns: orderRecordColumns(saved.columns)
        };
      }
    }
  }),
  list: (query, signal) =>
    generated.port.list(
      {
        ...query,
        equality: { ...query.equality, instanceId: props.instanceId }
      },
      signal
    )
};
async function load() {
  await run(async signal => {
    const r = await api.workflowInstanceDocument(
      {
        body: {
          id: props.instanceId,
          ...(props.taskId ? { taskId: props.taskId } : {})
        }
      },
      { signal }
    );
    if (signal.aborted) return;
    document.value = r.data;
    expandedForms.value = (r.data.taskForms ?? [])
      .filter(item => item.round === r.data.instance.round)
      .map(item => item.taskId);
    taskValues.value = {};
    emit("loaded", r.data.form?.name || r.data.instance.name || "");
    values.value = copy(r.data.form?.values ?? {});
    original.value = copy(r.data.form?.values ?? {});
    patch.value = {};
    if (props.taskId) {
      const info = await api.workflowTaskInfo(
        { body: { id: props.taskId } },
        { signal }
      );
      if (!signal.aborted) task.value = info.data;
    }
  });
}
void load();
function change(next: Record<string, unknown>) {
  values.value = next;
  for (const [key, value] of Object.entries(next))
    if (document.value?.form?.fieldStates[key] === "editable") {
      if (JSON.stringify(value) !== JSON.stringify(original.value[key]))
        patch.value[key] = value;
      else delete patch.value[key];
    }
  schedulePreview();
}
function changeTask(next: Record<string, unknown>) {
  taskValues.value = next;
  schedulePreview();
}
function schedulePreview() {
  previewRequest?.abort();
  clearTimeout(previewTimer);
  previewing.value = true;
  previewTimer = setTimeout(() => void preview(), 300);
}
async function preview() {
  if (!document.value?.form && !document.value?.taskForm) return;
  const c = (previewRequest = new AbortController());
  previewing.value = true;
  previewError.value = "";
  try {
    const r = await api.workflowInstancePreview(
      {
        body: {
          id: props.instanceId,
          ...(props.taskId ? { taskId: props.taskId } : {}),
          values: patch.value,
          ...(document.value.taskForm ? { taskValues: taskValues.value } : {})
        }
      },
      { signal: c.signal }
    );
    if (c.signal.aborted) return;
    if (r.data.taskForm) {
      taskValues.value = editableAnswers(r.data.taskForm);
      document.value.taskForm = r.data.taskForm;
    }
    if (r.data.form && document.value.form) {
      for (const [key, state] of Object.entries(r.data.form.fieldStates))
        if (
          state === "hidden" &&
          document.value.form.fieldStates[key] === "editable" &&
          values.value[key] != null
        ) {
          patch.value[key] = null;
        }
      document.value.form = r.data.form;
      values.value = copy(r.data.form?.values ?? {});
    }
  } catch (e) {
    if (!c.signal.aborted)
      previewError.value =
        e instanceof Error ? e.message : "crud.requestFailed";
  } finally {
    if (!c.signal.aborted) previewing.value = false;
  }
}
async function upload(options: UploadRequestOptions) {
  const c = new AbortController();
  uploadRequests.add(c);
  uploading.value++;
  try {
    const response = await api.fileAssetUpload(
      { body: { file: options.file } },
      { signal: c.signal, headers: { "Idempotency-Key": crypto.randomUUID() } }
    );
    if (!c.signal.aborted) {
      attachments.value.push({
        id: response.data.id,
        name: options.file.name,
        uid: options.file.uid
      });
      options.onSuccess(response.data);
    }
  } catch (e) {
    if (!c.signal.aborted) {
      error.value = e instanceof Error ? e.message : "crud.requestFailed";
      options.onError(e as Parameters<typeof options.onError>[0]);
    }
  } finally {
    uploadRequests.delete(c);
    uploading.value--;
  }
}
async function download(recordId: string, fileId: string, index: number) {
  await run(async signal => {
    const file = await api.workflowInstanceAttachment(
      { body: { id: props.instanceId, recordId, fileId } },
      { signal }
    );
    if (!(file instanceof Blob)) throw Error(t("crud.requestFailed"));
    const url = URL.createObjectURL(file);
    const a = globalThis.document.createElement("a");
    a.href = url;
    a.download = `${t("workflow.attachment")}-${index + 1}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}
function label(action: Action) {
  if (action === "approve" && document.value?.collaboration === "consult")
    return t("workflow.reply");
  if (action === "sign" || action === "consult") return t("workflow." + action);
  return t("workflow.actions." + action);
}
function transfer(action: Action, value: string | string[]) {
  if (typeof value === "string" && value) void submit(action, value);
}
async function submit(action: Action, targetUserId?: string) {
  if (
    !document.value ||
    actionDisabled(action) ||
    activeAction.value ||
    confirming.value ||
    !permittedActions.value.includes(action) ||
    (["transfer", "sign", "consult"].includes(action) && !targetUserId)
  )
    return;
  if (
    ((action === "approve" &&
      (document.value.collaboration === "consult" ||
        document.value.requireApproveComment)) ||
      action === "recall" ||
      action === "rework" ||
      (action === "reject" && document.value.requireRejectComment)) &&
    !comment.value.trim()
  ) {
    detailTab.value = "form";
    missingComment.value =
      action === "approve"
        ? document.value.requireApproveComment
          ? "workflow.needApprovalComment"
          : "workflow.needReply"
        : action === "reject"
          ? "workflow.rejectReason"
          : "workflow.rewindReason";
    await nextTick();
    commentInput.value?.focus();
    return;
  }
  const current = document.value;
  activeAction.value = action;
  try {
    if (
      action === "approve" &&
      document.value.taskForm &&
      (document.value.taskForm.blocked || !(await taskFields.value?.validate()))
    ) {
      detailTab.value = "form";
      return;
    }
    if (
      (action === "approve" || action === "resubmit") &&
      document.value.form &&
      (document.value.form.blocked || !(await fieldForm.value?.validate()))
    ) {
      detailTab.value = "form";
      return;
    }
    if (
      document.value !== current ||
      !permittedActions.value.includes(action) ||
      actionDisabled(action)
    )
      return;
    if (
      !["transfer", "sign", "consult"].includes(action) &&
      !(await ask(action))
    )
      return;
    if (
      document.value === current &&
      permittedActions.value.includes(action) &&
      !actionDisabled(action)
    )
      await executeAction(action, targetUserId);
  } finally {
    activeAction.value = undefined;
  }
}
async function executeAction(action: Action, targetUserId?: string) {
  await run(async (signal, key) => {
    const current = document.value!.instance;
    const base = {
      id: current.id,
      version: current.version,
      comment: comment.value
    };
    const taskBody = {
      id: task.value?.id ?? "",
      version: task.value?.version ?? 0,
      comment: comment.value,
      attachmentIds: attachments.value.map(a => a.id)
    };
    const requestConfig = (body: unknown) => ({
      signal,
      headers: { "Idempotency-Key": key({ action, body }) }
    });
    try {
      if (action === "approve") {
        const body = {
          ...taskBody,
          values: patch.value,
          ...(document.value?.taskForm ? { taskValues: taskValues.value } : {})
        };
        await api.workflowTaskApprove({ body }, requestConfig(body));
      } else if (action === "recall" || action === "rework") {
        const body = { ...taskBody, instanceVersion: current.version };
        if (action === "recall")
          await api.workflowTaskRecall({ body }, requestConfig(body));
        else await api.workflowTaskRework({ body }, requestConfig(body));
      } else if (action === "reject")
        await api.workflowTaskReject(
          { body: taskBody },
          requestConfig(taskBody)
        );
      else if (
        (action === "transfer" || action === "sign" || action === "consult") &&
        targetUserId
      ) {
        const body = {
          ...taskBody,
          targetUserId,
          collaboration: action === "transfer" ? undefined : action
        };
        await api.workflowTaskTransfer({ body }, requestConfig(body));
      } else if (action === "withdraw")
        await api.workflowInstanceWithdraw({ body: base }, requestConfig(base));
      else if (action === "urge")
        await api.workflowInstanceUrge({ body: base }, requestConfig(base));
      else if (action === "resubmit") {
        const body = { ...base, values: patch.value };
        await api.workflowInstanceResubmit({ body }, requestConfig(body));
      }
      if (signal.aborted) return;
      ElMessage.success(t("workflow.actionDone"));
      if (action !== "urge") void workflowCounts.refreshPending();
      emit("changed");
      emit("close");
    } catch (e) {
      issues.value = issuesFrom(e).map(
        i =>
          `${issueTitle(document.value, i.field) ?? t("workflow.formValues")}：${i.messages.join("；")}`
      );
      throw e;
    }
  });
}
async function canLeave() {
  if (uploading.value || activeAction.value || confirming.value) return false;
  if (
    Object.keys(taskValues.value).length ||
    Object.keys(patch.value).length ||
    comment.value ||
    attachments.value.length
  ) {
    return ask("discard");
  }
  return true;
}
defineExpose({ canLeave });
async function close(done?: () => void) {
  if (!(await canLeave())) return;
  done?.();
  emit("close");
}
function reset() {
  inspect.value = undefined;
  dismissConfirmation();
  clearTimeout(previewTimer);
  previewRequest?.abort();
  uploadRequests.forEach(c => c.abort());
  document.value = undefined;
  task.value = undefined;
  original.value = {};
  values.value = {};
  taskValues.value = {};
  patch.value = {};
  attachments.value = [];
  uploads.value = [];
  comment.value = "";
  missingComment.value = "";
}
const stop = onSessionReset(() => {
  reset();
  emit("close");
});
onBeforeUnmount(() => {
  stop();
  reset();
});
</script>
<template>
  <component
    :is="inline ? DocumentPane : ElDrawer"
    class="workflow-document-drawer"
    body-class="workflow-document-body"
    :model-value="true"
    size="min(960px, 100vw)"
    direction="rtl"
    append-to-body
    :close-on-click-modal="false"
    :before-close="close"
  >
    <template #header="{ titleId, titleClass }">
      <div class="document-header">
        <h3 :id="titleId" :class="titleClass">
          {{
            document?.form?.name ||
            document?.instance.name ||
            t("workflow.applicationDetail")
          }}
        </h3>
        <template v-if="document">
          <el-tag
            :type="
              document.instance.status === 'returned' ? 'danger' : 'primary'
            "
            >{{
              t(`workflow.instanceStatus.${document.instance.status}`)
            }}</el-tag
          >
          <el-tag v-if="!reviewDocument" type="info" effect="plain">
            {{ t("workflow.round") }} {{ document.instance.round }}
          </el-tag>
          <slot name="header-action" />
        </template>
      </div>
    </template>
    <el-dialog
      :model-value="confirming"
      :title="prompt === 'discard' ? t('workflow.leave') : label(prompt)"
      width="min(420px, 92vw)"
      append-to-body
      @close="dismissConfirmation"
    >
      <p>
        {{
          prompt === "discard"
            ? t("workflow.discardConfirm")
            : t("workflow.actionConfirm", { action: label(prompt) })
        }}
      </p>
      <p class="confirm-document">
        {{
          document?.form?.name ||
          document?.instance.name ||
          t("workflow.applicationDetail")
        }}
        · #{{ instanceId }}
      </p>
      <el-alert
        v-if="confirmationHint"
        :title="t(confirmationHint, { target: document?.reworkTarget ?? '' })"
        :closable="false"
        :type="
          ['withdraw', 'recall', 'rework'].includes(prompt) ? 'warning' : 'info'
        "
      />
      <template #footer>
        <el-button @click="dismissConfirmation">{{
          t("crud.cancel")
        }}</el-button>
        <el-button
          :type="
            ['withdraw', 'reject', 'discard', 'recall', 'rework'].includes(
              prompt
            )
              ? 'danger'
              : 'primary'
          "
          @click="answer(true)"
          >{{ t("crud.confirm") }}</el-button
        >
      </template>
    </el-dialog>
    <el-skeleton v-if="!document && busy" :rows="6" animated />
    <el-alert
      v-if="error"
      class="document-feedback"
      :title="t(error)"
      type="error"
      :closable="false"
      role="alert"
      ><ul>
        <li v-for="(issue, i) in issues" :key="i">{{ issue }}</li>
      </ul></el-alert
    >
    <el-tabs v-if="document" v-model="detailTab" class="document-tabs">
      <el-tab-pane
        :label="
          t(
            document.businessVersionId
              ? 'workflow.business'
              : 'workflow.formValues'
          )
        "
        name="form"
      >
        <section
          class="document-form-pane"
          tabindex="0"
          :aria-label="
            t(
              document.businessVersionId
                ? 'workflow.business'
                : 'workflow.formValues'
            )
          "
        >
          <el-alert
            v-if="permittedActions.includes('recall') && document.recallUntil"
            :title="
              t('workflow.recallDeadline', {
                time: new Date(document.recallUntil).toLocaleTimeString()
              })
            "
            :closable="false"
            type="info"
            show-icon
          />
          <DeadlineTag
            v-if="
              canAct &&
              task?.deadline &&
              ['visible', 'readonly'].includes(
                defaultCell(task, 'deadline').state
              )
            "
            :value="task.deadline"
          />
          <el-space v-if="document.attendanceStatus" wrap>
            <el-tag
              role="status"
              :type="
                document.attendanceStatus === 'recorded' ? 'success' : 'warning'
              "
              >{{
                t(
                  document.attendanceStatus === "recorded"
                    ? "workflow.attendanceRecorded"
                    : "workflow.attendancePending"
                )
              }}</el-tag
            >
            <el-button
              v-if="document.attendanceStatus === 'pending'"
              link
              type="primary"
              :disabled="busy"
              @click="load"
              >{{ t("workflow.attendanceRefresh") }}</el-button
            >
          </el-space>
          <el-alert
            v-if="document.collaboration"
            :title="
              t(
                document.collaboration === 'consult'
                  ? 'workflow.replyNotice'
                  : 'workflow.signNotice'
              )
            "
            type="info"
            :closable="false"
          />
          <el-alert
            v-if="canResubmit && document.resumeRejected"
            :closable="false"
            type="info"
            :title="
              t(hasChanges ? 'workflow.resumeRestart' : 'workflow.resumeNotice')
            "
          />
          <el-alert
            v-if="cmsReview && document.instance.status === 'returned'"
            :closable="false"
            type="warning"
            :title="t('reference.returned')"
          />
          <section v-if="document.taskForm" class="task-response">
            <header>
              <strong>{{ t("workflow.taskFill") }}</strong>
              <span
                >{{ document.taskForm.name }} · v{{
                  document.taskForm.revision
                }}</span
              >
            </header>
            <el-alert
              v-if="document.taskForm.blocked"
              type="warning"
              :closable="false"
              :title="t('workflow.taskLocked')"
            />
            <DocumentFields
              :key="taskId"
              ref="taskFields"
              :form="document.taskForm"
              :model-value="taskValues"
              :disabled="busy || !canAct"
              @update:model-value="changeTask"
            />
          </section>
          <h4
            v-if="document.taskForm && document.form"
            class="task-section-title"
          >
            {{ t("workflow.taskOriginal") }}
          </h4>
          <template v-if="reviewDocument">
            <el-alert
              v-if="document.instance.status === 'returned'"
              :closable="false"
              type="warning"
              :title="t(reviewKey + '.returned')"
            />
            <ReviewSnapshot
              v-if="document.businessSnapshot"
              :supplier="supplierReview"
              :record="document.businessSnapshot"
              :source="document.instance.businessType"
              :instance="document.instance"
            />
            <el-alert
              v-else
              type="info"
              :closable="false"
              :title="t(reviewKey + '.denied')"
            />
            <ReviewTrail
              v-if="document.businessSnapshot"
              :key="document.instance.id + '-' + document.instance.version"
              :doc="document"
              @records="detailTab = 'records'"
              @progress="detailTab = 'progress'"
            />
          </template>
          <ContentReference
            v-if="originalVersion"
            :model-value="originalVersion"
            readonly
            @readable="readableVersion = $event"
          />
          <el-alert
            v-if="previewError"
            :title="t(previewError)"
            type="error"
            :closable="false"
            ><el-button link @click="preview">{{
              t("workflow.retry")
            }}</el-button></el-alert
          >
          <el-alert
            v-if="document.form?.blocked"
            type="warning"
            :closable="false"
            :title="t('workflow.taskLocked')"
          />
          <DocumentFields
            v-if="document.form"
            ref="fieldForm"
            :form="document.form"
            :instance-id="instanceId"
            :task-id="taskId"
            :model-value="values"
            :disabled="busy || (!canAct && !canResubmit)"
            @update:model-value="change"
          />
          <section v-if="document.taskForms?.length" class="task-history">
            <h4 class="task-section-title">
              {{ t("workflow.taskHistory") }} ({{ document.taskForms.length }})
            </h4>
            <el-collapse :key="instanceId" v-model="expandedForms">
              <el-collapse-item
                v-for="item in document.taskForms"
                :key="item.taskId"
                :name="item.taskId"
              >
                <template #title>
                  <div class="task-entry-head">
                    <b>{{ item.nodeName }} · {{ item.actorName }}</b>
                    <span
                      >{{ t("workflow.taskRound", { round: item.round }) }} ·
                      {{ item.form.name }} v{{ item.form.revision }} ·
                      {{ new Date(item.submittedAt).toLocaleString() }}</span
                    >
                  </div>
                </template>
                <DocumentFields
                  :form="item.form"
                  :instance-id="instanceId"
                  :entry-id="item.form.id"
                  :task-id="taskId"
                  :model-value="item.form.values"
                  disabled
                />
              </el-collapse-item>
            </el-collapse>
          </section>
          <section v-if="permittedActions.length" class="action-form">
            <el-form label-position="top" :disabled="busy">
              <el-form-item
                :label="
                  t(commentLabel) +
                  (document.requireApproveComment &&
                  permittedActions.includes('approve')
                    ? ' · ' + t('workflow.needApprovalComment')
                    : '')
                "
                :error="
                  missingComment && !comment.trim() ? t(missingComment) : ''
                "
                ><el-input
                  ref="commentInput"
                  v-model="comment"
                  type="textarea"
                  :rows="3"
                  maxlength="1000"
                  show-word-limit
              /></el-form-item>
              <el-form-item
                v-if="
                  canAct &&
                  user.permissions.includes(permission('fileAssetUpload'))
                "
                :label="t('workflow.attachments')"
                ><el-upload
                  v-model:file-list="uploads"
                  :http-request="upload"
                  :limit="10"
                  :disabled="busy || uploading > 0"
                  :on-remove="
                    file => {
                      attachments = attachments.filter(a => a.uid !== file.uid);
                    }
                  "
                  ><el-button>{{ t("workflow.uploadAttachment") }}</el-button
                  ><template #tip
                    ><div class="hint">
                      {{ t("workflow.attachmentHint") }}
                    </div></template
                  ></el-upload
                ></el-form-item
              >
            </el-form>
          </section>
        </section>
      </el-tab-pane>
      <el-tab-pane :label="t('workflow.progressTitle')" name="progress" lazy>
        <section
          class="document-flow"
          :aria-label="t('workflow.progressTitle')"
        >
          <div v-if="currentNodes.length" class="current-nodes">
            <strong>{{ t("workflow.currentNodes") }}</strong>
            <el-tag v-for="node in currentNodes" :key="node.id" size="small">
              {{ node.name }}
            </el-tag>
          </div>
          <WorkflowCanvas
            :progress="document.progress"
            readonly
            show-status
            embedded
          />
        </section>
      </el-tab-pane>
      <el-tab-pane :label="t('workflow.records')" name="records" lazy>
        <section
          class="approval-records"
          tabindex="0"
          :aria-label="t('workflow.records')"
        >
          <CrudPage
            ref="records"
            class="approval-record-list"
            :port="recordPort"
            page-key="workflow:record"
            :fill="false"
          >
            <template #cell-action="{ row, value, text }">
              <span class="record-detail-text">{{
                value === "recall" || value === "rework"
                  ? label(value)
                  : (value === "transfer" && transferDescription(row)) || text
              }}</span>
            </template>
            <template #cell-nodeId="{ value }">{{
              nodeNames.get(String(value)) ?? value ?? "—"
            }}</template>
            <template #cell-comment="{ value }"
              ><span class="record-detail-text">{{
                value || "—"
              }}</span></template
            >
            <template #cell-attachmentIds="{ row, value }">
              <el-space wrap>
                <el-button
                  v-for="(id, i) in Array.isArray(value) ? value : []"
                  :key="id"
                  link
                  type="primary"
                  :disabled="busy"
                  @click="download(String(row.id), String(id), i)"
                  >{{ t("workflow.attachment") }} {{ i + 1 }}</el-button
                >
              </el-space>
            </template>
          </CrudPage>
        </section>
      </el-tab-pane>
      <el-tab-pane
        v-if="reviewDocument && document.businessSnapshot && !historyTab"
        name="history"
        :label="t('businessDoc.history')"
        lazy
      >
        <section class="document-form-pane" tabindex="0">
          <SubmissionHistory
            v-if="detailTab === 'history'"
            :id="instanceId"
            @inspect="(id, tab) => (inspect = { id, tab })"
          />
        </section>
      </el-tab-pane>
    </el-tabs>
    <WorkflowDocument
      v-if="inspect"
      :key="inspect.id"
      :instance-id="inspect.id"
      :history-tab="inspect.tab"
      @close="inspect = undefined"
    />
    <template v-if="permittedActions.length && detailTab !== 'history'" #footer>
      <div class="document-actions">
        <template v-for="action in permittedActions" :key="action">
          <MemberPicker
            v-if="
              action === 'transfer' || action === 'sign' || action === 'consult'
            "
            class="document-transfer"
            :source="workflowMemberDirectory"
            :blocked-members="action === 'transfer' ? selfBlock : inviteBlock"
            :disabled="actionDisabled(action) || Boolean(activeAction)"
            :confirm-label="label(action)"
            required
            show-avatars
            @update:model-value="transfer(action, $event)"
          >
            <template #trigger="{ open, disabled }">
              <el-button
                :disabled="disabled"
                :loading="busy && activeAction === action"
                aria-haspopup="dialog"
                @click="open"
                >{{ label(action) }}</el-button
              >
            </template>
          </MemberPicker>
          <el-button
            v-else
            :type="actionStyles[action]"
            :loading="busy && activeAction === action"
            :disabled="actionDisabled(action) || Boolean(activeAction)"
            @click="submit(action)"
            >{{ label(action) }}</el-button
          >
        </template>
      </div>
    </template>
  </component>
</template>
<style scoped>
:global(.workflow-document-drawer .el-drawer__header) {
  margin-block-end: 0;
}

:global(.workflow-document-drawer .el-drawer__footer) {
  border-top: 1px solid var(--el-border-color-lighter);
}

:global(.workflow-document-body.el-drawer__body) {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
  padding-block-start: 4px;
  overflow: hidden;
}

.confirm-document {
  margin-top: 8px;
  color: var(--el-text-color-secondary);
  overflow-wrap: anywhere;
}

.document-feedback {
  max-height: 30%;
  overflow: auto;
}

.document-header {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.document-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.document-tabs,
.document-flow {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}

.document-tabs :deep(.el-tabs__content) {
  flex: 1;
  min-height: 0;
}

.document-tabs :deep(.el-tab-pane),
.document-flow,
.document-form-pane {
  height: 100%;
}

.document-form-pane {
  padding: 4px 2px 12px;
  overflow: auto;
  overscroll-behavior: contain;
}

.document-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-end;
}

.document-actions :deep(.el-button) {
  margin-inline-start: 0;
}

.document-actions .document-transfer {
  width: auto;
}

.approval-records,
.approval-record-list {
  height: 100%;
}

.approval-records :deep(.crud-table-bounded) {
  flex: 1;
  height: auto;
}

.document-flow :deep(.workflow-canvas) {
  flex: 1;
  height: auto;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: var(--el-border-radius-base);
}

.current-nodes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-block-end: 12px;
}

.record-detail-text {
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}

.task-response {
  padding: 14px 16px 0;
  margin: 0 0 20px;
  background: var(--el-color-primary-light-9);
  border: 1px solid var(--el-color-primary-light-7);
  border-radius: 8px;
}

.task-response header,
.task-entry-head {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  line-height: 1.6;
  text-align: left;
  overflow-wrap: anywhere;
}

.task-response header {
  margin-bottom: 12px;
  color: var(--el-color-primary);
}

.task-entry-head {
  flex: 1;
  padding: 10px 0;
  margin-right: 10px;
}

.task-entry-head span,
.task-response header span {
  font-size: 13px;
  color: var(--el-text-color-regular);
}

.task-history :deep(.el-collapse-item__header) {
  height: auto;
  min-height: 48px;
}

.task-history {
  margin-bottom: 16px;
}

.task-section-title {
  margin: 0 0 12px;
  font-size: 15px;
}

.action-form {
  padding-top: 20px;
  border-top: 1px solid var(--el-border-color-lighter);
}

.hint {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}
</style>
