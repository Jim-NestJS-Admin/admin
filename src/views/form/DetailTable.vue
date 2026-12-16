<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { lineCents, lineIssue, money, type Column, type Line } from "./detail";
const { t } = useI18n();
const props = withDefaults(
  defineProps<{
    modelValue?: Line[] | null;
    columns?: Column[];
    max?: number;
    readonly?: boolean;
    disabled?: boolean;
  }>(),
  { columns: () => [], max: 100 }
);
const emit = defineEmits<{ "update:modelValue": [rows: Line[]] }>();
const rows = computed(() =>
  Array.isArray(props.modelValue) ? props.modelValue : []
);
const amounts = computed(
  () =>
    props.columns.some(c => c.kind === "quantity") &&
    props.columns.some(c => c.kind === "price")
);
const issue = computed(() => lineIssue(rows.value, props.columns));
const total = computed(() => {
  let sum = 0n;
  for (const row of rows.value) {
    const cents = lineCents(row, props.columns);
    if (cents === undefined) return;
    sum += cents;
  }
  return money(sum);
});
function update(i: number, key: string, value: unknown) {
  emit(
    "update:modelValue",
    rows.value.map((r, j) =>
      j === i ? { ...r, [key]: value ?? null } : r
    ) as Line[]
  );
}
</script>
<template>
  <div class="approval-lines">
    <el-table
      :data="rows"
      border
      :max-height="380"
      :empty-text="t('approvalFields.empty')"
    >
      <el-table-column type="index" width="44" align="center" />
      <el-table-column
        v-for="c in columns"
        :key="c.field"
        :label="c.title + (c.required && !readonly ? ' *' : '')"
        :min-width="c.kind === 'text' ? 150 : 120"
        :align="c.kind === 'text' ? 'left' : 'right'"
      >
        <template #default="{ row, $index }">
          <span v-if="readonly">{{
            c.kind === "price" && typeof row[c.field] === "number"
              ? row[c.field].toFixed(2)
              : (row[c.field] ?? "—")
          }}</span>
          <el-input
            v-else-if="c.kind === 'text'"
            :model-value="row[c.field]"
            :aria-label="
              t('approvalFields.cell', { row: $index + 1, column: c.title })
            "
            :disabled="disabled"
            maxlength="200"
            :placeholder="c.title"
            @update:model-value="update($index, c.field, $event)"
          />
          <el-input-number
            v-else
            :model-value="row[c.field]"
            :aria-label="
              t('approvalFields.cell', { row: $index + 1, column: c.title })
            "
            :placeholder="c.title"
            :disabled="disabled"
            :controls="false"
            @update:model-value="update($index, c.field, $event)"
          /> </template
      ></el-table-column>
      <el-table-column
        v-if="amounts"
        :label="t('approvalFields.subtotal')"
        min-width="110"
        align="right"
        ><template #default="{ row }">{{
          money(lineCents(row, columns))
        }}</template></el-table-column
      >
      <el-table-column v-if="!readonly" width="76" fixed="right" align="center">
        <template #default="{ $index }"
          ><el-button
            link
            type="danger"
            :disabled="disabled"
            @click="
              emit(
                'update:modelValue',
                rows.filter((_, i) => i !== $index)
              )
            "
            >{{ t("approvalFields.remove") }}</el-button
          ></template
        ></el-table-column
      >
    </el-table>
    <footer>
      <el-button
        v-if="!readonly"
        plain
        type="primary"
        :disabled="disabled || rows.length >= max"
        @click="emit('update:modelValue', [...rows, {}])"
        >+ {{ t("approvalFields.add") }} ({{ rows.length }} /
        {{ max }})</el-button
      >
      <strong v-if="amounts && rows.length"
        >{{ t("approvalFields.total") }} {{ total ?? "—" }}</strong
      >
    </footer>
    <div v-if="issue && !readonly" role="status" class="cell-issue">
      {{ t("approvalFields.invalid", issue) }}
    </div>
  </div>
</template>
<style scoped>
.approval-lines {
  width: 100%;
  min-width: 0;
  font-variant-numeric: tabular-nums;
}

.approval-lines :deep(.el-input-number) {
  width: 100%;
}

footer {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-top: 8px;
}

strong {
  margin-left: auto;
  color: var(--el-color-primary);
}

.cell-issue {
  font-size: 12px;
  line-height: 1.6;
  color: var(--el-color-danger);
}
</style>
