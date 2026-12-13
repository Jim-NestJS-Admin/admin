<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import type { CrudRecord } from "@/components/Crud/types";
import { parentOptions, parentPaths } from "./channels";
const props = defineProps<{
  rows: CrudRecord[];
  current?: unknown;
  modelValue: unknown;
  disabled: boolean;
}>();
const emit = defineEmits<{ "update:modelValue": [value: string | null] }>();
const { t } = useI18n();
const options = computed(() => parentOptions(props.rows, props.current));
const paths = computed(() => parentPaths(options.value));
</script>
<template>
  <el-select-v2
    v-if="rows.length > 500"
    :model-value="modelValue as string"
    :options="paths"
    :disabled="disabled"
    :aria-label="t('cms.channel.parentId')"
    :placeholder="t('cms.channel.root')"
    filterable
    clearable
    @update:model-value="emit('update:modelValue', $event || null)"
  />
  <el-tree-select
    v-else
    :model-value="modelValue as string"
    :data="options"
    :disabled="disabled"
    :aria-label="t('cms.channel.parentId')"
    :placeholder="t('cms.channel.root')"
    node-key="id"
    :props="{ children: '__crudTreeChildren', label: 'label' }"
    check-strictly
    filterable
    clearable
    @update:model-value="emit('update:modelValue', $event || null)"
  />
</template>
