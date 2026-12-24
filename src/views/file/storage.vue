<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { useI18n } from "vue-i18n";
import { api, type OperationResponse } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { onSessionReset } from "@/platform/lifecycle";
import { useRequestScope } from "@/platform/useRequestScope";
import { regions, storageBody, type StorageForm } from "./model";
import UploadPolicy from "./UploadPolicy.vue";
defineOptions({ name: "FileStorage" });
const { t } = useI18n();
const { busy, error, run } = useRequestScope();
type State = OperationResponse<"fileStorageInfo">["data"];
const current = ref<State>();
const form = reactive<StorageForm>({ provider: "local", revision: 0 });
const options = computed(() => ({
  local: t("fileCenter.local"),
  cos: t("fileCenter.cos"),
  oss: t("fileCenter.oss"),
  s3: "Amazon S3"
}));
const cloud = computed(() => form.provider !== "local");
const ready = computed(
  () =>
    !!current.value &&
    !busy.value &&
    (cloud.value
      ? current.value.encryptionReady &&
        form.bucket?.trim() &&
        form.region?.trim() &&
        form.secretId?.trim() &&
        form.secretKey?.trim()
      : current.value.provider !== "local")
);
function clearKeys() {
  form.secretId = "";
  form.secretKey = "";
}
function select() {
  clearKeys();
  const same = current.value?.provider === form.provider;
  form.bucket = same ? current.value.bucket : "";
  form.region = same ? current.value.region : "";
}
function apply(state: State) {
  current.value = state;
  form.provider = state.provider;
  form.revision = state.revision;
  select();
}
async function load() {
  const state = await run(
    async signal => (await api.fileStorageInfo({}, { signal })).data
  );
  if (state) apply(state);
}
async function save() {
  if (!ready.value) return;
  const snapshot = current.value;
  try {
    await ElMessageBox.confirm(
      t("fileCenter.confirm", { name: options.value[form.provider] }),
      t("fileCenter.storage"),
      {
        type: "warning",
        confirmButtonText: t("fileCenter.save"),
        cancelButtonText: t("crud.cancel")
      }
    );
  } catch {
    return;
  }
  if (!ready.value || current.value !== snapshot) return;
  const state = await run(
    async signal =>
      (
        await api.fileStorageSave(
          { body: storageBody(form) },
          { signal, headers: { "Idempotency-Key": crypto.randomUUID() } }
        )
      ).data
  );
  clearKeys();
  if (state) {
    apply(state);
    ElMessage.success(t("fileCenter.saved"));
  }
}
const stop = onSessionReset(() => {
  current.value = undefined;
  clearKeys();
});
onBeforeUnmount(() => {
  stop();
  clearKeys();
});
onMounted(load);
</script>
<template>
  <el-card v-loading="busy" class="page-panel" shadow="never">
    <template #header
      ><div class="storage-header">
        <strong>{{ t("fileCenter.storage") }}</strong
        ><el-tag v-if="current" effect="plain"
          >{{ t("fileCenter.active") }} ·
          {{ options[current.provider] }}</el-tag
        >
      </div></template
    >
    <div class="storage-content">
      <el-alert v-if="error" :title="t(error)" type="error" :closable="false"
        ><el-button link @click="load">{{
          t("fileCenter.retry")
        }}</el-button></el-alert
      >
      <el-form
        v-if="current"
        label-position="top"
        :disabled="busy"
        @submit.prevent="save"
      >
        <el-form-item :label="t('fileCenter.provider')">
          <el-radio-group
            v-model="form.provider"
            class="providers"
            @change="select"
          >
            <el-radio-button
              v-for="(label, id) in options"
              :key="id"
              :value="id"
              >{{ label }}</el-radio-button
            >
          </el-radio-group>
        </el-form-item>
        <template v-if="form.provider !== 'local'">
          <el-alert
            v-if="!current.encryptionReady"
            :title="t('fileCenter.keyRequired')"
            :closable="false"
            type="warning"
          />
          <div class="storage-grid">
            <el-form-item :label="t('fileCenter.bucket')" required
              ><el-input
                v-model="form.bucket"
                :placeholder="
                  form.provider === 'cos'
                    ? 'example-1250000000'
                    : 'example-files'
                "
                maxlength="63"
            /></el-form-item>
            <el-form-item :label="t('fileCenter.region')" required
              ><el-input
                v-model="form.region"
                :placeholder="regions[form.provider]"
                maxlength="64"
            /></el-form-item>
            <el-form-item
              :label="form.provider === 'cos' ? 'SecretId' : 'AccessKey ID'"
              required
              ><el-input
                v-model="form.secretId"
                :disabled="!current.encryptionReady"
                autocomplete="off"
                maxlength="128"
            /></el-form-item>
            <el-form-item
              :label="
                form.provider === 'cos' ? 'SecretKey' : 'AccessKey Secret'
              "
              required
              ><el-input
                v-model="form.secretKey"
                :disabled="!current.encryptionReady"
                type="password"
                show-password
                autocomplete="new-password"
                maxlength="256"
            /></el-form-item>
          </div>
          <p>{{ t("fileCenter.privacy") }}</p>
        </template>
        <el-alert
          class="storage-notice"
          show-icon
          :closable="false"
          type="info"
          :title="t('fileCenter.notice')"
        />
        <el-button
          v-perm="permission('fileStorageSave')"
          native-type="submit"
          type="primary"
          :disabled="!ready"
          >{{ t("fileCenter.save") }}</el-button
        >
      </el-form>
      <UploadPolicy v-if="current" />
    </div>
  </el-card>
</template>
<style scoped>
.storage-header {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.storage-content {
  max-width: 800px;
}

.storage-notice {
  margin-bottom: 16px;
}

.storage-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
  column-gap: 20px;
  margin-top: 16px;
}

p {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--el-text-color-regular);
}

.providers {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 145px), 1fr));
  gap: 8px;
  width: 100%;
}

.providers :deep(.el-radio-button__inner) {
  width: 100%;
  padding: 12px 6px;
  overflow-wrap: anywhere;
  white-space: normal;
  border: var(--el-border);
  border-radius: 7px;
  box-shadow: none;
}

.providers :deep(.el-radio-button.is-active .el-radio-button__inner) {
  color: var(--nav-tab-text, var(--el-color-primary));
  background: var(--nav-tab-bg, var(--el-color-primary-light-9));
  border-color: var(--el-color-primary);
  box-shadow: none;
}
</style>
