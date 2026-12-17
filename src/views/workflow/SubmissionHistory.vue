<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { useRequestScope } from "./model";
import SubmissionPreview from "./SubmissionPreview.vue";

const props = defineProps<{ id: string }>();
defineEmits<{ inspect: [id: string, tab: "progress" | "records"] }>();
const { t, locale } = useI18n();
const { busy, error, run } = useRequestScope();
const rows = ref<components["schemas"]["SubmissionSummary"][]>([]);
const more = ref(false);
const expanded = ref<string[]>([]);
async function load() {
  const before = rows.value.at(-1)?.id;
  await run(async signal => {
    const { data } = await api.workflowInstanceSubmissionHistory(
      { body: { id: props.id, before } },
      { signal }
    );
    if (signal.aborted) return;
    rows.value.push(...data.list);
    more.value = data.more;
    if (!before) expanded.value = data.list.slice(0, 2).map(item => item.id);
  });
}
void load();
</script>
<template>
  <el-collapse v-if="rows.length" v-model="expanded">
    <el-collapse-item v-for="row in rows" :key="row.id" :name="row.id">
      <template #title>
        <span class="summary">
          <el-tag
            :type="
              row.status === 'approved'
                ? 'success'
                : row.status === 'returned'
                  ? 'warning'
                  : 'info'
            "
            >{{ t("workflow.instanceStatus." + row.status) }}</el-tag
          >
          <time :datetime="row.createdAt">{{
            new Date(row.createdAt).toLocaleString(locale)
          }}</time>
          <span v-if="row.id === id">{{ t("businessDoc.current") }}</span>
        </span>
      </template>
      <SubmissionPreview
        v-if="expanded.includes(row.id)"
        :id="row.id"
        @inspect="tab => $emit('inspect', row.id, tab)"
      />
    </el-collapse-item>
  </el-collapse>
  <el-skeleton v-if="busy" :rows="2" animated />
  <el-alert v-else-if="error" :closable="false" type="error" :title="t(error)">
    <el-button link @click="load">{{ t("workflow.retry") }}</el-button>
  </el-alert>
  <el-button v-else-if="more" text type="primary" @click="load">{{
    t("businessDoc.more")
  }}</el-button>
  <el-empty v-else-if="!rows.length" :description="t('businessDoc.empty')" />
</template>
<style scoped>
.summary {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  align-items: center;
  line-height: 1.4;
}

.summary span:last-child {
  color: var(--el-text-color-secondary);
}
</style>
