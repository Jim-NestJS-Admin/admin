<script setup lang="ts">
import Arrow from "~icons/ri/arrow-right-s-line";
import Apply from "~icons/ri/add-line";
import Pending from "~icons/ri/task-line";
import Inbox from "~icons/ri/inbox-2-line";
import Security from "~icons/ri/lock-password-line";
import Grants from "~icons/ri/shield-keyhole-line";
import DefaultAvatar from "@/assets/user.jpg";
import { useMultiTagsStoreHook } from "@/store/modules/multiTags";
import { transformI18n } from "@/plugins/i18n";
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { permission } from "@/platform/system/resources";
import { useUserStoreHook } from "@/store/modules/user";
import { useWorkflowCounts } from "@/store/modules/workflow-counts";

const { t } = useI18n();
const user = useUserStoreHook();
const router = useRouter();
const counts = useWorkflowCounts();
const workbench = "/workflow/instance";
const canOpenWorkbench = computed(() => {
  return (
    user.isAuthenticated &&
    router.getRoutes().some(route => route.path === workbench)
  );
});
const canViewPending = computed(
  () =>
    canOpenWorkbench.value &&
    user.permissions.includes(permission("workflowTaskPage"))
);
const canApply = computed(
  () =>
    canOpenWorkbench.value &&
    user.permissions.includes(permission("workflowInstanceStart"))
);
const pending = computed(() => counts.pendingByPath[workbench]);

const failedAvatar = ref("");
const tags = useMultiTagsStoreHook();
const organization = computed(
  () => user.organizations.find(org => org.id === user.organizationId)?.name
);
const canReadMessages = computed(() =>
  user.permissions.includes(permission("notifyMessagePage"))
);
const canCountUnread = computed(() =>
  user.permissions.includes(permission("notifyMessageUnread"))
);
// 仅显示当前菜单仍可访问的模块，不携带旧页签中的业务参数。
const opened = computed(() => {
  const paths = new Set(
    (tags.multiTags ?? []).map(({ path }: { path: string }) => path)
  );
  return router
    .getRoutes()
    .filter(
      route =>
        paths.has(route.path) &&
        route.meta.showLink &&
        route.name?.toString().startsWith("Resource_") &&
        !route.redirect &&
        route.components?.default
    );
});
</script>
<template>
  <main class="workspace">
    <header class="page-panel workspace-header">
      <router-link
        :to="{ name: 'MyProfile' }"
        class="identity"
        :aria-label="t('profile.title')"
      >
        <el-avatar :size="52"
          ><img
            referrerpolicy="no-referrer"
            :src="
              user.avatar && failedAvatar !== user.avatar
                ? user.avatar
                : DefaultAvatar
            "
            alt=""
            @error="failedAvatar = user.avatar"
          />
        </el-avatar>
        <div>
          <h1>{{ user.nickname || user.username }}</h1>
          <p>
            {{
              [user.tenant?.name, organization].filter(Boolean).join(" · ") ||
              t("admin.welcome")
            }}
          </p>
        </div>
      </router-link>
      <el-button
        v-if="canApply"
        type="primary"
        :icon="Apply"
        @click="router.push({ path: workbench, query: { apply: '1' } })"
        >{{ t("workflow.startApplication") }}</el-button
      >
    </header>
    <nav class="page-panel" :aria-label="t('admin.welcome')">
      <h2>{{ t("admin.welcome") }}</h2>
      <div class="shortcuts">
        <router-link
          v-if="canViewPending"
          :to="{ path: workbench, query: { pending: '1' } }"
        >
          <Pending class="shortcut-icon" aria-hidden="true" />{{
            t("workflow.tabs.pending")
          }}
          <el-badge
            v-if="pending"
            :value="pending"
            :max="99"
            :aria-label="t('notifications.pending', { count: pending })"
          />
          <Arrow aria-hidden="true" />
        </router-link>
        <router-link
          v-if="canReadMessages"
          :to="{ name: 'NotificationCenter' }"
        >
          <Inbox class="shortcut-icon" aria-hidden="true" />{{
            t("notifications.inbox")
          }}
          <el-badge
            v-if="canCountUnread && counts.unread"
            :value="counts.unread"
            :max="99"
            :aria-label="t('notifications.unread', { count: counts.unread })"
          />
          <Arrow aria-hidden="true" />
        </router-link>
        <router-link :to="{ name: 'MyAccountSecurity' }"
          ><Security class="shortcut-icon" aria-hidden="true" />{{
            t("profile.security")
          }}<Arrow aria-hidden="true"
        /></router-link>
        <router-link :to="{ name: 'MyAuthorizations' }"
          ><Grants class="shortcut-icon" aria-hidden="true" />{{
            t("oauth.myGrants")
          }}<Arrow aria-hidden="true"
        /></router-link>
      </div>
    </nav>
    <nav
      v-if="opened.length"
      class="page-panel"
      :aria-label="t('admin.opened')"
    >
      <h2>{{ t("admin.opened") }}</h2>
      <div class="opened">
        <router-link v-for="item in opened" :key="item.path" :to="item.path">{{
          transformI18n(item.meta.title)
        }}</router-link>
      </div>
    </nav>
  </main>
</template>
<style scoped lang="scss">
.workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
  font-size: 14px;
  color: var(--el-text-color-primary);
  overflow-wrap: anywhere;

  .page-panel {
    padding: 18px 20px;
  }

  h1,
  h2 {
    margin: 0;
    font-weight: 600;
    line-height: 1.5;
  }

  h1 {
    font-size: 20px;
  }

  h2 {
    margin-bottom: 12px;
    font-size: 16px;
  }

  p {
    margin: 3px 0 0;
    color: var(--el-text-color-regular);
  }

  a {
    display: flex;
    gap: 10px;
    align-items: center;
    min-width: 0;
    border-radius: 7px;
  }

  a:hover,
  a:focus-visible {
    color: var(--nav-tab-text, var(--el-color-primary));
  }

  a:focus-visible {
    outline: 2px solid var(--el-color-primary);
    outline-offset: 2px;
  }
}

.workspace-header,
.opened {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.workspace-header {
  justify-content: space-between;
}

.identity {
  gap: 14px;
}

.identity .el-avatar {
  flex: none;
}

.identity img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.shortcuts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(218px, 100%), 1fr));
  gap: 8px;

  a {
    padding: 12px;
    background: var(--el-fill-color-lighter);
  }

  svg {
    flex: none;
    font-size: 18px;
  }

  svg:last-child {
    margin-inline-start: auto;
    color: var(--el-text-color-secondary);
  }
}

.shortcut-icon {
  color: var(--nav-tab-text, var(--el-color-primary));
}

.opened {
  gap: 8px;

  a {
    padding: 7px 12px;
    border: 1px solid var(--el-border-color-lighter);
  }
}

.shortcuts a:hover,
.opened a:hover {
  background: var(--nav-tab-bg, var(--el-color-primary-light-9));
}

@media (width <= 600px) {
  .workspace .page-panel {
    padding: 14px;
  }
}
</style>
