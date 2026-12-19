<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { useRequestScope } from "@/platform/useRequestScope";
const props = defineProps<{
  operations: boolean;
  row: components["schemas"]["CompositionItem"];
}>();
defineEmits<{ close: [] }>();
const { t } = useI18n();
const label = (name: string) => t("composition." + name);
const { busy, error, run } = useRequestScope();
const events = ref<components["schemas"]["CompositionLog"][]>([]);
const more = ref(false);
async function load() {
  const result = await run(
    async signal =>
      (
        await (
          props.operations
            ? api.taskCompositionOperationsHistory
            : api.taskCompositionHistory
        )(
          { body: { id: props.row.id, before: events.value.at(-1)?.id } },
          { signal }
        )
      ).data
  );
  if (result) {
    events.value.push(...result.list);
    more.value = result.more;
  }
}
onMounted(load);
</script>
<template>
  <el-drawer
    :model-value="true"
    append-to-body
    size="min(440px,100vw)"
    :title="label('history')"
    @close="$emit('close')"
  >
    <header>
      <strong>{{ row.name }} #{{ row.id }}</strong
      ><el-tag>{{ label(row.phase) }}</el-tag>
    </header>
    <small>{{ label("latest") }}</small>
    <el-timeline v-if="events.length">
      <el-timeline-item
        v-for="event in events"
        :key="event.id"
        :timestamp="new Date(event.createdAt).toLocaleString()"
        :type="
          event.kind === 'failed'
            ? 'danger'
            : event.kind === 'committed'
              ? 'success'
              : event.kind === 'retry'
                ? 'warning'
                : 'primary'
        "
      >
        <strong>{{ label("events." + event.kind) }}</strong>
        <code>{{ event.action }}</code>
        <div v-if="event.failureCode">{{ label(event.failureCode) }}</div>
      </el-timeline-item>
    </el-timeline>
    <el-alert v-if="error" :title="error" type="error" :closable="false" />
    <el-empty
      v-else-if="!busy && !events.length"
      :description="label('noEvents')"
    />
    <el-button v-if="busy || more || error" :loading="busy" @click="load">{{
      label(error ? "refresh" : "more")
    }}</el-button>
  </el-drawer>
</template>
<style scoped>
header {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
  overflow-wrap: anywhere;
}

small {
  display: block;
  margin: 8px 0 24px;
  color: var(--el-text-color-secondary);
}

code {
  margin-inline-start: 6px;
  overflow-wrap: anywhere;
}
</style>
