<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { onSessionReset } from "@/platform/lifecycle";
import { useRequestScope } from "@/platform/useRequestScope";
import { hasPerms } from "@/utils/auth";
import { requestMessage } from "./request";
import type { ModuleSpec } from "./spec";

const props = defineProps<{ spec: ModuleSpec; disabled: boolean }>();
const { t } = useI18n();
const grant = permission("devCodegenExportPlugin");
const open = ref(false);
const { busy, error, run, reset } = useRequestScope();
function close() {
  reset();
  open.value = false;
}
watch([() => JSON.stringify(props.spec), () => hasPerms(grant)], close);
onBeforeUnmount(onSessionReset(close));
async function download() {
  if (!open.value || !hasPerms(grant) || props.disabled || busy.value) return;
  const file = await run(async signal => {
    try {
      return (
        await api.devCodegenExportPlugin(
          { body: { spec: props.spec } },
          { signal }
        )
      ).data;
    } catch (reason) {
      throw new Error(requestMessage(reason, t));
    }
  });
  if (!file || !hasPerms(grant) || !open.value) return;
  const a = document.createElement("a");
  a.download = "plugin.json";
  a.href = URL.createObjectURL(
    new Blob([file.content], { type: "application/json;charset=utf-8" })
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  close();
}
</script>
<template>
  <el-button v-perm="grant" :disabled="disabled" @click="open = true">{{
    t("pluginManager.export")
  }}</el-button>
  <el-dialog
    v-model="open"
    append-to-body
    width="min(500px, calc(100vw - 28px))"
    align-center
    :title="t('pluginManager.export')"
    @close="close"
  >
    <strong>{{ spec.moduleName }} / {{ spec.businessName }}</strong>
    <p>{{ t("pluginManager.exportScope") }}</p>
    <el-alert
      type="warning"
      :closable="false"
      :title="t('pluginManager.exportNote')"
    />
    <el-alert v-if="error" type="error" :closable="false" :title="error" />
    <template #footer>
      <el-button @click="close">{{ t("pluginManager.cancel") }}</el-button>
      <el-button
        v-perm="grant"
        type="primary"
        :loading="busy"
        @click="download"
        >{{ t("pluginManager.download") }}</el-button
      >
    </template>
  </el-dialog>
</template>
<style scoped>
p {
  margin: 12px 0;
  line-height: 1.6;
}
</style>
