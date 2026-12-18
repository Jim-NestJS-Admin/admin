<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { api, type OperationResponse } from "@/api/client";
import { useRequestScope } from "@/platform/useRequestScope";
import Truck from "~icons/ri/send-plane-line";
const props = defineProps<{ id: string; compact?: boolean }>();
const { run, busy, error } = useRequestScope();
const { t, locale } = useI18n();
const rows = ref<OperationResponse<"notifyMessageDeliveries">["data"]["rows"]>(
  []
);
async function load() {
  const data = await run(
    async signal =>
      (
        await api.notifyMessageDeliveries(
          { body: { id: props.id } },
          { signal }
        )
      ).data
  );
  if (data) rows.value = data.rows;
}
</script>
<template>
  <div :class="{ 'delivery-log': !compact }">
    <el-popover
      trigger="click"
      width="min(330px,85vw)"
      placement="bottom-start"
      @show="load"
    >
      <template #reference
        ><el-button
          text
          :icon="Truck"
          :loading="busy"
          :circle="compact"
          :title="t('workflow.deliveryLog')"
          :aria-label="t('workflow.deliveryLog')"
          ><template v-if="!compact">{{
            t("workflow.deliveryLog")
          }}</template></el-button
        ></template
      >
      <el-alert v-if="error" type="error" :closable="false" :title="error" />
      <div v-for="row in rows" :key="row.channel" class="delivery">
        <strong>{{
          row.channel === "inbox"
            ? t("workflow.viaInbox")
            : row.channel === "wecom"
              ? t("workflow.viaWecom")
              : row.channel
        }}</strong>
        <span>{{ t("workflow.deliveryState." + row.status) }}</span>
        <small v-if="row.channel !== 'inbox'">{{
          t("workflow.attempts", { count: row.attempts })
        }}</small>
        <small v-if="row.retryAt"
          >{{ t("workflow.retryAt") }}
          {{ new Date(row.retryAt).toLocaleString(locale) }}</small
        >
      </div>
    </el-popover>
  </div>
</template>
<style scoped>
.delivery-log {
  margin-top: 18px;
}

.delivery {
  display: grid;
  gap: 4px;
  padding: 8px;
}

.delivery + .delivery {
  border-top: 1px solid var(--el-border-color-lighter);
}

small {
  color: var(--el-text-color-secondary);
}
</style>
