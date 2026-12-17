<script setup lang="ts">
import { ref, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { useUserStoreHook } from "@/store/modules/user";
import type { Document } from "./model";
import type { CrudRecord } from "@/components/Crud/types";
import { defaultCell } from "@/components/Crud/model.mjs";
import { onSessionReset } from "@/platform/lifecycle";
const props = defineProps<{ doc: Document }>();
defineEmits<{ records: []; progress: [] }>();
const { t, te, locale } = useI18n();
const rows = ref<CrudRecord[]>([]);
const request = new AbortController();
function clear() {
  request.abort();
  rows.value = [];
}
const stop = onSessionReset(clear);
onBeforeUnmount(() => {
  stop();
  clear();
});
if (useUserStoreHook().permissions.includes(permission("workflowRecordPage"))) {
  void api
    .workflowRecordPage(
      {
        body: {
          page: 1,
          size: 4,
          eq: { instanceId: props.doc.instance.id },
          sort: [{ field: "id", order: "desc" }]
        }
      },
      { signal: request.signal }
    )
    .then(r => {
      if (!request.signal.aborted) rows.value = r.data.list;
    })
    .catch(() => {
      rows.value = [];
    });
}
function value(row: CrudRecord, field: string) {
  const c = defaultCell(row, field);
  if (!["visible", "readonly"].includes(c.state) || c.display == null)
    return "";
  return String(c.display);
}
function action(row: CrudRecord) {
  const key = value(row, "action");
  if (key === "start") return t("businessDoc.start");
  if (te("workflow.actions." + key)) return t("workflow.actions." + key);
  return key;
}
function time(row: CrudRecord) {
  const date = new Date(value(row, "createdAt"));
  return isNaN(date.getTime())
    ? ""
    : date.toLocaleString(locale.value, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
}
</script>
<template>
  <section class="trail">
    <header>
      <h4>{{ t("workflow.progressTitle") }}</h4>
      <el-button link type="primary" @click="$emit('progress')"
        >{{ t("businessDoc.progress") }} →</el-button
      >
    </header>
    <ol>
      <li v-for="n in doc.progress" :key="n.id" :class="n.status">
        <i aria-hidden="true" /><span>{{ n.name }}</span
        ><small>{{ t("workflow.progress." + n.status) }}</small>
      </li>
    </ol>
    <template v-if="rows.length">
      <header>
        <h4>{{ t("businessDoc.records") }}</h4>
        <el-button link type="primary" @click="$emit('records')"
          >{{ t("businessDoc.view") }} →</el-button
        >
      </header>
      <el-timeline>
        <el-timeline-item
          v-for="(row, i) in rows"
          :key="i"
          :type="
            value(row, 'action') === 'approve'
              ? 'success'
              : value(row, 'action') === 'reject'
                ? 'warning'
                : 'primary'
          "
          hollow
          hide-timestamp
        >
          <div class="event">
            <b>{{ value(row, "actorId") || t("workflow.systemActor") }}</b
            ><span>{{ action(row) }}</span
            ><time>{{ time(row) }}</time>
          </div>
          <p v-if="value(row, 'comment')">{{ value(row, "comment") }}</p>
        </el-timeline-item>
      </el-timeline>
    </template>
  </section>
</template>
<style scoped lang="scss">
.trail {
  margin: 20px 0 0;
  overflow-wrap: anywhere;
}

header,
.event {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

header {
  justify-content: space-between;
  margin-bottom: 14px;
}

h4 {
  margin: 0;
  font-size: 15px;
}

ol {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 20px;
  padding: 16px;
  margin: 0 0 20px;
  background: var(--el-fill-color-lighter);
  border-radius: 8px;
}

ol > li {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  font-size: 14px;
  font-weight: 500;
}

ol > li:not(:last-child)::after {
  margin-left: 8px;
  color: var(--el-text-color-placeholder);
  content: "→";
}

i {
  width: 9px;
  height: 9px;
  background: currentcolor;
  border-radius: 50%;
}

.approved i,
.approved small {
  color: var(--el-color-success);
}

.returned i,
.returned small {
  color: var(--el-color-warning);
}

.pending i,
.pending small {
  color: var(--el-color-primary);
}

time,
small {
  font-size: 12px;
  font-weight: 400;
  color: var(--el-text-color-regular);
}

time {
  margin-inline-start: auto;
}

p {
  margin: 4px 0 0;
  color: var(--el-text-color-regular);
  white-space: pre-line;
}

:deep(.el-timeline) {
  padding-left: 3px;
}

:deep(.el-timeline-item) {
  padding-bottom: 15px;
}
</style>
