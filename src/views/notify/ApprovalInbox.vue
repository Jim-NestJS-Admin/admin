<script setup lang="ts">
import TaskQueue from "../workflow/TaskQueue.vue";
import DeadlineTag from "../workflow/DeadlineTag.vue";
import {
  computed,
  ref,
  watch,
  onBeforeUnmount,
  nextTick,
  defineAsyncComponent
} from "vue";
import { useElementSize, refDebounced } from "@vueuse/core";
import InboxSplit from "./InboxSplit.vue";
import { useI18n } from "vue-i18n";
import Search from "~icons/ri/search-line";
import Refresh from "~icons/ri/refresh-line";
import FileList from "~icons/ri/file-list-3-line";
import { onSessionReset } from "@/platform/lifecycle";
import type { CrudPort } from "@/components/Crud/types";
import { date, useRequestScope } from "../workflow/model";
import { approvalItem, type ApprovalFolder } from "../workflow/approval-list";

const WorkflowDocument = defineAsyncComponent(
  () => import("../workflow/WorkflowDocument.vue")
);
const props = defineProps<{
  folder: ApprovalFolder;
  port: Pick<CrudPort, "list">;
  pending: number;
  canOpen: boolean;
}>();
const { t } = useI18n();
const root = ref<HTMLElement>();
const { width } = useElementSize(root);
const narrow = computed(() => width.value < 730);
const { busy, error, run, reset } = useRequestScope();
const query = ref("");
const keyword = refDebounced(
  computed(() => query.value.trim()),
  280
);
const page = ref(1);
const total = ref(0);
const size = 20;
const rows = ref<ReturnType<typeof approvalItem>[]>([]);
const selected = ref<ReturnType<typeof approvalItem>>();
const titles = ref<Record<string, string>>({});
function rememberTitle(title: string) {
  const id = selected.value?.id;
  if (id && title && selected.value?.target && props.folder !== "mine")
    titles.value[id] = title + " · #" + selected.value.target.instanceId;
}
function itemName(item: ReturnType<typeof approvalItem>) {
  if (item.id && titles.value[item.id]) return titles.value[item.id];
  if (props.folder === "mine" && item.name) return item.name;
  return item.target
    ? t("notifications.requestNumber", { id: item.target.instanceId })
    : t("workflow.applicationDetail");
}
const reader = ref<InstanceType<typeof WorkflowDocument>>();
const list = ref<HTMLElement>();
const canLeave = () => reader.value?.canLeave() ?? true;
defineExpose({ canLeave });

async function refresh() {
  reset();
  await run(async signal => {
    const result = await props.port.list(
      {
        pageNumber: page.value,
        pageSize: size,
        search: keyword.value,
        sorting: [],
        equality: {}
      },
      signal
    );
    if (signal.aborted) return;
    const last = Math.max(1, Math.ceil(result.totalRows / size));
    if (page.value > last) {
      page.value = last;
      return;
    }
    rows.value = result.rows.map(row => approvalItem(row, props.folder));
    total.value = result.totalRows;
  });
}
function reload() {
  titles.value = {};
  rows.value = [];
  if (list.value) list.value.scrollTop = 0;
  void refresh();
}
watch(keyword, () => {
  if (page.value !== 1) page.value = 1;
  else reload();
});
watch(page, reload, { immediate: true });
watch(
  () => props.pending,
  () => {
    if (props.folder === "pending") void refresh();
  }
);
watch(
  () => props.canOpen,
  () => {
    selected.value = undefined;
    titles.value = {};
  }
);
async function open(item: ReturnType<typeof approvalItem>) {
  if (!props.canOpen || !item.target || item.id === selected.value?.id) return;
  if (await canLeave()) selected.value = item;
}
function close() {
  const id = selected.value?.id;
  selected.value = undefined;
  void nextTick(() =>
    list.value?.querySelector<HTMLButtonElement>(`[data-id="${id}"]`)?.focus()
  );
}
function status(value?: string) {
  if (!value) return "";
  if (props.folder === "mine") return t("workflow.instanceStatus." + value);
  if (value === "rejected" || value === "transferred")
    return t("notifications." + value);
  return t("workflow.progress." + value);
}
const stop = onSessionReset(() => {
  reset();
  selected.value = undefined;
  titles.value = {};
  rows.value = [];
  total.value = 0;
});
onBeforeUnmount(stop);
</script>
<template>
  <section
    ref="root"
    class="approvals"
    :aria-label="t('workflow.tabs.' + folder)"
  >
    <InboxSplit :narrow="narrow" :reading="!!selected" :minimum="294">
      <template #list>
        <div class="queue">
          <header>
            <h2>{{ t("workflow.tabs." + folder) }}</h2>
            <span v-if="!error && total">{{ total }}</span>
            <TaskQueue v-if="folder === 'pending'" compact @changed="refresh" />
            <el-button
              text
              circle
              :icon="Refresh"
              :aria-label="t('crud.refresh')"
              :loading="busy"
              @click="refresh"
            />
          </header>
          <div class="search">
            <el-input
              v-model="query"
              clearable
              maxlength="100"
              :prefix-icon="Search"
              :aria-label="
                t(
                  folder === 'mine'
                    ? 'notifications.findMine'
                    : 'notifications.findApproval'
                )
              "
              :placeholder="
                t(
                  folder === 'mine'
                    ? 'notifications.findMine'
                    : 'notifications.findApproval'
                )
              "
            />
          </div>
          <div ref="list" class="items" :aria-busy="busy">
            <div v-if="error" class="placeholder" role="alert">
              {{ t("notifications.approvalFailed") }}
              <el-button text type="primary" @click="refresh">{{
                t("admin.retry")
              }}</el-button>
            </div>
            <el-skeleton v-else-if="busy && !rows.length" :rows="5" animated />
            <div v-else-if="!rows.length" class="placeholder" role="status">
              <FileList />
              {{
                keyword
                  ? t("notifications.noApprovalResults")
                  : t("notifications.emptyApproval", {
                      folder: t("workflow.tabs." + folder)
                    })
              }}
              <el-button
                v-if="keyword"
                link
                type="primary"
                @click="query = ''"
                >{{ t("notifications.clear") }}</el-button
              >
            </div>
            <button
              v-for="(item, index) in error ? [] : rows"
              :key="item.id ?? index"
              type="button"
              class="item"
              :data-id="item.id"
              :disabled="!canOpen || !item.target"
              :aria-current="!!selected && selected.id === item.id"
              @click="open(item)"
            >
              <strong>{{ itemName(item) }}</strong>
              <DeadlineTag v-if="item.deadline" :value="item.deadline" />
              <span class="meta">
                <span v-if="folder !== 'mine' && item.name">{{
                  t("notifications.node", { name: item.name })
                }}</span>
                <span v-else-if="item.target"
                  >#{{ item.target.instanceId }}</span
                >
                <time>{{ date(item.time) }}</time>
              </span>
              <el-tag
                v-if="item.status"
                :type="
                  item.status === 'approved'
                    ? 'success'
                    : ['returned', 'rejected'].includes(item.status)
                      ? 'danger'
                      : item.status === 'pending'
                        ? 'warning'
                        : 'info'
                "
                size="small"
                effect="light"
                >{{ status(item.status) }}</el-tag
              >
            </button>
          </div>
          <el-pagination
            v-if="total > size && !error"
            v-model:current-page="page"
            size="small"
            layout="prev,pager,next"
            :pager-count="5"
            :page-size="size"
            :total="total"
          />
        </div> </template
      ><template #reader>
        <WorkflowDocument
          v-if="selected?.target && canOpen"
          :key="selected.id"
          ref="reader"
          inline
          :instance-id="selected.target.instanceId"
          :task-id="selected.target.taskId"
          @close="close"
          @changed="refresh"
          @loaded="rememberTitle"
        />
        <div v-else class="placeholder preview">
          <FileList /><span v-if="rows.length && !error">{{
            t(
              canOpen
                ? "notifications.chooseApproval"
                : "notifications.noDetail"
            )
          }}</span>
        </div>
      </template></InboxSplit
    >
  </section>
</template>
<style scoped lang="scss">
.approvals,
.queue {
  min-width: 0;
  height: 100%;
  overflow: hidden;
}

.queue {
  display: flex;
  flex-direction: column;
}

header,
.meta {
  display: flex;
  gap: 10px;
  align-items: center;
}

header {
  flex: none;
  height: 58px;
  padding: 0 18px;

  h2 {
    font-size: 17px;
    font-weight: 600;
  }

  span {
    font-size: 13px;
    color: var(--el-text-color-secondary);
  }

  .el-button {
    margin-inline-start: auto;
  }
}

.search {
  padding: 0 18px 16px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.items {
  flex: 1;
  min-height: 0;
  overflow: auto;
}

.item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
  width: 100%;
  padding: 16px 18px;
  font: inherit;
  color: inherit;
  text-align: start;
  cursor: pointer;
  background: none;
  border: none;
  border-bottom: 1px solid var(--el-border-color-lighter);

  strong {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 14px;
    white-space: nowrap;
  }

  &:disabled {
    cursor: default;
  }

  &:hover:not(:disabled) {
    background: var(--el-fill-color-lighter);
  }

  &[aria-current="true"] {
    background: var(--nav-tab-bg);
    box-shadow: inset 3px 0 var(--nav-tab-text);
  }

  &:focus-visible {
    outline: 2px solid var(--el-color-primary);
    outline-offset: -2px;
  }
}

.meta {
  flex-wrap: wrap;
  width: 100%;
  font-size: 12px;
  color: var(--el-text-color-regular);
  overflow-wrap: anywhere;
}

.meta time {
  margin-inline-start: auto;
}

.el-pagination {
  justify-content: center;
  padding: 10px;
}

.placeholder {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 20px;
  font-size: 14px;
  color: var(--el-text-color-regular);
  text-align: center;
}

.placeholder svg {
  font-size: 40px;
  color: var(--el-text-color-placeholder);
}

.preview svg {
  font-size: 72px;
  color: var(--el-border-color);
}

.el-skeleton {
  padding: 24px;
}
</style>
