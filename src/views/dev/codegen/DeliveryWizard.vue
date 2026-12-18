<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessageBox } from "element-plus";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { permission } from "@/platform/system/resources";
import { useRequestScope } from "@/platform/useRequestScope";
const { t } = useI18n();
const l = (key: string) => t("delivery." + key);
const { busy, run, error } = useRequestScope();
const open = ref(false),
  report = ref<components["schemas"]["DeliveryReport"]>();
const sections = [
  "changes",
  "affected",
  "blocked",
  "files",
  "problems"
] as const;
async function preview() {
  open.value = true;
  report.value = undefined;
  report.value = await run(
    async signal => (await api.devCodegenDelivery({}, { signal })).data
  );
}
async function apply() {
  const prior = report.value;
  if (
    !prior?.digest ||
    !prior.files.length ||
    !(await ElMessageBox.confirm(l("confirm"), l("apply"), {
      type: "warning",
      confirmButtonText: l("apply")
    }).catch(() => false)) ||
    !open.value ||
    prior !== report.value
  )
    return;
  const body = { digest: prior.digest };
  report.value = await run(
    async (signal, key) =>
      (
        await api.devCodegenRegister(
          { body },
          { signal, headers: { "Idempotency-Key": key(body) } }
        )
      ).data
  );
}
</script>
<template>
  <el-button @click="preview">{{ l("title") }}</el-button>
  <el-drawer
    v-model="open"
    append-to-body
    :title="l('title')"
    size="min(720px,100vw)"
    :before-close="
      (done: () => void) => {
        if (!busy) done();
      }
    "
  >
    <el-alert v-if="error" :title="error" type="error" :closable="false" />
    <div v-if="report" class="delivery">
      <el-steps
        simple
        :active="!report.digest ? 0 : report.files.length ? 1 : 2"
        ><el-step
          v-for="key in ['scan', 'register', 'verify']"
          :key="key"
          :title="l(key)"
      /></el-steps>
      <el-alert
        :title="
          l(
            !report.digest
              ? 'invalid'
              : report.files.length
                ? 'pending'
                : 'synced'
          )
        "
        :type="
          !report.digest ? 'error' : report.files.length ? 'info' : 'success'
        "
        :closable="false"
        show-icon
      />
      <section>
        <div v-for="check in report.checks" :key="check.name" class="check">
          <span>{{ l(check.name.replaceAll(".", "_")) }}</span
          ><el-tag :type="check.status === 'pass' ? 'success' : 'warning'">{{
            l(check.status)
          }}</el-tag>
        </div>
      </section>
      <template v-for="key in sections" :key="key">
        <section v-if="report[key].length">
          <h4>{{ l(key) }}</h4>
          <code v-for="item in report[key]" :key="item">{{ item }}</code>
        </section>
      </template>
      <section>
        <h4>{{ l("verify") }}</h4>
        <template v-if="report.digest && !report.files.length">
          <p>{{ l("localOnly") }}</p>
          <code>pnpm jim delivery --local {{ report.digest }}</code>
        </template>
        <p>{{ l("local") }}</p>
        <code v-for="(cmd, i) in report.nextSteps" :key="cmd"
          >{{ i < 2 ? "server" : "admin" }} › {{ cmd }}</code
        >
        <p>{{ l("evidence") }}</p>
      </section>
    </div>
    <template #footer
      ><el-button :loading="busy" @click="preview">{{ l("scan") }}</el-button>
      <el-button
        v-if="report?.files.length"
        v-perm="permission('devCodegenRegister')"
        :disabled="!report.digest || busy"
        type="primary"
        @click="apply"
        >{{ l("apply") }}</el-button
      ></template
    >
  </el-drawer>
</template>
<style scoped>
.delivery {
  display: grid;
  gap: 18px;
  font-size: 14px;
  line-height: 1.65;
  color: var(--el-text-color-regular);
  overflow-wrap: anywhere;
}

.check {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

code {
  display: block;
  padding: 4px 10px;
  background: var(--el-fill-color-light);
}

h4 {
  margin-bottom: 6px;
  color: var(--el-text-color-primary);
}
</style>
