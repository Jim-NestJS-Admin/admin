<script setup lang="ts">
import {
  computed,
  provide,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  watch
} from "vue";
import { useI18n } from "vue-i18n";
import formCreate, {
  type Api,
  type Options,
  type Rule as FcRule
} from "@form-create/element-ui";
import FormAttachments from "./FormAttachments.vue";
import DurationField from "./DurationField.vue";
import DetailTable from "./DetailTable.vue";
import { lineIssue, type Line } from "./detail";
import { formUploads } from "./uploads";
import BusinessReference from "../form/BusinessReference.vue";
import ContentReference from "@/components/ContentReference.vue";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { permission } from "@/platform/system/resources";
import {
  effectiveFields,
  cleanPreviewValues,
  copy,
  fingerprint,
  formIssueLabel,
  issuesFrom,
  previewRules,
  type Designer,
  type Field,
  type FieldIssue
} from "./model";
import { requestText } from "./useFormWorkspace";
const props = defineProps<{
  designer: Designer;
  fields: Field[];
  definitionId?: string;
  submit?: boolean;
  embedded?: boolean;
  initialValues?: Record<string, unknown>;
  choices?: Record<string, { value: string; label: string }[]>;
}>();
const emit = defineEmits<{
  submitted: [record: components["schemas"]["FormSubmissionRow"]];
}>();
const { t } = useI18n();
let mutationIntent = "",
  mutationKey = "";
formCreate.component("BusinessReference", BusinessReference);
formCreate.component("CmsReference", ContentReference);
formCreate.component("attachments", FormAttachments);
formCreate.component("detailTable", DetailTable);
formCreate.component("duration", DurationField);
const uploading = ref(0);
provide(formUploads, uploading);
function ready() {
  if (uploading.value) {
    error.value = "approvalFields.wait";
    return false;
  }
  for (const field of effectiveFields(
    props.fields,
    props.designer.linkages ?? [],
    values.value
  )) {
    const rows = values.value[field.field];
    if (
      field.visible &&
      field.columns &&
      Array.isArray(rows) &&
      lineIssue(rows as Line[], field.columns)
    ) {
      error.value = "autoCodes.correctFields";
      return false;
    }
  }
  return true;
}
const FormCreate = formCreate.$form();
const formApi = shallowRef<Api>();
const values = ref<Record<string, unknown>>({}),
  rules = ref<FcRule[]>([]);
const options: Options = {
  ...(copy(props.designer.option ?? {}) as Options),
  submitBtn: false,
  resetBtn: false
};
const issues = ref<FieldIssue[]>([]),
  error = ref(""),
  valid = ref(false),
  busy = ref(false);
let request: AbortController | undefined,
  lastEffects = "";
function decorate(items: FcRule[]) {
  if (!props.choices) return items;
  for (const rule of items) {
    if (Array.isArray(rule.children)) decorate(rule.children as FcRule[]);
    if (
      rule.type !== "input" ||
      !rule.field ||
      !Object.hasOwn(props.choices, rule.field)
    )
      continue;
    rule.type = "select";
    rule.options = copy(props.choices[rule.field]);
    rule.props = { filterable: true, clearable: true };
  }
  return items;
}
watch(
  () => props.designer,
  () => {
    request?.abort();
    values.value = copy(props.initialValues ?? {});
    issues.value = [];
    error.value = "";
    valid.value = false;
    busy.value = false;
    lastEffects = "";
    rules.value = decorate(
      copy(
        previewRules(props.designer, props.fields, values.value).rules
      ) as FcRule[]
    );
  },
  { immediate: true }
);
function applyEffects() {
  if (!formApi.value) return;
  const effective = previewRules(props.designer, props.fields, values.value);
  const safe = cleanPreviewValues(effective.fields, values.value);
  for (const field of props.fields)
    if (
      values.value[field.field] !== null &&
      values.value[field.field] !== undefined &&
      !Object.hasOwn(safe, field.field)
    )
      formApi.value.setValue(field.field, null);
  const signature = fingerprint(
    effective.fields.map(field => ({
      field: field.field,
      visible: field.visible,
      required: field.required,
      options: field.options
    }))
  );
  if (signature !== lastEffects) {
    lastEffects = signature;
    const apply = (items: typeof effective.rules) => {
      for (const rule of items) {
        if (Array.isArray(rule.children)) apply(rule.children as typeof items);
        if (rule.field)
          formApi.value?.updateRule(String(rule.field), rule as FcRule);
      }
    };
    decorate(effective.rules as FcRule[]);
    apply(effective.rules);
  }
}
watch(
  values,
  () => {
    valid.value = false;
    applyEffects();
  },
  { deep: true }
);
watch(
  () => props.choices,
  () => {
    if (!props.choices || !formApi.value) return;
    for (const [field, options] of Object.entries(props.choices)) {
      formApi.value.updateRule(field, { options: copy(options) });
      if (
        values.value[field] &&
        !options.some(o => o.value === values.value[field])
      )
        formApi.value.setValue(field, null);
    }
  }
);
watch(formApi, applyEffects);
async function validate() {
  if (!props.definitionId || busy.value || !ready()) return;
  request?.abort();
  const current = (request = new AbortController());
  busy.value = true;
  error.value = "";
  issues.value = [];
  valid.value = false;
  try {
    if (formApi.value && !(await formApi.value.validate().catch(() => false))) {
      error.value = "autoCodes.correctFields";
      return;
    }
    const effective = previewRules(props.designer, props.fields, values.value);
    if (props.submit) {
      const data = {
        definitionId: props.definitionId,
        values: cleanPreviewValues(effective.fields, values.value)
      };
      const intent = fingerprint(data);
      if (intent !== mutationIntent) {
        mutationIntent = intent;
        mutationKey = crypto.randomUUID();
      }
      const response = await api.formSubmissionAdd(
        { body: { data } },
        { signal: current.signal, headers: { "Idempotency-Key": mutationKey } }
      );
      if (!current.signal.aborted) emit("submitted", response.data);
    } else
      await api.formDefinitionValidate(
        {
          body: {
            definitionId: props.definitionId,
            data: cleanPreviewValues(effective.fields, values.value)
          }
        },
        { signal: current.signal }
      );
    if (!current.signal.aborted) valid.value = true;
  } catch (reason) {
    if (!current.signal.aborted) {
      error.value = requestText(reason);
      issues.value = issuesFrom(reason);
    }
  } finally {
    if (!current.signal.aborted) {
      busy.value = false;
      for (const field of props.fields)
        formApi.value?.updateRule(field.field, {
          wrap: {
            error: issues.value
              .filter(issue => issue.field === `data.${field.field}`)
              .flatMap(issue => issue.messages)
              .join("；")
          }
        });
    }
  }
}
onBeforeUnmount(() => request?.abort());
async function applicationValues(validateFields: boolean) {
  if (uploading.value || (validateFields && !ready())) {
    if (uploading.value) error.value = "approvalFields.wait";
    return;
  }
  if (
    validateFields &&
    formApi.value &&
    !(await formApi.value.validate().catch(() => false))
  ) {
    error.value = "autoCodes.correctFields";
    return;
  }
  error.value = "";
  const effective = previewRules(props.designer, props.fields, values.value);
  return cleanPreviewValues(effective.fields, values.value);
}
// 表单初始化时会填入控件默认值，等它完成后再记录基线。
const baseline = ref<string>();
onMounted(async () => {
  if (!props.embedded) return;
  await nextTick();
  baseline.value = fingerprint(values.value);
});
const dirty = computed(
  () =>
    baseline.value !== undefined && baseline.value !== fingerprint(values.value)
);
defineExpose({
  applicationValues,
  dirty,
  fieldValue: (field: string) => values.value[field]
});
</script>
<template>
  <section class="form-preview">
    <el-alert
      v-if="!embedded"
      :title="
        t(
          submit
            ? 'autoCodes.submitHint'
            : definitionId
              ? 'forms.testHint'
              : 'forms.unsavedPreview'
        )
      "
      type="info"
      :closable="false"
    />
    <el-alert v-if="error" :title="t(error)" type="error" :closable="false">
      <ul>
        <li v-for="issue in issues" :key="issue.field">
          {{
            fields.find(field => `data.${field.field}` === issue.field)
              ?.title ?? formIssueLabel(issue.field, t)
          }}：{{ issue.messages.join("；") }}
        </li>
      </ul>
    </el-alert>
    <el-alert
      v-if="valid"
      :title="t('forms.valid')"
      type="success"
      :closable="false"
      role="status"
    />
    <div :inert="busy" class="preview-paper">
      <FormCreate
        v-if="rules.length"
        v-model="values"
        v-model:api="formApi"
        :rule="rules"
        :option="options"
      />
    </div>
    <div v-if="definitionId && !embedded" class="preview-actions">
      <el-button
        v-perm="
          permission(submit ? 'formSubmissionAdd' : 'formDefinitionValidate')
        "
        type="primary"
        :loading="busy"
        @click="validate"
        >{{
          t(submit ? "autoCodes.submit" : "forms.validateValues")
        }}</el-button
      >
    </div>
  </section>
</template>
<style scoped>
.form-preview {
  display: grid;
  gap: 16px;
  width: 100%;
  min-width: 0;
  max-width: 760px;
}

.preview-paper {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 20px;
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
}

.preview-paper :deep(.el-date-editor.el-input),
.preview-paper :deep(.el-input-number),
.preview-paper :deep(.el-select) {
  width: 100%;
  min-width: 0;
  max-width: 100%;
}

.preview-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

@media (width <= 600px) {
  .preview-paper {
    padding: 12px;
  }
}
</style>
