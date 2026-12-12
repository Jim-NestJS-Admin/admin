<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { groupChoices, type Choice } from "./catalog";
const props = defineProps<{
  choices: Choice[];
  multiple?: boolean;
  resources?: boolean;
}>();
const value = defineModel<string | string[]>();
const { t } = useI18n();
const query = ref("");
const groups = computed(() => groupChoices(props.choices, query.value));
function filter(text: string) {
  query.value = text;
}
</script>
<template>
  <el-select-v2
    v-model="value"
    :options="groups"
    :placeholder="t(resources ? 'mcp.searchResource' : 'mcp.searchAction')"
    :multiple="multiple"
    :filter-method="filter"
    :reserve-keyword="false"
    :height="300"
    :item-height="38"
    :max-collapse-tags="3"
    :no-data-text="t('mcp.noMatch')"
    clearable
    collapse-tags
    collapse-tags-tooltip
    filterable
    @visible-change="open => !open && filter('')"
  >
    <template #default="{ item }">
      <div class="choice" :title="item.value">
        <span>{{ item.label }}</span>
        <el-tag
          v-if="item.defaultConfirm"
          type="warning"
          size="small"
          effect="plain"
          >{{ t("mcp.defaultBadge") }}</el-tag
        >
      </div>
    </template>
  </el-select-v2>
</template>
<style scoped>
.choice {
  display: flex;
  gap: 8px;
  align-items: center;
  padding-right: 18px;
}

.choice > span:first-child {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
