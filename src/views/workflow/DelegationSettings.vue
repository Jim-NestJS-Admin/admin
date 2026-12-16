<script setup lang="ts">
import { ref, computed, watch, onBeforeUnmount, onDeactivated } from "vue";
import { useMediaQuery } from "@vueuse/core";
import { onSessionReset } from "@/platform/lifecycle";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { api, type OperationBody } from "@/api/client";
import { useRequestScope } from "./model";
import ResourceSelect from "./ResourceSelect.vue";
const { t } = useI18n(),
  { run, busy, reset, error } = useRequestScope();
const visible = ref(false),
  version = ref(-1),
  userId = ref(""),
  existing = ref(false),
  period = ref<[Date | null, Date | null]>([null, null]),
  confirmOpen = ref(false),
  pending = ref<OperationBody<"workflowTaskSaveDelegation">>();
const mobilePicker = {
  modifiers: [
    {
      name: "preventOverflow",
      options: { altAxis: true, tether: false, padding: 6 }
    }
  ]
};
const narrow = useMediaQuery("(max-width: 700px)");
const range = computed({
  get() {
    const [from, until] = period.value;
    return from && until ? ([from, until] as [Date, Date]) : null;
  },
  set(value: [Date, Date] | null) {
    period.value = value ?? [null, null];
  }
});
// 与服务端采用相同的时间窗口，确认时再按当前时间校验。
function periodIssue(from?: number, until?: number) {
  const now = Date.now();
  if (from && from < now - 300000) return "workflow.delegationPast";
  if (until && (until <= now || until > now + 90 * 86400000))
    return "workflow.delegationLimit";
  if (from && until && from >= until) return "workflow.delegationOrder";
  return "";
}
const issue = ref("");
function checkPeriod() {
  issue.value = periodIssue(
    period.value[0]?.getTime(),
    period.value[1]?.getTime()
  );
}
watch(period, checkPeriod, { deep: true });
function clear() {
  reset();
  visible.value = false;
  confirmOpen.value = false;
  pending.value = undefined;
  version.value = -1;
  userId.value = "";
  existing.value = false;
  range.value = null;
}
const unsubscribe = onSessionReset(clear);
onBeforeUnmount(unsubscribe);
onDeactivated(clear);
function open() {
  clear();
  visible.value = true;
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
function prepare(enabled: boolean) {
  if (busy.value || version.value < 0 || confirmOpen.value) return;
  if (enabled) {
    checkPeriod();
    if (!userId.value || !range.value || issue.value) return;
    pending.value = {
      version: version.value,
      enabled,
      delegateId: userId.value,
      startsAt: range.value[0].getTime(),
      endsAt: range.value[1].getTime()
    };
  } else {
    pending.value = { version: version.value, enabled };
  }
  confirmOpen.value = true;
}
async function save() {
  if (!confirmOpen.value) return;
  confirmOpen.value = false;
  const body = pending.value;
  if (!body || !visible.value || busy.value || body.version !== version.value)
    return;
  if (body.enabled) {
    issue.value = periodIssue(body.startsAt, body.endsAt);
    if (issue.value) return;
  }
  await run(async (signal, key) => {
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
    @close="clear"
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
      <template v-if="narrow">
        <el-form-item
          v-for="(label, index) in [
            'workflow.delegationFrom',
            'workflow.delegationUntil'
          ]"
          :key="label"
          required
          :label="t(label)"
        >
          <el-date-picker
            v-model="period[index]"
            type="datetime"
            :popper-options="mobilePicker"
            format="YYYY-MM-DD HH:mm"
            time-format="HH:mm"
            :placeholder="t(label)"
          />
        </el-form-item>
      </template>
      <el-form-item v-else required :label="t('workflow.delegationPeriod')">
        <el-date-picker
          v-model="range"
          time-format="HH:mm"
          type="datetimerange"
          format="YYYY-MM-DD HH:mm"
          :start-placeholder="t('workflow.delegationFrom')"
          :end-placeholder="t('workflow.delegationUntil')"
        />
      </el-form-item>
      <p v-if="issue" class="period-error" role="alert">{{ t(issue) }}</p>
      <p v-else-if="narrow" class="period-hint">
        {{ t("workflow.delegationPeriod") }}
      </p>
    </el-form>
    <template #footer>
      <el-space wrap>
        <el-button
          v-if="existing"
          type="danger"
          plain
          :disabled="busy"
          @click="prepare(false)"
          >{{ t("workflow.stopDelegation") }}</el-button
        >
        <el-button :disabled="busy" @click="visible = false">{{
          t("crud.cancel")
        }}</el-button>
        <el-button
          type="primary"
          :loading="busy"
          :disabled="!userId || !range || !!issue"
          @click="prepare(true)"
          >{{ t("workflow.saveDelegation") }}</el-button
        >
      </el-space>
    </template>
    <el-dialog
      v-model="confirmOpen"
      append-to-body
      :title="t('workflow.delegation')"
      width="min(420px, 92vw)"
      @closed="!confirmOpen && (pending = undefined)"
    >
      <p>
        {{
          t(
            pending?.enabled
              ? "workflow.delegationConfirm"
              : "workflow.stopConfirm"
          )
        }}
      </p>
      <template #footer>
        <el-button @click="confirmOpen = false">{{
          t("crud.cancel")
        }}</el-button>
        <el-button
          :type="pending?.enabled ? 'primary' : 'danger'"
          @click="save"
          >{{ t("crud.confirm") }}</el-button
        >
      </template>
    </el-dialog>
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

.period-hint,
.period-error {
  font-size: var(--el-font-size-small);
  color: var(--el-text-color-secondary);
}

.period-error {
  color: var(--el-color-danger);
}
</style>
