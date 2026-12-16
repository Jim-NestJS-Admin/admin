<script setup lang="ts">
import { ref, computed } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage, ElMessageBox } from "element-plus";
import { api } from "@/api/client";
import { useRequestScope } from "./model";
import ResourceSelect from "./ResourceSelect.vue";
const { t } = useI18n(),
  { run, busy, reset, error } = useRequestScope();
const visible = ref(false),
  version = ref(-1),
  userId = ref(""),
  existing = ref(false),
  period = ref<[Date, Date] | null>(null);
const valid = computed(
  () =>
    !!userId.value &&
    period.value?.length === 2 &&
    period.value[0] < period.value[1] &&
    period.value[1].getTime() > Date.now()
);
function open() {
  reset();
  visible.value = true;
  version.value = -1;
  userId.value = "";
  existing.value = false;
  period.value = null;
  void run(async signal => {
    const { data } = await api.workflowTaskDelegation({}, { signal });
    if (signal.aborted) return;
    version.value = data.version;
    if (
      data.delegateId &&
      data.startsAt &&
      data.endsAt &&
      data.endsAt > Date.now()
    ) {
      existing.value = true;
      userId.value = data.delegateId;
      period.value = [
        new Date(Math.max(Date.now(), data.startsAt)),
        new Date(data.endsAt)
      ];
    }
  });
}
async function save(enabled: boolean) {
  if (busy.value || version.value < 0 || (enabled && !valid.value)) return;
  try {
    await ElMessageBox.confirm(
      t(enabled ? "workflow.delegationConfirm" : "workflow.stopConfirm"),
      t("workflow.delegation"),
      { type: "warning" }
    );
  } catch {
    return;
  }
  if (!visible.value) return;
  await run(async (signal, key) => {
    const body = {
      version: version.value,
      enabled,
      ...(enabled && period.value
        ? {
            delegateId: userId.value,
            startsAt: period.value[0].getTime(),
            endsAt: period.value[1].getTime()
          }
        : {})
    };
    await api.workflowTaskSaveDelegation(
      { body },
      { signal, headers: { "Idempotency-Key": key(body) } }
    );
    if (signal.aborted) return;
    ElMessage.success(t("workflow.actionDone"));
    visible.value = false;
  });
}
</script>
<template>
  <el-button text type="primary" @click="open">{{
    t("workflow.delegation")
  }}</el-button>
  <el-dialog
    v-model="visible"
    append-to-body
    destroy-on-close
    width="min(500px, 94vw)"
    :title="t('workflow.delegation')"
    :close-on-click-modal="false"
    @close="reset"
  >
    <el-alert v-if="error" :title="t(error)" type="error" :closable="false" />
    <el-alert
      v-else
      :title="t('workflow.delegationNotice')"
      type="info"
      :closable="false"
    />
    <el-form
      class="delegation-form"
      label-position="top"
      :disabled="busy || version < 0"
    >
      <el-form-item required :label="t('workflow.delegateTo')">
        <ResourceSelect
          kind="users"
          :model-value="userId"
          show-avatars
          :disabled="busy || version < 0"
          @update:model-value="userId = String($event)"
        />
      </el-form-item>
      <el-form-item required :label="t('workflow.delegationPeriod')">
        <el-date-picker
          v-model="period"
          type="datetimerange"
          format="YYYY-MM-DD HH:mm"
          :start-placeholder="t('workflow.delegationFrom')"
          :end-placeholder="t('workflow.delegationUntil')"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-space wrap>
        <el-button
          v-if="existing"
          type="danger"
          plain
          :disabled="busy"
          @click="save(false)"
          >{{ t("workflow.stopDelegation") }}</el-button
        >
        <el-button :disabled="busy" @click="visible = false">{{
          t("workflow.cancel")
        }}</el-button>
        <el-button
          type="primary"
          :loading="busy"
          :disabled="!valid"
          @click="save(true)"
          >{{ t("workflow.saveDelegation") }}</el-button
        >
      </el-space>
    </template>
  </el-dialog>
</template>
<style scoped>
.delegation-form {
  margin-top: 16px;
}

.delegation-form :deep(.el-date-editor) {
  width: 100%;
  min-width: 0;
}
</style>
