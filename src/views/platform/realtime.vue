<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { permission } from "@/platform/system/resources";
import RealtimeStatus from "./RealtimeStatus.vue";
import { useRequestScope } from "@/platform/useRequestScope";
const { t } = useI18n();
const data = ref<components["schemas"]["RealtimeConfig"]>();
const { run, error, busy } = useRequestScope();
onMounted(async () => {
  data.value = await run(
    async signal => (await api.platformRealtimeInfo({}, { signal })).data
  );
});
async function save() {
  const body = data.value;
  if (!body) return;
  const result = await run(
    async (signal, key) =>
      (
        await api.platformRealtimeSave(
          { body },
          { signal, headers: { "Idempotency-Key": key(body) } }
        )
      ).data
  );
  if (result) {
    data.value = result;
    window.dispatchEvent(new Event("realtime-change"));
    ElMessage.success(t("scheduler.saved"));
  }
}
</script>
<template>
  <div class="realtime-page">
    <RealtimeStatus :saving="busy" :version="data?.version" />
    <el-card class="page-panel" shadow="never">
      <template #header
        ><strong>{{ t("scheduler.realtime") }}</strong></template
      >
      <el-alert v-if="error" type="error" :title="error" :closable="false" />
      <el-form
        v-if="data"
        label-position="top"
        :disabled="busy"
        class="settings"
        @submit.prevent="save"
      >
        <div class="setting-line">
          <div>
            <strong>{{ t("scheduler.websocket") }}</strong>
            <p>{{ t("scheduler.explain") }}</p>
          </div>
          <el-switch
            v-model="data.enabled"
            :aria-label="t('scheduler.websocket')"
          />
        </div>
        <fieldset :disabled="!data.enabled">
          <el-form-item :label="t('scheduler.channels')">
            <el-checkbox
              v-for="field in ['messages', 'approvals', 'tasks'] as const"
              :key="field"
              v-model="data[field]"
              :disabled="!data.enabled"
              >{{ t("scheduler." + field) }}</el-checkbox
            >
          </el-form-item>
          <div class="connection-options">
            <el-form-item :label="t('scheduler.heartbeat')">
              <el-input-number
                v-model="data.heartbeat"
                :min="10"
                :max="60"
                :value-on-clear="30"
                :disabled="!data.enabled"
              />
            </el-form-item>
            <el-form-item :label="t('scheduler.reconnect')"
              ><el-switch v-model="data.reconnect" :disabled="!data.enabled"
            /></el-form-item>
          </div>
        </fieldset>
        <el-button
          v-perm="permission('platformRealtimeSave')"
          :loading="busy"
          type="primary"
          native-type="submit"
          >{{ t("scheduler.save") }}</el-button
        >
      </el-form>
    </el-card>
  </div>
</template>
<style scoped>
.realtime-page {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
  min-width: 0;
}

.settings {
  max-width: 800px;
}

fieldset {
  min-width: 0;
  padding: 0;
  margin: 0;
  border: 0;
}

.connection-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr));
  column-gap: 20px;
}
</style>
