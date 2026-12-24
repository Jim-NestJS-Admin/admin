<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { ElMessage } from "element-plus";
import { useI18n } from "vue-i18n";
import { api, type OperationResponse } from "@/api/client";
import { hasPerms } from "@/utils/auth";
import { onSessionReset } from "@/platform/lifecycle";
import { permission } from "@/platform/system/resources";
import { useRequestScope } from "@/platform/useRequestScope";

const { t } = useI18n();
const { busy, error, run } = useRequestScope();
type Policy = OperationResponse<"fileStoragePolicy">["data"];
const policy = ref<Policy>();
const maxMiB = ref<number>();
const extensions = ref<string[]>([]);
const write = permission("fileUploadPolicySave");
const ready = computed(() => {
  const value = policy.value;
  const size = maxMiB.value;
  return (
    value &&
    hasPerms(write) &&
    !busy.value &&
    size &&
    Number.isInteger(size) &&
    size >= 1 &&
    size <= 1024 &&
    extensions.value.length &&
    (size !== value.maxMiB ||
      value.extensions.length !== extensions.value.length ||
      value.extensions.some(ext => !extensions.value.includes(ext)))
  );
});
function apply(value: Policy) {
  policy.value = value;
  maxMiB.value = value.maxMiB;
  extensions.value = [...value.extensions];
}
async function load() {
  const value = await run(
    async signal => (await api.fileStoragePolicy({}, { signal })).data
  );
  if (value) apply(value);
}
async function save() {
  if (!ready.value || !maxMiB.value) return;
  const body = { maxMiB: maxMiB.value, extensions: [...extensions.value] };
  const value = await run(
    async signal =>
      (
        await api.fileUploadPolicySave(
          { body },
          { signal, headers: { "Idempotency-Key": crypto.randomUUID() } }
        )
      ).data
  );
  if (value) {
    apply(value);
    ElMessage.success(t("fileCenter.policySaved"));
  }
}
const stop = onSessionReset(() => {
  policy.value = undefined;
  extensions.value = [];
  maxMiB.value = undefined;
});
onBeforeUnmount(stop);
onMounted(load);
</script>
<template>
  <section v-loading="busy">
    <el-divider />
    <h3>{{ t("fileCenter.policy") }}</h3>
    <el-alert v-if="error" :title="t(error)" type="error" :closable="false">
      <el-button link @click="load">{{ t("fileCenter.retry") }}</el-button>
    </el-alert>
    <el-form
      v-if="policy"
      label-position="top"
      :disabled="busy || !hasPerms(write)"
      @submit.prevent="save"
    >
      <el-form-item :label="t('fileCenter.policySize')" required>
        <el-input-number
          v-model="maxMiB"
          :min="1"
          :max="1024"
          :precision="0"
          controls-position="right"
        />
        <span class="unit">MiB</span>
      </el-form-item>
      <el-form-item
        :label="t('fileCenter.policyFormats')"
        required
        :error="extensions.length ? '' : t('fileCenter.policyRequired')"
      >
        <el-checkbox-group v-model="extensions">
          <el-checkbox
            v-for="ext in policy.supported"
            :key="ext"
            :value="ext"
            >{{ ext.toUpperCase() }}</el-checkbox
          >
        </el-checkbox-group>
      </el-form-item>
      <p>{{ t("fileCenter.policyHelp") }}</p>
      <el-button
        v-perm="write"
        type="primary"
        native-type="submit"
        :disabled="!ready"
        >{{ t("fileCenter.policySave") }}</el-button
      >
    </el-form>
  </section>
</template>
<style scoped>
h3 {
  margin: 0 0 18px;
  font-size: 16px;
  font-weight: 600;
}

.unit {
  margin-left: 10px;
  color: var(--el-text-color-secondary);
}

.el-checkbox-group {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(94px, 1fr));
  width: 100%;
}

p {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--el-text-color-regular);
}
</style>
