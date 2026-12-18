<script setup lang="ts">
import { computed, ref, onDeactivated, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import Inbox from "~icons/ri/inbox-archive-line";
import { api, type OperationResponse } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { useUserStoreHook } from "@/store/modules/user";
import { onSessionReset } from "@/platform/lifecycle";
import ResourceSelect from "./ResourceSelect.vue";
import { useRequestScope } from "./model";

type Page = OperationResponse<"workflowTaskQueue">["data"];
type Row = Page["rows"][number];
type Kind = "claim" | "exceptions" | "handover";
defineProps<{ compact?: boolean }>();
const emit = defineEmits<{ changed: [] }>();
const { t, locale } = useI18n(),
  user = useUserStoreHook();
const { run, busy, error, reset } = useRequestScope();
const visible = ref(false),
  kind = ref<Kind>("claim"),
  page = ref<Page>(),
  selected = ref<Row>(),
  target = ref(""),
  comment = ref("");
const canManage = computed(
  () =>
    page.value?.administrator &&
    user.permissions.includes(permission("workflowTaskHandover"))
);
const canClaim = computed(() =>
  user.permissions.includes(permission("workflowTaskClaim"))
);
function cancel() {
  selected.value = undefined;
  target.value = "";
  comment.value = "";
}
function close() {
  reset();
  cancel();
  visible.value = false;
  page.value = undefined;
  kind.value = "claim";
}
onBeforeUnmount(onSessionReset(close));
onDeactivated(close);
async function load(after?: string) {
  const result = await run(
    async signal =>
      (
        await api.workflowTaskQueue(
          { body: { kind: kind.value, after } },
          { signal }
        )
      ).data
  );
  if (result)
    page.value = after
      ? { ...result, rows: [...page.value!.rows, ...result.rows] }
      : result;
}
function change(value: Kind) {
  if (busy.value) return;
  kind.value = value;
  cancel();
  if (page.value) page.value = { ...page.value, rows: [], after: undefined };
  void load();
}
async function submit() {
  const row = selected.value;
  if (!row) return;
  const ok = await run(async (signal, key) => {
    const base = { id: row.id, version: row.version };
    if (kind.value === "claim")
      await api.workflowTaskClaim(
        { body: base },
        { signal, headers: { "Idempotency-Key": key(base) } }
      );
    else {
      const body = {
        ...base,
        targetId: target.value,
        comment: comment.value.trim()
      };
      await api.workflowTaskHandover(
        { body },
        { signal, headers: { "Idempotency-Key": key(body) } }
      );
    }
    return true;
  });
  if (ok) {
    ElMessage.success(
      t(kind.value === "claim" ? "workflow.claimed" : "workflow.actionDone")
    );
    cancel();
    emit("changed");
    await load();
  }
}
</script>
<template>
  <el-button
    :icon="Inbox"
    :text="compact"
    :circle="compact"
    :title="t('workflow.queue')"
    :aria-label="t('workflow.queue')"
    @click="
      visible = true;
      load();
    "
    ><template v-if="!compact">{{ t("workflow.queue") }}</template></el-button
  >
  <el-drawer
    v-model="visible"
    append-to-body
    size="min(540px, 100vw)"
    :title="t('workflow.queue')"
    @close="close"
  >
    <el-radio-group
      v-if="canManage"
      :disabled="busy"
      :model-value="kind"
      @change="change($event as Kind)"
    >
      <el-radio-button
        v-for="k in ['claim', 'exceptions', 'handover']"
        :key="k"
        :value="k"
        >{{ t("workflow.queues." + k) }}</el-radio-button
      >
    </el-radio-group>
    <p class="hint">{{ t("workflow.tips." + kind) }}</p>
    <el-alert v-if="error" :title="error" type="error" :closable="false" />
    <el-form
      v-if="selected"
      label-position="top"
      :disabled="busy"
      @submit.prevent="submit"
    >
      <h3>{{ selected.name }} · #{{ selected.id }}</h3>
      <template v-if="kind !== 'claim'">
        <el-form-item required :label="t('workflow.recipient')"
          ><ResourceSelect
            kind="users"
            :model-value="target"
            show-avatars
            @update:model-value="target = String($event)"
        /></el-form-item>
        <el-form-item required :label="t('workflow.reason')"
          ><el-input
            v-model="comment"
            type="textarea"
            maxlength="400"
            show-word-limit
        /></el-form-item>
      </template>
      <el-button @click="cancel">{{ t("workflow.backList") }}</el-button>
      <el-button
        native-type="submit"
        type="primary"
        :loading="busy"
        :disabled="kind !== 'claim' && (!target || !comment.trim())"
        >{{
          t(kind === "claim" ? "workflow.take" : "workflow.assign")
        }}</el-button
      >
    </el-form>
    <div v-else v-loading="busy">
      <section v-for="row in page?.rows" :key="row.id">
        <div>
          <strong>{{ row.name }}</strong
          ><small
            >#{{ row.id }} ·
            {{ new Date(row.createdAt).toLocaleString(locale) }}
            {{ row.assignee }}</small
          >
          <el-tag
            v-if="row.state !== 'open'"
            :type="row.state === 'assigned' ? 'info' : 'warning'"
            size="small"
            >{{ t("workflow.queueState." + row.state) }}</el-tag
          >
        </div>
        <el-button
          v-if="kind !== 'claim' || canClaim"
          plain
          type="primary"
          @click="selected = row"
          >{{
            t(kind === "claim" ? "workflow.take" : "workflow.assign")
          }}</el-button
        >
      </section>
      <el-empty
        v-if="!busy && !error && !page?.rows.length"
        :image-size="66"
        :description="
          t(page?.after ? 'workflow.emptyBatch' : 'workflow.emptyQueue')
        "
      />
      <el-button
        v-if="page?.after"
        :disabled="busy"
        @click="load(page.after)"
        >{{ t("workflow.loadNext") }}</el-button
      >
      <el-button text :disabled="busy" @click="load()">{{
        t("workflow.reloadQueue")
      }}</el-button>
    </div>
  </el-drawer>
</template>
<style scoped>
section {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

strong,
h3 {
  overflow-wrap: anywhere;
}

small,
.hint {
  display: block;
  margin: 8px 0;
  line-height: 1.6;
  color: var(--el-text-color-secondary);
}

h3,
.hint {
  margin-bottom: 20px;
}
</style>
