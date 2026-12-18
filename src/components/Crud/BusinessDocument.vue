<script setup lang="ts">
import { computed, ref } from "vue";
import { useElementSize } from "@vueuse/core";
import { useI18n } from "vue-i18n";
import { defaultCell } from "./model.mjs";
import { displayValue, exactSum } from "./document-values.mjs";
import type { CrudRecord } from "./types";
type Field = {
  field: string;
  label: string;
  kind?: "money" | "number";
  sum?: boolean;
};
const props = defineProps<{
  title: string;
  record: CrudRecord;
  fields: Field[];
  numberField?: string;
  amount?: Field;
  lines?: CrudRecord[];
  columns?: Field[];
  lineTitle?: string;
  currency?: string;
  fallback?: string;
}>();
const root = ref<HTMLElement>();
const { width } = useElementSize(root);
const { t, locale } = useI18n();
const visible = (row: CrudRecord, f: string) =>
  defaultCell(row, f).state !== "hidden";
const show = (row: CrudRecord, col: Field) =>
  displayValue(row, col, locale.value, props.currency);
const details = computed(() =>
  props.fields.filter(f => visible(props.record, f.field))
);
const shown = computed(() =>
  (props.columns ?? []).filter(c =>
    props.lines?.some(row => visible(row, c.field))
  )
);
const totals = computed(() =>
  shown.value.map((col, i) =>
    i === 0
      ? t("businessDoc.total")
      : col.sum
        ? exactSum(props.lines ?? [], col, locale.value)
        : ""
  )
);
</script>
<template>
  <article ref="root" class="business-doc">
    <header>
      <div>
        <h3>{{ title }}</h3>
        <span
          v-if="numberField && visible(record, numberField)"
          class="serial"
          >{{ show(record, { field: numberField, label: "" }) }}</span
        >
      </div>
      <div v-if="amount && visible(record, amount.field)" class="amount">
        <small>{{ amount.label }}</small
        ><strong>{{ show(record, amount) }}</strong>
      </div>
    </header>
    <dl v-if="details.length" class="facts">
      <div
        v-for="f in details"
        :key="f.field"
        :class="{
          wide: show(record, f).length > 32 || show(record, f).includes('\n')
        }"
      >
        <dt>{{ f.label }}</dt>
        <dd>
          <slot :name="'field-' + f.field" :text="show(record, f)">{{
            show(record, f)
          }}</slot>
        </dd>
      </div>
    </dl>
    <slot name="references" />
    <section v-if="lineTitle">
      <h4>
        {{ lineTitle }} <small v-if="lines?.length">{{ lines.length }}</small>
      </h4>
      <div
        v-if="shown.length && lines && width && width < 470"
        class="compact-lines"
      >
        <dl v-for="(row, i) in lines" :key="i">
          <div v-for="col in shown" :key="col.field">
            <dt>{{ col.label }}</dt>
            <dd>{{ show(row, col) }}</dd>
          </div>
        </dl>
        <dl v-if="shown.some(c => c.sum)" class="sum">
          <dt>{{ t("businessDoc.total") }}</dt>
          <template v-for="col in shown" :key="col.field">
            <div v-if="col.sum">
              <dt>{{ col.label }}</dt>
              <dd>{{ exactSum(lines, col, locale) }}</dd>
            </div>
          </template>
        </dl>
      </div>
      <el-table
        v-else-if="shown.length && lines"
        :data="lines"
        :show-summary="shown.some(c => c.sum)"
        :summary-method="() => totals"
        :max-height="410"
        class="lines"
      >
        <el-table-column
          v-for="(c, index) in shown"
          :key="c.field"
          :label="c.label"
          :align="c.kind ? 'right' : 'left'"
          :min-width="index === 0 ? 152 : c.kind === 'number' ? 76 : 106"
        >
          <template #default="{ row }">{{
            show(row, c)
          }}</template></el-table-column
        >
      </el-table>
      <p v-else-if="fallback" class="fallback">{{ fallback }}</p>
      <el-empty v-else :image-size="50" />
    </section>
    <slot name="attachments" /><slot />
  </article>
</template>
<style scoped lang="scss">
.business-doc {
  min-width: 0;
  font-variant-numeric: tabular-nums;
  color: var(--el-text-color-primary);
  overflow-wrap: anywhere;
}

header {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  margin: 0 0 12px;
}

h3,
h4 {
  margin: 0;
  font-weight: 600;
}

h3 {
  font-size: 16px;
}

h4 {
  display: flex;
  gap: 9px;
  align-items: center;
  margin: 18px 0 10px;
  font-size: 15px;
}

.serial,
small {
  font-size: 13px;
  color: var(--el-text-color-secondary);
}

.serial {
  display: block;
  margin-top: 5px;
  font-family: monospace;
}

.amount {
  text-align: end;
}

strong {
  display: block;
  font-size: 24px;
  color: var(--el-color-primary);
  letter-spacing: -0.4px;
}

h4 small {
  padding: 1px 7px;
  background: var(--el-fill-color);
  border-radius: 6px;
}

.compact-lines {
  max-height: 26rem;
  overflow-y: auto;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;

  dl {
    padding: 10px 12px;
    margin: 0;
  }

  dl + dl {
    border-top: 1px solid var(--el-border-color-lighter);
  }

  dl div {
    display: flex;
    gap: 12px;
    justify-content: space-between;
    line-height: 1.8;
  }

  dt {
    color: var(--el-text-color-regular);
  }

  dd {
    margin: 0;
    text-align: end;
  }

  .sum {
    font-weight: 600;
    background: var(--el-fill-color-light);
  }
}

.lines {
  --el-table-header-bg-color: var(--el-fill-color-light);

  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;
}

:deep(.el-table__footer .cell) {
  font-weight: 600;
}

.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 185px), 1fr));
  gap: 14px 24px;
  padding: 14px 16px;
  margin: 0;
  line-height: 1.5;
  background: var(--el-fill-color-lighter);
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;

  .wide {
    grid-column: 1/-1;
  }

  dt {
    font-size: 13px;
    color: var(--el-text-color-regular);
  }

  dd {
    margin: 4px 0 0;
    font-size: 15px;
    font-weight: 500;
    white-space: pre-wrap;
  }
}

.fallback {
  white-space: pre-wrap;
}
</style>
