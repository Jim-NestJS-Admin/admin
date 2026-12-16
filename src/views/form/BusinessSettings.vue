<script setup lang="ts">
import { toggleFields } from "./reference-fields";
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useSources, type Config } from "./business";
const props = defineProps<{ modelValue?: Config }>();
const emit = defineEmits<{ "update:modelValue": [config: Config] }>();
const { t } = useI18n();
const { sources, loading, failed, refresh } = useSources();
const current = computed(() =>
  sources.value.find(item => item.source === props.modelValue?.source)
);
function choose(source: string) {
  const item = sources.value.find(s => s.source === source);
  if (item)
    emit("update:modelValue", { source, fields: item.columns.map(c => c.key) });
}
function toggle(key: string, checked: boolean) {
  if (!current.value) return;
  const fields = toggleFields(
    current.value.columns,
    props.modelValue?.fields ?? [],
    key,
    checked
  );
  emit("update:modelValue", { source: current.value.source, fields });
}
</script>
<template>
  <div class="source-settings">
    <el-select
      :model-value="current?.source"
      :loading="loading"
      :placeholder="t('businessRef.chooseSource')"
      @change="choose"
    >
      <el-option
        v-for="s in sources"
        :key="s.source"
        :value="s.source"
        :label="s.label"
      />
    </el-select>
    <el-button v-if="failed" link type="primary" @click="refresh">{{
      t("businessRef.retry")
    }}</el-button>
    <el-text
      v-else-if="
        !loading && (!sources.length || (modelValue?.source && !current))
      "
      type="warning"
      size="small"
      >{{ t("businessRef.denied") }}</el-text
    >
    <el-checkbox
      v-for="(column, i) in current?.columns"
      :key="column.key"
      :disabled="i === 0"
      :model-value="modelValue?.fields.includes(column.key)"
      @change="toggle(column.key, !!$event)"
    >
      {{ column.label }}
      <el-tag size="small" :type="column.live ? 'primary' : 'info'">{{
        t(column.live ? "businessRef.live" : "businessRef.saved")
      }}</el-tag>
    </el-checkbox>
    <el-text v-if="current" type="info" size="small">{{
      t("businessRef.hint")
    }}</el-text>
  </div>
</template>
<style scoped>
.source-settings {
  display: grid;
  gap: 4px;
  width: 100%;
}
</style>
