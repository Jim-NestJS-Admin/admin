<script setup lang="ts">
import { computed, ref, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { permission } from "@/platform/system/resources";
import { onSessionReset } from "@/platform/lifecycle";
import { useRequestScope } from "@/platform/useRequestScope";
import { defaultRule } from "@/components/SchedulePicker/rule";
import SchedulePicker from "@/components/SchedulePicker/index.vue";
type Input = components["schemas"]["PlanInput"];
type Identity = components["schemas"]["PlanRef"];
const { t } = useI18n();
const emit = defineEmits<{ saved: [] }>();
const { run, error, busy, reset } = useRequestScope();
const valid = ref(false),
  visible = ref(false);
const options = ref<components["schemas"]["JobOption"][]>([]);
const defaults = (): Input => ({
  kind: "health",
  name: "",
  rule: defaultRule(),
  enabled: true,
  retries: 2,
  retryDelay: 60,
  timeout: 60,
  notify: true,
  overlap: "skip",
  missed: "once"
});
const data = ref<Input>(defaults());
const job = computed(() =>
  options.value.find(item => item.kind === data.value.kind)
);
function setKind(kind: string) {
  data.value.kind = kind;
  data.value.name = t("scheduler." + kind);
  data.value.timeout = kind === "wecom" ? 1800 : 60;
  data.value.overlap = "skip";
}
async function open(row?: Identity, wecom = false) {
  reset();
  valid.value = false;
  visible.value = true;
  data.value = defaults();
  options.value = [];
  await run(async signal => {
    const response = await api.taskPlanOptions({}, { signal });
    if (signal.aborted) return;
    let identity = row;
    if (wecom) {
      const found = (
        await api.taskPlanPage(
          { body: { page: 1, size: 1, eq: { kind: "wecom" } } },
          { signal }
        )
      ).data.list[0];
      if (signal.aborted) return;
      if (found) identity = { id: found.id, version: found.version };
    }
    if (identity) {
      const result = await api.taskPlanDetail({ body: identity }, { signal });
      if (signal.aborted) return;
      data.value = result.data;
    } else setKind(wecom ? "wecom" : "health");
    if (!signal.aborted) options.value = response.data.items;
  });
}
async function save() {
  const ok = await run(async (signal, key) => {
    const body = data.value;
    await api.taskPlanSave(
      { body },
      { signal, headers: { "Idempotency-Key": key(body) } }
    );
    return !signal.aborted;
  });
  if (ok) {
    visible.value = false;
    emit("saved");
    ElMessage.success(t("scheduler.saved"));
  }
}
onBeforeUnmount(
  onSessionReset(() => {
    visible.value = false;
    options.value = [];
  })
);
defineExpose({ open });
</script>
<template>
  <el-drawer
    v-model="visible"
    size="min(640px, 100%)"
    :title="t(data.id ? 'scheduler.edit' : 'scheduler.add')"
    destroy-on-close
    :close-on-click-modal="false"
    @close="reset"
  >
    <el-alert v-if="error" type="error" :closable="false" :title="error" />
    <template v-if="options.length">
      <el-form label-position="top" @submit.prevent>
        <div class="plan-fields">
          <el-form-item :label="t('scheduler.type')" required>
            <el-select
              :model-value="data.kind"
              :disabled="!!data.id"
              @change="setKind"
            >
              <el-option
                v-for="item in options"
                :key="item.kind"
                :label="t('scheduler.' + item.kind)"
                :value="item.kind"
              />
            </el-select>
          </el-form-item>
          <el-form-item required :label="t('scheduler.name')"
            ><el-input v-model="data.name" maxlength="64"
          /></el-form-item>
        </div>
        <SchedulePicker
          v-model="data.rule"
          :min-seconds="job?.minSeconds"
          @valid="valid = $event"
        />
      </el-form>
      <el-collapse class="plan-policy">
        <el-collapse-item :title="t('scheduler.policy')">
          <el-form label-position="top">
            <div class="plan-fields">
              <el-form-item :label="t('scheduler.missed')"
                ><el-select v-model="data.missed"
                  ><el-option
                    value="once"
                    :label="t('scheduler.catchup')" /><el-option
                    value="skip"
                    :label="t('scheduler.skip')" /></el-select
              ></el-form-item>
              <el-form-item :label="t('scheduler.overlap')"
                ><el-select v-model="data.overlap" :disabled="!job?.parallel"
                  ><el-option
                    value="skip"
                    :label="t('scheduler.skip')" /><el-option
                    value="parallel"
                    :label="t('scheduler.parallel')" /></el-select
              ></el-form-item>
              <el-form-item
                v-for="key in ['retries', 'retryDelay', 'timeout'] as const"
                :key="key"
                :label="t('scheduler.' + key)"
              >
                <el-input-number
                  v-model="data[key]"
                  :min="key === 'retries' ? 0 : 5"
                  :max="
                    key === 'retries' ? 5 : key === 'timeout' ? 3600 : 86400
                  "
                />
              </el-form-item>
              <el-form-item :label="t('scheduler.notify')"
                ><el-switch v-model="data.notify"
              /></el-form-item>
            </div>
          </el-form>
        </el-collapse-item>
      </el-collapse>
    </template>
    <template #footer>
      <div class="plan-actions">
        <el-switch
          v-model="data.enabled"
          :active-text="t('scheduler.enabled')"
        />
        <el-button @click="visible = false">{{
          t("scheduler.cancel")
        }}</el-button>
        <el-button
          v-perm="permission('taskPlanSave')"
          :loading="busy"
          type="primary"
          :disabled="!job || !valid || !data.name.trim()"
          @click="save"
          >{{ t("scheduler.save") }}</el-button
        >
      </div>
    </template>
  </el-drawer>
</template>
<style scoped>
.plan-fields {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(215px, 100%), 1fr));
  column-gap: 16px;
}

.plan-policy {
  margin-top: 20px;
}

.plan-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.plan-actions :deep(.el-button + .el-button) {
  margin-inline-start: 0;
}

.plan-actions .el-switch {
  margin-right: auto;
}
</style>
