<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import {
  useRouter,
  isNavigationFailure,
  NavigationFailureType
} from "vue-router";
import type { ElDropdown } from "element-plus";
import { api } from "@/api/client";
import { onSessionReset } from "@/platform/lifecycle";
import { permission } from "@/platform/system/resources";
import { useUserStoreHook } from "@/store/modules/user";
import { useWorkflowCounts } from "@/store/modules/workflow-counts";
import { date, useRequestScope } from "@/views/workflow/model";
import {
  inboxFilter,
  inboxTabs,
  messageView,
  type InboxItem,
  type InboxTab
} from "@/views/notify/inbox";
import BellIcon from "~icons/ep/bell";
import ArrowRight from "~icons/ri/arrow-right-s-line";

defineOptions({ inheritAttrs: false });
const { t } = useI18n();
const router = useRouter();
const user = useUserStoreHook();
const counts = useWorkflowCounts();
const canList = computed(() =>
  user.permissions.includes(permission("notifyMessagePage"))
);
const canRead = computed(() =>
  user.permissions.includes(permission("notifyMessageRead"))
);
const visible = ref(false);
const dropdown = ref<InstanceType<typeof ElDropdown>>();
const activeTab = ref<InboxTab>("notice");
type Preview = { list: InboxItem[]; total: number };
const previews = ref<Partial<Record<InboxTab, Preview>>>({});
const { busy, error, run, reset: resetRequest } = useRequestScope();

async function loadPreviews(signal: AbortSignal) {
  const entries = await Promise.all(
    inboxTabs.map(async ({ key }) => {
      const { data } = await api.notifyMessagePage(
        { body: { page: 1, size: 10, where: inboxFilter(key, true) } },
        { signal }
      );
      return [
        key,
        { list: data.list.map(messageView), total: data.total }
      ] as const;
    })
  );
  if (!signal.aborted) previews.value = Object.fromEntries(entries);
}

async function load() {
  void counts.refreshUnread();
  await run(async signal => {
    await loadPreviews(signal);
    if (!signal.aborted && !previews.value[activeTab.value]?.total)
      activeTab.value =
        inboxTabs.find(({ key }) => previews.value[key]?.total)?.key ??
        activeTab.value;
  });
}

function changeVisibility(open: boolean) {
  visible.value = open;
  if (open) void load();
}

function viewAll() {
  dropdown.value?.handleClose();
  void router.push("/notify/message");
}

async function open(message: InboxItem) {
  if (!canRead.value || busy.value) return;
  dropdown.value?.handleClose();
  const epoch = user.epoch;
  const failure = await router.push("/notify/message");
  if (
    failure &&
    !isNavigationFailure(failure, NavigationFailureType.duplicated)
  )
    return;
  // 用户放弃跳转时不标已读。详情和已读操作统一交给消息中心。
  if (
    epoch === user.epoch &&
    canRead.value &&
    router.currentRoute.value.path === "/notify/message"
  )
    counts.previewId = message.id;
}

async function markAsRead() {
  const messages = previews.value[activeTab.value]?.list ?? [];
  if (!canRead.value || !messages.length) return;
  await run(async (signal, key) => {
    const results = await Promise.allSettled(
      messages.map(({ id }) => {
        const body = { id };
        return api.notifyMessageRead(
          { body },
          { signal, headers: { "Idempotency-Key": key(body) } }
        );
      })
    );
    if (signal.aborted) return;
    void counts.refreshUnread();
    await loadPreviews(signal);
    const failed = results.find(result => result.status === "rejected");
    if (failed) throw failed.reason;
  });
}

function reset() {
  resetRequest();
  dropdown.value?.handleClose();
  visible.value = false;
  previews.value = {};
  activeTab.value = "notice";
}
watch(canList, value => {
  if (!value) reset();
});
const stop = onSessionReset(reset);
onBeforeUnmount(stop);
</script>

<template>
  <template v-if="canList">
    <el-dropdown
      ref="dropdown"
      v-bind="$attrs"
      trigger="click"
      placement="bottom-end"
      :hide-on-click="false"
      @visible-change="changeVisibility"
    >
      <button
        type="button"
        class="dropdown-badge navbar-bg-hover select-none"
        :class="{ 'mr-[10px]': counts.unread > 0 }"
        :aria-expanded="visible"
        :aria-label="
          counts.unread
            ? t('notifications.unread', { count: counts.unread })
            : t('notifications.inbox')
        "
      >
        <el-badge :value="counts.unread" :max="99" :hidden="!counts.unread">
          <span class="header-notice-icon" aria-hidden="true">
            <IconifyIconOffline :icon="BellIcon" />
          </span>
        </el-badge>
      </button>
      <template #dropdown>
        <el-dropdown-menu class="notice-dropdown">
          <el-alert
            v-if="error"
            :title="t(error)"
            type="error"
            :closable="false"
          />
          <el-tabs v-model="activeTab" stretch class="dropdown-tabs">
            <el-tab-pane
              v-for="tab in inboxTabs"
              :key="tab.key"
              :name="tab.key"
              :label="
                t(tab.label) +
                (previews[tab.key]?.total ? `(${previews[tab.key].total})` : '')
              "
            >
              <el-scrollbar v-loading="busy" max-height="345px">
                <div
                  v-if="previews[tab.key]?.list.length"
                  class="notice-list-container"
                >
                  <button
                    v-for="message in previews[tab.key]?.list"
                    :key="message.id"
                    class="notice-container"
                    type="button"
                    :disabled="busy || !canRead"
                    @click="open(message)"
                  >
                    <div class="notice-container-text">
                      <div class="notice-text-title" :title="message.title">
                        {{ message.title || t(message.eventLabel) }}
                      </div>
                      <div class="notice-text-datetime">
                        <template
                          v-if="
                            message.title &&
                            message.title !== t(message.eventLabel)
                          "
                          >{{ t(message.eventLabel) }} ·
                        </template>
                        {{ date(message.createdAt) }}
                      </div>
                    </div>
                  </button>
                </div>
                <el-empty
                  v-else-if="!error && !busy"
                  :image-size="60"
                  :description="t('notifications.previewEmpty')"
                />
              </el-scrollbar>
            </el-tab-pane>
          </el-tabs>
          <div class="notice-footer">
            <el-button type="primary" size="small" text @click="viewAll">
              {{ t("notifications.viewAllMail") }}
              <IconifyIconOffline :icon="ArrowRight" />
            </el-button>
            <el-button
              v-if="canRead && previews[activeTab]?.list.length"
              type="primary"
              size="small"
              text
              :disabled="busy"
              :title="t('notifications.markPreviewRead')"
              @click="markAsRead"
            >
              {{
                t("notifications.markPreviewCount", {
                  count: previews[activeTab]?.list.length ?? 0
                })
              }}
            </el-button>
          </div>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </template>
</template>

<style lang="scss" scoped>
.dropdown-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 48px;
  color: inherit;
  appearance: none;
  cursor: pointer;
  background-color: transparent;
  border: 0;
}

.dropdown-badge:focus-visible {
  outline: 2px solid var(--el-color-primary);
  outline-offset: -2px;
}

.header-notice-icon {
  font-size: 18px;
}

.dropdown-tabs {
  width: min(356px, calc(100vw - 24px));

  .notice-list-container {
    padding: 0 16px;
  }

  :deep(.el-tabs__header) {
    margin: 0;
  }

  :deep(.el-tabs__nav-wrap)::after {
    height: 1px;
  }

  :deep(.el-tabs__nav-wrap) {
    padding: 0 36px;
  }
}

.notice-container {
  display: block;
  width: 100%;
  padding: 12px 0;
  text-align: start;
  cursor: pointer;
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.notice-container:disabled {
  cursor: default;
}

.notice-container:focus-visible {
  outline: 2px solid var(--el-color-primary);
  outline-offset: -2px;
}

.notice-container-text {
  flex: 1;
  min-width: 0;
  line-height: 1.5715;
  color: var(--el-text-color-primary);
}

.notice-text-title {
  margin-block-end: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 14px;
  white-space: nowrap;
}

.notice-container:not(:disabled):hover .notice-text-title {
  color: var(--el-color-primary);
}

.notice-text-datetime {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.notice-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 6px 8px;
  border-top: 1px solid var(--el-border-color-light);
}
</style>
