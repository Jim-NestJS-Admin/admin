<script setup lang="ts">
import DeliveryLog from "@/components/DeliveryLog.vue";
import {
  defineAsyncComponent,
  computed,
  ref,
  watch,
  onBeforeUnmount,
  nextTick
} from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import InboxSplit from "./InboxSplit.vue";
import { useElementSize, watchDebounced } from "@vueuse/core";
import Inbox from "~icons/ri/inbox-2-line";
import Search from "~icons/ri/search-line";
import Refresh from "~icons/ri/refresh-line";
import CheckAll from "~icons/ri/check-double-line";
import ArrowRight from "~icons/ri/arrow-right-line";
import Back from "~icons/ri/arrow-left-line";
import Mail from "~icons/ri/mail-open-line";
import Close from "~icons/ri/close-line";
import { useFillHeight } from "@/components/Crud/useFillHeight";
import { onSessionReset } from "@/platform/lifecycle";
import { useRequestScope } from "@/platform/useRequestScope";
import {
  approvalTarget,
  inboxTabs,
  inboxFilter,
  messageView,
  type InboxItem,
  type InboxSource,
  type MailFolder
} from "./inbox";

const WorkflowDocument = defineAsyncComponent(
  () => import("../workflow/WorkflowDocument.vue")
);
const props = defineProps<{
  source: InboxSource;
  tab: MailFolder;
  folderLabel?: string;
  unreadFilter?: boolean;
  canOpenApproval?: boolean;
  canTaskInfo?: boolean;
  canRead: boolean;
  canRunInfo: boolean;
  unread: number;
}>();
const emit = defineEmits<{
  tab: [key: MailFolder];
  unreadFilter: [value: boolean];
  follow: [item: InboxItem];
}>();
const { t, locale } = useI18n();
const root = ref<HTMLElement>();
const list = ref<HTMLElement>();
let scrollPosition = 0;
const height = useFillHeight(root);
const { width } = useElementSize(root);
const narrow = computed(() => width.value < 760);
const query = ref("");
const keyword = ref("");
watchDebounced(
  query,
  () => {
    keyword.value = query.value.trim();
  },
  { debounce: 280 }
);
const localUnread = ref(false);
const unreadOnly = computed({
  get: () => (props.folderLabel ? !!props.unreadFilter : localUnread.value),
  set: (value: boolean) => {
    if (props.folderLabel) emit("unreadFilter", value);
    else localUnread.value = value;
  }
});
const page = ref(1);
const size = 20;
const total = ref(0);
const rows = ref<InboxItem[]>([]);
const selected = ref<InboxItem>();
const reader = ref<InstanceType<typeof WorkflowDocument>>();
const approval = computed(() =>
  approvalTarget(selected.value, !!props.canOpenApproval, !!props.canTaskInfo)
);
const canLeave = () => reader.value?.canLeave() ?? true;
const confirming = ref(false);
const loading = useRequestScope();
const reading = useRequestScope();
const marking = useRequestScope();
const { busy, error } = loading;
const showDetail = computed(() =>
  Boolean(selected.value || reading.busy.value || reading.error.value)
);
const categories = [
  { key: "all", label: "notifications.all" },
  ...inboxTabs
] as const;
const action = computed(() => {
  const item = selected.value;
  if (item?.destination?.kind === "mcp") return "notifications.operation";
  if (item?.event === "task.failed" && props.canRunInfo)
    return "notifications.runs";
  return "";
});
const emptyLabel = computed(() =>
  keyword.value
    ? "notifications.noResults"
    : unreadOnly.value
      ? "notifications.nothingUnread"
      : (inboxTabs.find(i => i.key === props.tab)?.empty ??
        "notifications.empty")
);
const formatter = computed(() => {
  const lang = locale.value === "zh" ? "zh-CN" : "en";
  return {
    day: new Intl.DateTimeFormat(lang, { day: "numeric", month: "short" }),
    time: new Intl.DateTimeFormat(lang, {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }),
    full: new Intl.DateTimeFormat(lang, {
      dateStyle: "medium",
      timeStyle: "short"
    })
  };
});
function when(input: unknown, full = false) {
  if (typeof input !== "string") return "";
  const date = new Date(input);
  if (!Number.isFinite(date.getTime())) return "";
  const format = full
    ? "full"
    : date.toDateString() === new Date().toDateString()
      ? "time"
      : "day";
  return formatter.value[format].format(date);
}
function close() {
  reading.reset();
  selected.value = undefined;
}
function refresh() {
  loading.reset();
  return loading.run(async signal => {
    const result = await props.source.page(
      {
        page: page.value,
        size,
        keyword: keyword.value || undefined,
        where: inboxFilter(props.tab, unreadOnly.value, !!props.folderLabel)
      },
      signal
    );
    if (signal.aborted) return;
    const last = Math.max(1, Math.ceil(result.total / size));
    if (page.value > last) {
      page.value = last;
      return;
    }
    total.value = result.total;
    rows.value = result.list.map(messageView);
  });
}
defineExpose({ canLeave, openPreview: (id: string) => select(id, true) });
function changePage() {
  // 搜索、翻页或未读数量变化只刷新列表，保留正在填写的审批意见。
  if (!approval.value) close();
  rows.value = [];
  if (list.value) list.value.scrollTop = 0;
  void refresh();
}
watch([() => props.tab, unreadOnly], close);
watch([() => props.tab, unreadOnly, keyword], () => {
  if (page.value !== 1) page.value = 1;
  else changePage();
});
watch(page, changePage, { immediate: true });
// WebSocket 和轮询共用未读计数。仅在数量变化时刷新，不增加独立轮询。
watch(
  () => props.unread,
  () => {
    if (!marking.busy.value) void refresh();
  }
);
watch(
  () => props.canRead,
  () => {
    close();
    confirming.value = false;
    marking.reset();
    void refresh();
  }
);
async function mark(id: string | null) {
  if (!props.canRead || marking.busy.value) return;
  confirming.value = false;
  const updated = await marking.run(async (signal, key) => {
    await props.source.read(id, signal, key(id));
    if (signal.aborted) return;
    if (selected.value && (id === null || selected.value.id === id))
      selected.value.unread = false;
    return true;
  });
  if (updated) {
    // 同一次失败重试沿用幂等键，成功后下一批未读使用新键。
    marking.reset();
    await refresh();
  }
}
async function select(id: string, fromPreview = false) {
  if (!props.canRead || marking.busy.value) return;
  if (approval.value && selected.value?.id === id) {
    if (selected.value.unread) await mark(id);
    return;
  }
  if (!(await canLeave())) return;
  if (fromPreview) {
    query.value = keyword.value = "";
    page.value = 1;
    await nextTick();
  }
  scrollPosition = list.value?.scrollTop ?? 0;
  close();
  await reading.run(async signal => {
    const detail = await props.source.info(id, signal);
    if (signal.aborted) return;
    selected.value = messageView(detail);
    if (selected.value.unread) void mark(id);
  });
}
watch(marking.error, reason => {
  if (reason) ElMessage.error(t("notifications.readFailed"));
});
function move(event: KeyboardEvent) {
  const buttons = list.value?.querySelectorAll<HTMLButtonElement>("button");
  if (!buttons?.length) return;
  const from = Array.from(buttons).indexOf(event.target as HTMLButtonElement);
  const index = from + (event.key === "ArrowDown" ? 1 : -1);
  buttons[index]?.focus();
}
function clear() {
  query.value = keyword.value = "";
  if (unreadOnly.value) unreadOnly.value = false;
  if (!props.folderLabel) emit("tab", "all");
}
function back() {
  const id = selected.value?.id;
  close();
  void nextTick(() => {
    if (list.value && narrow.value) list.value.scrollTop = scrollPosition;
    Array.from(list.value?.querySelectorAll("button") ?? [])
      .find(button => button.dataset.id === id)
      ?.focus();
  });
}
const stop = onSessionReset(() => {
  loading.reset();
  marking.reset();
  close();
  confirming.value = false;
  rows.value = [];
  total.value = 0;
});
onBeforeUnmount(stop);
</script>
<template>
  <section
    ref="root"
    class="inbox"
    :style="{ height: folderLabel ? '100%' : height + 'px' }"
    :aria-label="t('notifications.mailbox')"
    @keydown.esc="!approval && back()"
  >
    <InboxSplit :narrow="narrow" :reading="showDetail" :minimum="326">
      <template #list>
        <div class="mail-list">
          <header class="mail-toolbar">
            <Inbox class="heading-icon" />
            <h2>{{ folderLabel || t("notifications.mailbox") }}</h2>
            <span
              v-if="unread && !folderLabel"
              class="unread-count"
              :aria-label="t('notifications.unread', { count: unread })"
              >{{ unread > 99 ? "99+" : unread }}</span
            >
            <div class="tools">
              <el-tooltip
                v-if="canRead"
                :content="t('notifications.readAll')"
                placement="bottom"
              >
                <button
                  type="button"
                  :aria-label="t('notifications.readAll')"
                  :disabled="!unread || marking.busy.value"
                  @click="confirming = true"
                >
                  <CheckAll />
                </button>
              </el-tooltip>
              <el-tooltip :content="t('crud.refresh')" placement="bottom">
                <button
                  type="button"
                  :aria-label="t('crud.refresh')"
                  :disabled="busy"
                  @click="refresh"
                >
                  <Refresh />
                </button>
              </el-tooltip>
            </div>
          </header>
          <div :class="{ separated: folderLabel }" class="filters">
            <el-input
              v-model="query"
              clearable
              maxlength="100"
              :prefix-icon="Search"
              :aria-label="t('notifications.find')"
              :placeholder="t('notifications.find')"
            />
            <button
              type="button"
              class="only"
              :aria-pressed="unreadOnly"
              :title="t('notifications.onlyUnread')"
              @click="unreadOnly = !unreadOnly"
            >
              <span class="dot" />{{ t("notifications.unreadStatus") }}
            </button>
          </div>
          <div
            v-if="!folderLabel"
            class="categories"
            role="group"
            :aria-label="t('notifications.category')"
          >
            <button
              v-for="category in categories"
              :key="category.key"
              type="button"
              :aria-pressed="category.key === tab"
              @click="emit('tab', category.key)"
            >
              {{ t(category.label) }}
            </button>
          </div>
          <div
            ref="list"
            class="messages"
            :aria-busy="busy"
            @keydown.down.prevent="move"
            @keydown.up.prevent="move"
          >
            <div v-if="error" class="placeholder" role="alert">
              <span>{{ t("notifications.loadFailed") }}</span
              ><el-button text type="primary" @click="refresh">{{
                t("admin.retry")
              }}</el-button>
            </div>
            <el-skeleton v-else-if="busy && !rows.length" animated :rows="4" />
            <div v-else-if="!rows.length" class="placeholder" role="status">
              <Inbox /><strong>{{ t(emptyLabel) }}</strong>
              <el-button
                v-if="keyword || unreadOnly || (!folderLabel && tab !== 'all')"
                text
                type="primary"
                @click="clear"
                >{{ t("notifications.clear") }}</el-button
              >
              <span v-else-if="tab === 'all'">{{
                t("notifications.emptyNote")
              }}</span>
            </div>
            <button
              v-for="item in error ? [] : rows"
              :key="item.id"
              type="button"
              class="message"
              :data-id="item.id"
              :disabled="!canRead || marking.busy.value"
              :class="{ unread: item.unread }"
              :aria-current="selected?.id === item.id"
              @click="select(item.id)"
            >
              <span class="message-meta">
                <span
                  v-if="item.unread"
                  class="dot"
                  role="img"
                  :aria-label="t('notifications.unreadStatus')"
                />
                <span>{{ t(item.eventLabel) }}</span>
                <time :title="when(item.createdAt, true)">{{
                  when(item.createdAt)
                }}</time>
              </span>
              <span
                v-if="item.title && item.title !== t(item.eventLabel)"
                class="subject"
                >{{ item.title }}</span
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
          v-if="approval"
          :key="selected?.id"
          ref="reader"
          inline
          :instance-id="approval.instanceId"
          :task-id="approval.taskId"
          @close="back"
          @changed="refresh"
          ><template #header-action
            ><DeliveryLog
              v-if="canRead && selected"
              :id="selected.id"
              compact /></template
        ></WorkflowDocument>
        <div v-else class="reader">
          <header v-if="showDetail" class="mail-toolbar">
            <button type="button" :aria-label="t('crud.close')" @click="back">
              <component :is="narrow ? Back : Close" />
            </button>
            <time v-if="selected">{{ when(selected.createdAt, true) }}</time>
          </header>
          <el-skeleton v-if="reading.busy.value" animated :rows="4" />
          <div v-else-if="reading.error.value" class="placeholder" role="alert">
            {{ t("notifications.loadFailed") }}
          </div>
          <article v-else-if="selected">
            <h2>{{ t(selected.eventLabel) }}</h2>
            <small v-if="selected.instanceId"
              >{{ t("notifications.reference") }} ·
              {{ selected.instanceId }}</small
            >
            <p
              v-if="selected.title && selected.title !== t(selected.eventLabel)"
            >
              {{ selected.title }}
            </p>
            <el-button
              v-if="action"
              type="primary"
              @click="emit('follow', selected)"
              >{{ t(action) }}<ArrowRight
            /></el-button>
            <el-button
              v-if="selected.unread && marking.error.value"
              @click="mark(selected.id)"
              >{{ t("notifications.markRead") }}</el-button
            >
            <DeliveryLog v-if="canRead" :id="selected.id" :key="selected.id" />
          </article>
          <div v-else class="placeholder">
            <Mail aria-hidden="true" /><span v-if="rows.length && !error">{{
              t(canRead ? "notifications.choose" : "notifications.noDetail")
            }}</span>
          </div>
        </div>
      </template></InboxSplit
    >
    <el-dialog
      v-model="confirming"
      append-to-body
      width="min(420px,92vw)"
      :title="t('notifications.readAll')"
    >
      {{ t("notifications.readAllConfirm") }}
      <template #footer
        ><el-button @click="confirming = false">{{
          t("crud.cancel")
        }}</el-button
        ><el-button type="primary" @click="mark(null)">{{
          t("crud.confirm")
        }}</el-button></template
      >
    </el-dialog>
  </section>
</template>
<style scoped lang="scss">
.inbox {
  --rule: 1px solid var(--el-border-color-lighter);
  --secondary: var(--el-text-color-regular);
  --accent: var(--nav-tab-text);
  --soft: var(--nav-tab-bg);

  overflow: hidden;
  font-size: 14px;
  color: var(--el-text-color-primary);
  background: var(--el-bg-color);
  border: var(--rule);
  border-radius: 10px;

  :deep(.el-skeleton) {
    padding: 24px;
  }

  button:not(.el-button) {
    font: inherit;
    color: inherit;
    cursor: pointer;
    background: none;
    border: 0;

    &:disabled {
      cursor: default;
    }

    &:focus-visible {
      outline: 2px solid var(--el-color-primary);
      outline-offset: -3px;
    }
  }
}

.mail-list,
.reader {
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100%;
}

.mail-toolbar,
.tools,
.filters,
.categories,
.message-meta {
  display: flex;
  gap: 10px;
  align-items: center;
}

.mail-toolbar {
  flex: none;
  height: 58px;
  padding: 0 18px;

  h2 {
    font-size: 17px;
    font-weight: 600;
    letter-spacing: 0.01em;
  }

  .heading-icon {
    font-size: 20px;
    color: var(--accent);
  }

  .unread-count {
    padding: 1px 7px;
    font-size: 12px;
    font-weight: 600;
    line-height: 19px;
    color: var(--accent);
    background: var(--soft);
    border-radius: 10px;
  }

  button:not(.el-button) {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    color: var(--secondary);
    border-radius: 6px;

    svg {
      font-size: 17px;
    }

    &:hover:not(:disabled) {
      color: var(--accent);
      background: var(--el-fill-color-light);
    }

    &:disabled {
      opacity: 0.42;
    }
  }

  .tools {
    gap: 3px;
    margin-inline-start: auto;
  }
}

.filters.separated {
  padding-bottom: 16px;
  border-bottom: var(--rule);
}

.filters {
  padding: 0 18px 6px;

  :deep(.el-input__wrapper) {
    border-radius: 6px;
  }

  .only:not(.el-button) {
    display: flex;
    flex: none;
    gap: 6px;
    align-items: center;
    min-height: 32px;
    padding: 0 10px;
    font-size: 13px;
    color: var(--secondary);
    border: 1px solid var(--el-border-color);
    border-radius: 6px;

    &:hover {
      border-color: var(--el-color-primary);
    }

    &[aria-pressed="true"] {
      color: var(--accent);
      background: var(--soft);
      border-color: var(--accent);
    }
  }
}

.dot {
  flex: none;
  width: 7px;
  height: 7px;
  background: var(--accent);
  border-radius: 50%;
}

.categories {
  gap: clamp(6px, 1.2vw, 20px);
  padding: 0 16px;
  overflow: auto;
  border-bottom: var(--rule);

  button:not(.el-button) {
    height: 40px;
    padding: 0 3px;
    font-size: 13px;
    color: var(--secondary);
    white-space: nowrap;

    &:hover {
      color: var(--accent);
    }

    &[aria-pressed="true"] {
      font-weight: 600;
      color: var(--accent);
      box-shadow: inset 0 -2px var(--accent);
    }
  }
}

.messages {
  flex: 1;
  min-height: 0;
  overflow: auto;
  scrollbar-width: thin;

  .message:not(.el-button) {
    display: flex;
    flex-direction: column;
    gap: 5px;
    width: 100%;
    padding: 16px 20px;
    line-height: 1.55;
    text-align: start;
    border-bottom: var(--rule);

    &:hover:not(:disabled, [aria-current="true"]) {
      background: var(--el-fill-color-lighter);
    }

    &[aria-current="true"] {
      background: var(--soft);
      box-shadow: inset 3px 0 var(--accent);
    }
  }

  .subject,
  .message-meta > span:not(.dot) {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .subject {
    color: var(--secondary);
  }

  .unread .subject {
    font-weight: 600;
    color: var(--el-text-color-primary);
  }

  .message-meta {
    gap: 7px;
    width: 100%;
    font-size: 13px;
    color: var(--secondary);
  }

  time {
    margin-inline-start: auto;
    font-size: 12px;
    white-space: nowrap;
  }
}

.el-pagination {
  justify-content: center;
  padding: 10px;
  border-top: var(--rule);
}

.placeholder {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 22px;
  font-size: 13px;
  color: var(--secondary);
  text-align: center;

  svg {
    font-size: 40px;
    color: var(--el-text-color-placeholder);
  }

  strong {
    font-size: 15px;
    font-weight: 500;
    color: var(--el-text-color-primary);
  }
}

.reader {
  .mail-toolbar {
    justify-content: space-between;
    border-bottom: var(--rule);
  }

  time,
  small {
    font-size: 13px;
    color: var(--secondary);
  }

  article {
    padding: clamp(22px, 3vw, 48px);
    overflow: auto;
    overflow-wrap: anywhere;
  }

  h2 {
    margin-bottom: 8px;
    font-size: 21px;
    font-weight: 600;
  }

  p {
    margin: 26px 0;
    font-size: 15px;
    line-height: 1.8;
  }

  button svg {
    margin-inline-start: 6px;
  }

  .placeholder {
    gap: 16px;
    font-size: 14px;
  }

  .placeholder svg {
    font-size: 72px;
    color: var(--el-border-color);
  }
}
</style>
