<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { upgradeTarget } from "./upgradeTarget";
import { useI18n } from "vue-i18n";
const props = defineProps<{
  moduleId: string;
  specText: string;
  fingerprint?: string;
}>();
const target = ref("");
const preview = ref("");
watch(
  () => [props.specText, props.fingerprint] as const,
  async ([spec, fingerprint], _, cleanup) => {
    preview.value = "";
    target.value = "";
    let active = true;
    cleanup(() => {
      active = false;
    });
    const [hash, stamp] = await Promise.all([
      upgradeTarget(spec),
      fingerprint ? upgradeTarget(JSON.stringify(fingerprint)) : ""
    ]).catch(() => ["", ""]);
    if (active) {
      target.value = hash;
      preview.value = stamp;
    }
  },
  { immediate: true }
);
const { t } = useI18n();
const input = ref("");
const allowed = new Set([
  "grants_unknown",
  "grants_missing",
  "registration",
  "history_unknown",
  "diverged",
  "schema_unknown",
  "schema",
  "pending",
  "blocked"
]);
const issues = computed<string[]>(() => {
  if (!input.value.trim()) return [];
  try {
    const { diagnostics: d, valid } = JSON.parse(input.value);
    if (
      d?.version !== 3 ||
      d.scope !== "offline" ||
      d.module !== props.moduleId ||
      typeof valid !== "boolean" ||
      !Array.isArray(d.issues) ||
      !d.issues.every(
        (k: unknown) => typeof k === "string" && allowed.has(k)
      ) ||
      valid === d.issues.includes("blocked")
    )
      return ["invalid"];
    if (
      !target.value ||
      d.target !== target.value ||
      (d.preview && d.preview !== preview.value)
    )
      return ["stale"];
    const result = new Set<string>(d.issues);
    const states = [d.evidence?.columns, d.evidence?.indexes];
    if (states.includes("conflict")) result.add("schema");
    if (
      !preview.value ||
      d.preview !== preview.value ||
      d.evidence?.audit !== true ||
      d.evidence?.history !== true ||
      states.some(x => !["verified", "not_applicable", "conflict"].includes(x))
    )
      result.add("incomplete");
    return result.size ? [...result] : ["clear"];
  } catch {
    return ["invalid"];
  }
});
</script>
<template>
  <details class="upgrade-report">
    <summary>{{ t("codegen.upgrade.heading") }}</summary>
    <p>{{ t("codegen.upgrade.hint") }}</p>
    <el-input
      v-model="input"
      type="textarea"
      :rows="3"
      :maxlength="65536"
      :aria-label="t('codegen.upgrade.heading')"
    />
    <ul aria-live="polite">
      <li v-for="item in issues" :key="item">
        {{ t("codegen.upgrade." + item) }}
      </li>
    </ul>
  </details>
</template>
<style scoped>
.upgrade-report {
  flex: none;
  margin-bottom: 12px;
  overflow-wrap: anywhere;
}

summary {
  color: var(--el-color-primary);
  cursor: pointer;
}

ul {
  padding-inline-start: 20px;
}
</style>
