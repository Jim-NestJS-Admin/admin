<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessageBox, ElMessage } from "element-plus";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { permission } from "@/platform/system/resources";
import { useRequestScope } from "@/platform/useRequestScope";
const props = defineProps<{ item: components["schemas"]["PluginSummary"] }>();
const emit = defineEmits<{ saved: [] }>();
const { t } = useI18n();
const { run, busy, error } = useRequestScope();
const options = ["enabled", "disabled", "archived"] as const;
const state = ref<(typeof options)[number]>(
  options.find(x => x === props.item.declaration) ?? "enabled"
);
const fields = [
  "affected",
  "blockedAdded",
  "blockedRemoved",
  "permissions",
  "dictionaries"
] as const;
const impact = ref<components["schemas"]["ModuleImpact"]>();
const label = (key: string) => t("plugins." + key);
const target = () => ({ source: props.item.source!, state: state.value });
onBeforeUnmount(() => {
  impact.value = undefined;
});
async function preview() {
  impact.value = undefined;
  impact.value = await run(
    async signal =>
      (await api.devCodegenImpact({ body: target() }, { signal })).data
  );
}
async function save() {
  const plan = impact.value;
  if (!plan?.changed) return;
  const body = { ...target(), digest: plan.digest };
  if (
    !(await ElMessageBox.confirm(
      t("plugins.confirmState", {
        name: props.item.id,
        state: label("target." + state.value)
      }),
      label("saveState"),
      { type: "warning", confirmButtonText: label("saveState") }
    ).catch(() => false)) ||
    plan !== impact.value
  )
    return;
  const saved = await run(
    async (signal, key) =>
      (
        await api.devCodegenState(
          { body },
          { signal, headers: { "Idempotency-Key": key(body) } }
        )
      ).data
  );
  impact.value = undefined;
  if (saved?.applied) {
    ElMessage.success(label("saved"));
    emit("saved");
  }
}
</script>
<template>
  <section>
    <strong>{{ label("desired") }}</strong>
    <div class="tools">
      <el-radio-group
        v-model="state"
        size="small"
        :disabled="busy"
        :aria-label="label('desired')"
        @change="impact = undefined"
      >
        <el-radio-button
          v-for="option in options"
          :key="option"
          :value="option"
          >{{ label("target." + option) }}</el-radio-button
        >
      </el-radio-group>
      <el-button size="small" :loading="busy" @click="preview">{{
        label("preview")
      }}</el-button>
    </div>
    <el-alert v-if="error" :title="error" type="error" :closable="false" />
    <template v-if="impact">
      <p v-for="key in fields" :key="key">
        <b>{{ label(key) }}</b> {{ impact[key].join(", ") || "—" }}
      </p>
      <el-button
        v-if="impact.changed"
        v-perm="permission('devCodegenState')"
        type="primary"
        size="small"
        :loading="busy"
        @click="save"
        >{{ label("saveState") }}</el-button
      >
      <small v-else>{{ label("unchanged") }}</small>
    </template>
    <small>{{ label("pending") }}</small>
  </section>
</template>
<style scoped>
section {
  padding: 12px;
  overflow-wrap: anywhere;
  background: var(--el-fill-color-light);
  border-radius: 6px;
}

.tools {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin: 10px 0;
}

p {
  margin-bottom: 6px;
  line-height: 1.6;
}

b {
  margin-inline-end: 6px;
}

small {
  display: block;
  margin-top: 8px;
  color: var(--el-text-color-regular);
}
</style>
