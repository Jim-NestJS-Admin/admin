<script setup lang="ts">
import { useI18n } from "vue-i18n";
import type { Column } from "./detail";
const { t } = useI18n();
const props = defineProps<{ modelValue?: Column[] }>();
const emit = defineEmits<{ "update:modelValue": [value: Column[]] }>();
function change(index: number, patch?: Partial<Column>) {
  emit(
    "update:modelValue",
    (props.modelValue ?? []).flatMap((c, i) =>
      index === i ? (patch ? [{ ...c, ...patch }] : []) : [{ ...c }]
    )
  );
}
function add() {
  const cols = props.modelValue ?? [];
  let n = cols.length + 1;
  while (cols.some(c => c.field === "col" + n)) n++;
  emit("update:modelValue", [
    ...cols,
    {
      field: "col" + n,
      title: t("approvalFields.column") + n,
      kind: "text",
      required: true
    }
  ]);
}
</script>
<template>
  <div class="detail-columns">
    <section v-for="(column, i) in modelValue" :key="i">
      <el-input
        :model-value="column.title"
        :aria-label="t('forms.fieldTitle')"
        :placeholder="t('forms.fieldTitle')"
        maxlength="60"
        @update:model-value="change(i, { title: $event })"
      />
      <el-input
        :model-value="column.field"
        :aria-label="t('forms.fieldKey')"
        :placeholder="t('forms.fieldKey')"
        maxlength="40"
        @update:model-value="change(i, { field: $event })"
      />
      <el-select
        :model-value="column.kind"
        :aria-label="t('forms.component')"
        @update:model-value="change(i, { kind: $event })"
      >
        <el-option
          v-for="kind in ['text', 'number', 'quantity', 'price']"
          :key="kind"
          :value="kind"
          :label="t('approvalFields.' + kind)"
          :disabled="
            ['quantity', 'price'].includes(kind) &&
            modelValue?.some((c, j) => i !== j && c.kind === kind)
          "
        />
      </el-select>
      <div>
        <el-checkbox
          :model-value="column.required"
          @change="change(i, { required: !!$event })"
          >{{ t("forms.required") }}</el-checkbox
        >
        <el-button
          link
          type="danger"
          :disabled="modelValue?.length === 1"
          @click="change(i)"
          >{{ t("approvalFields.remove") }}</el-button
        >
      </div>
    </section>
    <el-button
      plain
      type="primary"
      :disabled="(modelValue?.length ?? 0) >= 12"
      @click="add"
      >+ {{ t("approvalFields.column") }}</el-button
    >
  </div>
</template>
<style scoped>
.detail-columns {
  width: 100%;
}

section {
  display: grid;
  gap: 6px;
  padding: 8px;
  margin-bottom: 10px;
  border: 1px solid var(--el-border-color-light);
  border-radius: 6px;
}

section > div:last-child {
  display: flex;
  justify-content: space-between;
}
</style>
