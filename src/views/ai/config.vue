<script setup lang="ts">
import { buildConfigBody } from "./config-body";
import Refresh from "~icons/ri/refresh-line";
import { onBeforeUnmount, onMounted, reactive, ref } from "vue";
import { useI18n } from "vue-i18n";
import type { components } from "@/api/schema";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { onSessionReset } from "@/platform/lifecycle";
import { useRequestScope } from "@/platform/useRequestScope";
const { t } = useI18n();
type Save = components["schemas"]["AiConfigSaveBody"];
type State = components["schemas"]["AiConfigResult"];
const defaults = (): Save => ({
  enabled: false,
  model: "",
  maxOutputTokens: 2048,
  version: 0,
  apiKey: undefined,
  usePlatformKey: false
});
const form = reactive<Save>(defaults()),
  state = ref<State>();
const editingKey = ref(false);
function closeKeyEditor() {
  editingKey.value = false;
  form.apiKey = undefined;
}
const { busy, error, run, reset } = useRequestScope();
async function load() {
  await run(async signal => {
    const response = await api.aiConfigRead({}, { signal });
    if (signal.aborted) return;
    closeKeyEditor();
    state.value = response.data;
    Object.assign(form, defaults(), {
      enabled: state.value.enabled,
      model: state.value.model,
      maxOutputTokens: state.value.maxOutputTokens,
      version: state.value.version
    });
  });
}
async function save() {
  if (!state.value?.encryptionReady) return;
  const saved = await run(async (signal, key) => {
    const body = buildConfigBody(form, editingKey.value);
    await api.aiConfigSave(
      { body },
      { signal, headers: { "Idempotency-Key": key(body) } }
    );
    closeKeyEditor();
    return true;
  });
  if (saved) await load();
}
const stop = onSessionReset(() => {
  reset();
  closeKeyEditor();
  Object.assign(form, defaults());
  state.value = undefined;
});
onBeforeUnmount(stop);
onMounted(load);
</script>
<template>
  <el-card class="page-panel" shadow="never">
    <template #header
      ><h2>{{ t("aiCapability.config") }}</h2>
      <el-button
        :icon="Refresh"
        text
        :disabled="busy"
        :aria-label="t('aiCapability.refresh')"
        :title="t('aiCapability.refresh')"
        @click="load"
    /></template>
    <el-alert v-if="error" :title="error" type="error" :closable="false" />
    <el-alert
      v-if="state && !state.encryptionReady"
      :title="t('aiCapability.encryptionMissing')"
      type="warning"
      :closable="false"
      show-icon
    />
    <el-form
      class="ai-form"
      autocomplete="off"
      label-position="top"
      @submit.prevent="save"
    >
      <div class="setting-line">
        <strong>{{ t("aiCapability.enabled") }}</strong>
        <el-switch
          v-model="form.enabled"
          :aria-label="t('aiCapability.enabled')"
          :disabled="busy"
        />
      </div>
      <div class="model-options">
        <el-form-item :label="t('aiCapability.model')"
          ><el-input
            v-model="form.model"
            name="model-name"
            autocomplete="off"
            maxlength="150"
            :disabled="busy"
        /></el-form-item>
        <el-form-item :label="t('aiCapability.outputLimit')"
          ><el-input-number
            v-model="form.maxOutputTokens"
            :min="1"
            :max="8192"
            :disabled="busy"
        /></el-form-item>
      </div>
      <el-form-item :label="t('aiCapability.apiKey')">
        <el-button
          v-if="!editingKey"
          v-perm="permission('aiConfigSave')"
          :disabled="busy || form.usePlatformKey || !state?.encryptionReady"
          @click="editingKey = true"
          >{{ t("aiCapability.editKey") }}</el-button
        >
        <div v-else class="key-editor">
          <el-input
            v-model="form.apiKey"
            name="tenant-api-key"
            type="password"
            show-password
            autocomplete="new-password"
            :placeholder="t('aiCapability.keyPlaceholder')"
            :disabled="busy || form.usePlatformKey"
          /><el-button :disabled="busy" @click="closeKeyEditor">{{
            t("crud.cancel")
          }}</el-button>
        </div></el-form-item
      >
      <p v-if="state" class="key-state">
        {{
          t("aiCapability.keyState", {
            tenant: t(
              state.hasTenantKey
                ? "aiCapability.configured"
                : "aiCapability.unconfigured"
            ),
            platform: t(
              state.hasPlatformKey
                ? "aiCapability.configured"
                : "aiCapability.unconfigured"
            )
          })
        }}
      </p>
      <el-form-item
        ><el-checkbox
          v-model="form.usePlatformKey"
          :disabled="busy"
          @change="closeKeyEditor"
          >{{ t("aiCapability.platformKey") }}</el-checkbox
        ></el-form-item
      >
      <el-button
        v-perm="permission('aiConfigSave')"
        type="primary"
        native-type="submit"
        :loading="busy"
        :disabled="!state?.encryptionReady"
        >{{ t("aiCapability.save") }}</el-button
      >
    </el-form>
  </el-card>
</template>

<style scoped>
.key-editor {
  display: flex;
  gap: 8px;
  width: 100%;
}

.el-alert {
  max-width: 800px;
  margin-bottom: 16px;
}

.ai-form :deep(.el-checkbox) {
  height: auto;
  white-space: normal;
}

.ai-form {
  max-width: 800px;
}

.model-options {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  column-gap: 16px;
}

.key-state {
  margin: -8px 0 12px;
  font-size: 13px;
  color: var(--el-text-color-regular);
}

@media (width <= 640px) {
  .model-options {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
