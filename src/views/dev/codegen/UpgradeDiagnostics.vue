<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
const props = defineProps<{ moduleId: string }>();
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
      d?.scope !== "offline" ||
      d.module !== props.moduleId ||
      typeof valid !== "boolean" ||
      !Array.isArray(d.issues) ||
      !d.issues.every(
        (k: unknown) => typeof k === "string" && allowed.has(k)
      ) ||
      valid === d.issues.includes("blocked")
    )
      return ["invalid"];
    return d.issues.length ? [...new Set<string>(d.issues)] : ["clear"];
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
