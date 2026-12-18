<script setup lang="ts">
import { computed, ref } from "vue";
import type { FormInstance } from "element-plus";
import { useI18n } from "vue-i18n";
import FormAttachments from "../form/FormAttachments.vue";
import DurationField from "../form/DurationField.vue";
import DetailTable from "../form/DetailTable.vue";
import { lineIssue, type Line } from "../form/detail";
import BusinessReference from "../form/BusinessReference.vue";
import ContentReference from "@/components/ContentReference.vue";
import { type Document, type Field, text } from "./model";
const props = defineProps<{
  form: NonNullable<Document["form"]>;
  modelValue: Record<string, unknown>;
  disabled?: boolean;
  instanceId?: string;
  taskId?: string;
  entryId?: string;
}>();
const emit = defineEmits<{
  "update:modelValue": [values: Record<string, unknown>];
}>();
const { t } = useI18n();
const formRef = ref<FormInstance>();
function set(field: string, value: unknown) {
  emit("update:modelValue", { ...props.modelValue, [field]: value ?? null });
}
function displayValue(field: Field) {
  const value = props.modelValue[field.field];
  if (props.form.fieldStates[field.field] === "masked" || !field.options.length)
    return text(value);
  const label = (item: unknown) =>
    field.options.find(option => option.value === item)?.label ??
    field.options.find(option => String(option.value) === item)?.label ??
    text(item);
  return Array.isArray(value)
    ? value.map(label).join("、") || text(null)
    : label(value);
}
const editable = computed(() =>
  props.form.fields.some(f => props.form.fieldStates[f.field] === "editable")
);
const visibleFields = computed(() =>
  props.form.fields.filter(
    field => props.form.fieldStates[field.field] !== "hidden"
  )
);
defineExpose({
  editable,
  validate: async () =>
    (await formRef.value?.validate().catch(() => false)) &&
    visibleFields.value.every(f => {
      const rows = props.modelValue[f.field];
      return (
        props.form.fieldStates[f.field] !== "editable" ||
        !f.columns ||
        !Array.isArray(rows) ||
        !lineIssue(rows as Line[], f.columns)
      );
    })
});
</script>
<template>
  <el-form
    ref="formRef"
    :model="modelValue"
    scroll-to-error
    label-position="top"
    :disabled="disabled"
    class="document-fields"
    ><el-form-item
      v-for="field in visibleFields"
      :key="field.field"
      :prop="field.field"
      :label="field.title"
      :rules="
        form.fieldStates[field.field] === 'editable'
          ? [
              {
                required: field.required,
                whitespace: field.required && field.type === 'string',
                message: t('workflow.requiredField', { field: field.title }),
                trigger: 'blur'
              }
            ]
          : []
      "
      :required="field.required && form.fieldStates[field.field] === 'editable'"
    >
      <DurationField
        v-if="field.duration && form.fieldStates[field.field] !== 'masked'"
        v-bind="field.duration"
        :readonly="form.fieldStates[field.field] !== 'editable'"
        :disabled="disabled"
        :model-value="modelValue[field.field]"
        @update:model-value="set(field.field, $event)"
      />
      <FormAttachments
        v-else-if="
          field.component === 'attachments' &&
          form.fieldStates[field.field] !== 'masked'
        "
        :model-value="modelValue[field.field] as string[]"
        :max="field.validation.max"
        :title="field.title"
        :instance-id="instanceId"
        :task-id="taskId"
        :entry-id="entryId"
        :field-key="field.field"
        :readonly="form.fieldStates[field.field] !== 'editable'"
        :disabled="disabled"
        @update:model-value="set(field.field, $event)"
      />
      <DetailTable
        v-else-if="
          field.component === 'detailTable' &&
          form.fieldStates[field.field] !== 'masked'
        "
        :model-value="modelValue[field.field] as Line[]"
        :columns="field.columns"
        :max="field.validation.max"
        :readonly="form.fieldStates[field.field] !== 'editable'"
        :disabled="disabled"
        @update:model-value="set(field.field, $event)"
      />
      <BusinessReference
        v-else-if="field.business && form.fieldStates[field.field] !== 'masked'"
        :config="field.business"
        :model-value="modelValue[field.field] as string"
        :readonly="form.fieldStates[field.field] !== 'editable'"
        :disabled="disabled"
        @update:model-value="set(field.field, $event)"
      />
      <ContentReference
        v-else-if="
          field.reference === 'cms/content' &&
          form.fieldStates[field.field] !== 'masked'
        "
        :model-value="modelValue[field.field] as string"
        :readonly="form.fieldStates[field.field] !== 'editable'"
        :disabled="disabled"
        @update:model-value="set(field.field, $event)"
      />
      <template v-else-if="form.fieldStates[field.field] !== 'editable'"
        ><div class="readonly-value">
          <span>{{ displayValue(field) }}</span
          ><el-tag
            v-if="form.fieldStates[field.field] === 'masked'"
            type="info"
            size="small"
            >{{ t("workflow.fields.masked") }}</el-tag
          >
        </div></template
      >
      <el-select
        v-else-if="field.component === 'select' || field.options.length"
        :model-value="modelValue[field.field]"
        :multiple="field.type === 'array'"
        clearable
        @update:model-value="set(field.field, $event)"
        ><el-option
          v-for="o in field.options"
          :key="String(o.value)"
          :label="o.label"
          :value="o.value"
      /></el-select>
      <el-input-number
        v-else-if="field.type === 'number'"
        :model-value="modelValue[field.field] as number"
        :min="field.validation.min"
        :max="field.validation.max"
        :precision="field.validation.precision"
        @update:model-value="set(field.field, $event)"
      />
      <el-switch
        v-else-if="field.type === 'boolean'"
        :model-value="Boolean(modelValue[field.field])"
        @update:model-value="set(field.field, $event)"
      />
      <el-date-picker
        v-else-if="field.type === 'date'"
        :model-value="modelValue[field.field] as string"
        type="date"
        value-format="YYYY-MM-DD"
        @update:model-value="set(field.field, $event)"
      />
      <el-input
        v-else
        :model-value="String(modelValue[field.field] ?? '')"
        type="text"
        :maxlength="field.validation.max"
        :minlength="field.validation.min"
        :show-word-limit="Boolean(field.validation.max)"
        @update:model-value="set(field.field, $event)"
      /> </el-form-item
    ><el-empty
      v-if="!visibleFields.length"
      :description="t('workflow.noVisibleFields')"
      :image-size="60"
  /></el-form>
</template>
<style scoped>
.document-fields {
  min-width: 0;
}

.document-fields :deep(.el-form-item__label) {
  height: auto;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.document-fields :deep(.el-select),
.document-fields :deep(.el-input-number),
.document-fields :deep(.el-date-editor) {
  width: 100%;
  min-width: 0;
}

.readonly-value {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  min-width: 0;
  min-height: 32px;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}

.readonly-value span {
  max-width: 100%;
}
</style>
