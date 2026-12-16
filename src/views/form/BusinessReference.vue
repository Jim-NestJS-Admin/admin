<script setup lang="ts">
import { computed, ref, watch, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { canSelect } from "./reference-fields";
import { api } from "@/api/client";
import { onSessionReset } from "@/platform/lifecycle";
import CrudRecordDetails from "@/components/Crud/CrudRecordDetails.vue";
import Search from "~icons/ri/search-line";
import Link from "~icons/ri/link";
import { useSources, type Config, type Row } from "./business";
const props = defineProps<{
  modelValue?: string | null;
  config: Config;
  readonly?: boolean;
  disabled?: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [value: string | null] }>();
const { t } = useI18n();
const { sources, loading, failed, refresh } = useSources();
const source = computed(() =>
  sources.value.find(item => item.source === props.config.source)
);
const columns = computed(
  () =>
    source.value?.columns.filter(c => props.config.fields.includes(c.key)) ?? []
);
const detail = ref<Row>(),
  reading = ref(false);
const items = computed(() =>
  columns.value
    .filter(c => detail.value?.cells[c.key] !== undefined)
    .map(c => ({ field: c.key, label: c.label, wide: false }))
);
const open = ref(false),
  keyword = ref(""),
  busy = ref(false),
  error = ref(false);
const page = ref(1),
  total = ref(0),
  size = ref(10),
  rows = ref<Row[]>([]);
let searchRequest: AbortController | undefined;
let readRequest: AbortController | undefined;
function reset() {
  searchRequest?.abort();
  readRequest?.abort();
  open.value = false;
  rows.value = [];
  detail.value = undefined;
  reading.value = false;
  busy.value = false;
}
const remove = onSessionReset(reset);
onBeforeUnmount(() => {
  remove();
  reset();
});
watch(
  () => [props.modelValue, JSON.stringify(props.config), source.value?.source],
  async () => {
    reset();
    if (!source.value || !props.modelValue) return;
    const controller = (readRequest = new AbortController());
    reading.value = true;
    try {
      const { data } = await api.formReferenceRead(
        { body: { ...props.config, value: props.modelValue } },
        { signal: controller.signal }
      );
      if (!controller.signal.aborted) detail.value = data;
    } catch {
      if (!controller.signal.aborted) detail.value = undefined;
    } finally {
      if (!controller.signal.aborted) reading.value = false;
    }
  },
  { immediate: true }
);
async function search(next = 1) {
  searchRequest?.abort();
  const controller = (searchRequest = new AbortController());
  busy.value = true;
  page.value = next;
  error.value = false;
  rows.value = [];
  try {
    const { data } = await api.formReferenceSearch(
      {
        body: {
          ...props.config,
          page: next,
          keyword: keyword.value.trim() || undefined
        }
      },
      { signal: controller.signal }
    );
    if (controller.signal.aborted) return;
    rows.value = data.list;
    total.value = data.total;
    size.value = data.size;
  } catch {
    if (!controller.signal.aborted) {
      error.value = true;
      total.value = 0;
    }
  } finally {
    if (!controller.signal.aborted) busy.value = false;
  }
}
const selectable = (row: Row) => canSelect(props.config.fields, row.cells);
function choose(row: Row) {
  if (props.readonly || props.disabled || !selectable(row)) return;
  open.value = false;
  if (row.value === props.modelValue) detail.value = row;
  emit("update:modelValue", row.value);
}
function start() {
  keyword.value = "";
  open.value = true;
  void search();
}
</script>
<template>
  <div v-loading="reading || loading" class="business-reference">
    <el-button v-if="failed" link type="primary" @click="refresh">{{
      t("businessRef.retry")
    }}</el-button>
    <el-text
      v-else-if="!loading && (!source || (modelValue && !reading && !detail))"
      type="warning"
      >{{ t("businessRef.denied") }}</el-text
    >
    <template v-if="detail">
      <div class="summary">
        <CrudRecordDetails :items="items">
          <template #default="{ item }">
            {{ detail.cells[item.field] || "—" }}
            <el-tag
              size="small"
              effect="light"
              :type="
                columns.find(c => c.key === item.field)?.live
                  ? 'primary'
                  : 'info'
              "
              >{{
                t(
                  columns.find(c => c.key === item.field)?.live
                    ? "businessRef.live"
                    : modelValue?.startsWith("ref:")
                      ? "businessRef.saved"
                      : "businessRef.pending"
                )
              }}</el-tag
            >
          </template>
        </CrudRecordDetails>
        <el-alert
          v-if="detail.changed"
          show-icon
          :closable="false"
          :type="modelValue?.startsWith('ref:') ? 'info' : 'warning'"
          :title="
            t(
              modelValue?.startsWith('ref:')
                ? 'businessRef.changed'
                : 'businessRef.stale'
            )
          "
        />
      </div>
    </template>
    <span v-else-if="readonly && !modelValue">—</span>
    <div v-if="!readonly && source" class="actions">
      <el-button
        type="primary"
        plain
        :icon="Link"
        :disabled="disabled"
        @click="start"
        >{{
          t(modelValue ? "businessRef.replace" : "businessRef.pick", {
            source: source.label
          })
        }}</el-button
      >
      <el-button
        v-if="modelValue"
        link
        :disabled="disabled"
        @click="emit('update:modelValue', null)"
        >{{ t("reference.clear") }}</el-button
      >
    </div>
    <el-dialog
      v-if="open && source"
      v-model="open"
      :title="t('businessRef.pick', { source: source.label })"
      width="min(720px,94vw)"
      append-to-body
      destroy-on-close
      @closed="searchRequest?.abort()"
    >
      <div class="lookup">
        <el-input
          v-model="keyword"
          :prefix-icon="Search"
          clearable
          :maxlength="80"
          :placeholder="
            t('businessRef.placeholder', { key: columns[0]?.label })
          "
          @keyup.enter.stop.prevent="search()"
          @clear="search()"
        />
        <el-button type="primary" :loading="busy" @click="search()">{{
          t("businessRef.search")
        }}</el-button>
      </div>
      <el-alert
        v-if="error"
        type="error"
        :closable="false"
        :title="t('businessRef.error')"
      />
      <el-table
        v-else
        v-loading="busy"
        row-key="value"
        :data="rows"
        max-height="50vh"
        @row-dblclick="choose"
      >
        <el-table-column
          v-for="col in columns"
          :key="col.key"
          :label="col.label"
          :min-width="col === columns[0] ? 160 : 110"
          show-overflow-tooltip
        >
          <template #default="{ row }">{{
            row.cells[col.key] ?? "—"
          }}</template>
        </el-table-column>
        <el-table-column width="110" fixed="right" align="right">
          <template #default="{ row }"
            ><el-button
              link
              type="primary"
              :disabled="!selectable(row as Row)"
              @click="choose(row as Row)"
              >{{
                t(
                  selectable(row as Row)
                    ? "businessRef.select"
                    : "businessRef.limited"
                )
              }}</el-button
            ></template
          >
        </el-table-column>
      </el-table>
      <el-pagination
        v-if="total > size"
        :pager-count="5"
        layout="prev,pager,next"
        :total="total"
        :page-size="size"
        :current-page="page"
        @current-change="search"
      />
    </el-dialog>
  </div>
</template>
<style scoped lang="scss">
.business-reference {
  width: 100%;
  min-height: 32px;
}

.summary {
  padding: 12px 16px;
  line-height: 1.5;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;

  .el-tag {
    margin-inline-start: 6px;
  }
}

.summary + .actions {
  margin-top: 10px;
}

.lookup {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.el-pagination {
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
