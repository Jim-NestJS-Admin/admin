<script setup lang="ts">
import { hasPerms } from "@/utils/auth";
import {
  useIntervalFn,
  createReusableTemplate,
  useElementSize
} from "@vueuse/core";
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessageBox, ElMessage } from "element-plus";
import CompositionHistory from "./CompositionHistory.vue";
import Refresh from "~icons/ep/refresh";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { permission } from "@/platform/system/resources";
import { onSessionReset } from "@/platform/lifecycle";
import { useRequestScope } from "@/platform/useRequestScope";
type Item = components["schemas"]["CompositionItem"];
type Phase = components["schemas"]["CompositionFilter"]["phase"];
const selected = ref<Item>();
const panel = ref<HTMLElement>();
const { width } = useElementSize(panel);
const [DefineStatus, RunStatus] = createReusableTemplate<{ row: Item }>();
const [DefineActions, RunActions] = createReusableTemplate<{ row: Item }>();
const { t } = useI18n();
const phases = [
  "paused",
  "running",
  "compensating",
  "failed",
  "completed",
  "compensated"
] as const;
const { busy, run, error } = useRequestScope();
const rows = ref<Item[]>([]),
  total = ref(0),
  page = ref(1),
  phase = ref<Phase>();
const operations = ref(false),
  alertsOnly = ref(false),
  alerts = ref(0);
useIntervalFn(() => {
  if (
    !document.hidden &&
    panel.value?.isConnected &&
    !selected.value &&
    !error.value
  )
    void load();
}, 30000);
function switchScope() {
  selected.value = undefined;
  rows.value = [];
  total.value = 0;
  alerts.value = 0;
  generation++;
  void load(1);
}
let generation = 0;
onBeforeUnmount(
  onSessionReset(() => {
    generation++;
    operations.value = false;
    alerts.value = 0;
    selected.value = undefined;
    rows.value = [];
    total.value = 0;
    page.value = 1;
  })
);
onBeforeUnmount(() => {
  generation++;
});
const label = (key: string) => t("composition." + key);
async function load(next = page.value) {
  if (busy.value) return;
  page.value = next;
  await run(async signal => {
    const { data } = await (
      operations.value ? api.taskCompositionOperations : api.taskCompositionPage
    )(
      {
        body: {
          alertsOnly: alertsOnly.value,
          page: next,
          phase: phase.value || undefined
        }
      },
      { signal }
    );
    if (!signal.aborted) {
      rows.value = data.list;
      alerts.value = data.alerts;
      total.value = data.total;
    }
  });
}
onMounted(() => load());
async function resume(row: Item, request = false) {
  const action = request ? "taskCompositionRequest" : "taskCompositionResume";
  const title = label(request ? "request" : "resume");
  const before = generation;
  if (
    !(await ElMessageBox.confirm(
      t(request ? "composition.ask" : "composition.confirm", {
        name: row.name
      }),
      title,
      { type: "warning", confirmButtonText: title }
    ).catch(() => false)) ||
    before !== generation
  )
    return;
  const result = await run(async (signal, key) => {
    const body = { id: row.id, version: row.version };
    const response = await api[action](
      { body },
      {
        signal,
        headers: {
          "Idempotency-Key": key({ action, body })
        }
      }
    );
    return signal.aborted ? undefined : response.data;
  });
  if (result) {
    ElMessage.info(
      request
        ? label("requested")
        : t("composition.result", { phase: label(result.phase) })
    );
    await load();
  }
}
</script>
<template>
  <section ref="panel" class="page-panel composition-monitor">
    <DefineStatus v-slot="{ row }"
      ><el-tag
        :type="
          row.phase === 'completed'
            ? 'success'
            : row.phase === 'failed'
              ? 'danger'
              : ['paused', 'compensating'].includes(row.phase)
                ? 'warning'
                : 'info'
        "
        >{{ label(row.phase) }}</el-tag
      ><small v-if="row.recoveryRequested">{{ label("requested") }}</small
      ><small v-else-if="row.alert">{{
        label("attention")
      }}</small></DefineStatus
    ><DefineActions v-slot="{ row }"
      ><el-button
        v-if="row.canResume"
        v-perm="permission('taskCompositionResume')"
        link
        type="primary"
        :disabled="busy"
        @click="resume(row)"
        >{{ label("resume") }}</el-button
      >
      <el-button
        v-else-if="row.canRequest"
        v-perm="permission('taskCompositionRequest')"
        link
        type="primary"
        :disabled="busy"
        @click="resume(row, true)"
        >{{ label("request") }}</el-button
      >
      <small v-else-if="!operations && row.phase === 'paused'">{{
        label("unavailable")
      }}</small>
      <el-button link type="primary" @click="selected = row">{{
        label("history")
      }}</el-button></DefineActions
    >
    <header>
      <div>
        <h2>{{ label("title") }}</h2>
        <small>{{ label(operations ? "team" : "scope") }}</small>
      </div>
      <el-radio-group
        v-if="hasPerms(permission('taskCompositionOperations'))"
        v-model="operations"
        :disabled="busy"
        @change="switchScope"
      >
        <el-radio-button :value="false">{{ label("mine") }}</el-radio-button
        ><el-radio-button :value="true">{{ label("monitor") }}</el-radio-button>
      </el-radio-group>
      <el-button
        :type="alertsOnly ? 'primary' : alerts ? 'warning' : 'default'"
        :aria-pressed="alertsOnly"
        :disabled="busy"
        @click="
          alertsOnly = !alertsOnly;
          load(1);
        "
        >{{ label("alerts") }} · {{ alerts }}</el-button
      >
      <el-select
        v-model="phase"
        :aria-label="label('status')"
        :placeholder="label('all')"
        clearable
        :disabled="busy"
        @change="load(1)"
      >
        <el-option
          v-for="key in phases"
          :key="key"
          :value="key"
          :label="label(key)"
        />
      </el-select>
      <el-button :icon="Refresh" :disabled="busy" @click="load()">{{
        label("refresh")
      }}</el-button>
    </header>
    <el-alert v-if="error" type="error" :title="error" :closable="false" />
    <div v-if="width < 720" v-loading="busy" class="run-cards">
      <el-empty
        v-if="!rows.length"
        :description="label('empty')"
        :image-size="64"
      />
      <article v-for="row in rows" :key="row.id">
        <header>
          <strong>{{ row.name }} #{{ row.id }}</strong
          ><RunStatus :row="row" />
        </header>
        <small>{{ new Date(row.updatedAt).toLocaleString() }}</small>
        <p v-if="row.completed.length">
          {{ label("progress") }} · {{ row.completed.join(" → ") }}
        </p>
        <p v-if="row.failedAction" class="failure">
          {{ row.failedAction }}
          {{ row.failureCode ? label(row.failureCode) : "" }}
        </p>
        <RunActions :row="row" />
      </article>
    </div>
    <el-table
      v-else
      v-loading="busy"
      :data="rows"
      row-key="id"
      :empty-text="label('empty')"
      height="100%"
    >
      <el-table-column :label="label('name')" min-width="160"
        ><template #default="{ row }"
          ><strong>{{ row.name }}</strong
          ><small>#{{ row.id }}</small></template
        ></el-table-column
      >
      <el-table-column :label="label('status')" min-width="140"
        ><template #default="{ row }">
          <RunStatus :row="row as Item" /></template
      ></el-table-column>
      <el-table-column :label="label('progress')" min-width="228"
        ><template #default="{ row }"
          ><div class="steps">
            <el-tag
              v-for="step in row.completed"
              :key="step"
              type="info"
              size="small"
              >{{ step }}</el-tag
            ><span v-if="!row.completed.length">—</span>
          </div></template
        ></el-table-column
      >
      <el-table-column :label="label('error')" min-width="180"
        ><template #default="{ row }"
          >{{ row.failedAction || "—"
          }}<small v-if="row.failureCode">{{
            label(row.failureCode)
          }}</small></template
        ></el-table-column
      >
      <el-table-column :label="label('updated')" min-width="170"
        ><template #default="{ row }">{{
          new Date(row.updatedAt).toLocaleString()
        }}</template></el-table-column
      >
      <el-table-column :label="label('actions')" fixed="right" width="182"
        ><template #default="{ row }">
          <RunActions :row="row as Item" /></template
      ></el-table-column>
    </el-table>
    <el-pagination
      v-if="total > 20"
      :current-page="page"
      :page-size="20"
      :total="total"
      :disabled="busy"
      :layout="width < 540 ? 'prev,pager,next' : 'total,prev,pager,next'"
      :pager-count="5"
      @current-change="load"
    />
    <CompositionHistory
      v-if="selected"
      :key="selected.id"
      :row="selected"
      :operations="operations"
      @close="selected = undefined"
    />
  </section>
</template>
<style scoped lang="scss">
.composition-monitor {
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: calc(100% - 48px);
  min-height: 360px;
  padding: 16px;

  @media (width <= 760px) {
    height: calc(100% - 24px);
  }

  @media (width <= 600px) {
    > header > div:first-child {
      width: 100%;
    }

    .el-select {
      flex: 1;
      min-width: 120px;
    }
  }

  header,
  .steps {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }

  .run-cards {
    flex: 1;
    overflow: auto;
    font-size: 14px;
    overflow-wrap: anywhere;

    article {
      padding-block: 14px;
      border-top: 1px solid var(--el-border-color-lighter);
    }

    strong {
      margin-inline-end: auto;
    }

    p {
      margin: 6px 0;
      color: var(--el-text-color-regular);
    }

    .failure {
      color: var(--el-color-danger);
    }
  }

  .steps {
    gap: 4px;
  }

  header > div:first-child {
    margin-inline-end: auto;
  }

  h2 {
    margin: 0;
    font-size: 16px;
  }

  small {
    display: block;
    line-height: 1.6;
    color: var(--el-text-color-secondary);
  }

  .el-select {
    width: 160px;
  }

  .el-table {
    flex: 1;
    min-height: 220px;
  }

  .el-pagination {
    align-self: flex-end;
  }
}
</style>
