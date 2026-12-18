<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { ReText } from "@/components/ReText";
import { useRoute, useRouter } from "vue-router";
import { useUserStoreHook } from "@/store/modules/user";
import DefaultAvatar from "@/assets/user.jpg";
import ArrowLeft from "~icons/ri/arrow-left-s-line";
import ProfileIcon from "~icons/ri/user-3-line";
import SecurityIcon from "~icons/ri/lock-password-line";
import AuthorizationIcon from "~icons/ri/shield-keyhole-line";
import Profile from "./Profile.vue";
import PasswordDialog from "./PasswordDialog.vue";
import AuthenticatorSettings from "./AuthenticatorSettings.vue";
import SocialBindings from "./SocialBindings.vue";
import Grants from "../oauth/grant.vue";

const { t } = useI18n();
const route = useRoute();
const router = useRouter();
const user = useUserStoreHook();
const passwordOpen = ref(false);
const failedAvatar = ref("");
const avatar = computed(() =>
  user.avatar && user.avatar !== failedAvatar.value
    ? user.avatar
    : DefaultAvatar
);
const organization = computed(
  () => user.organizations.find(org => org.id === user.organizationId)?.name
);
const sections = [
  { name: "MyProfile", label: "profile.personalInfo", icon: ProfileIcon },
  { name: "MyAccountSecurity", label: "profile.security", icon: SecurityIcon },
  { name: "MyAuthorizations", label: "oauth.myGrants", icon: AuthorizationIcon }
];
const section = computed(
  () => sections.find(item => item.name === route.name) ?? sections[0]
);
</script>

<template>
  <div class="account-settings">
    <el-aside class="account-sidebar" width="auto">
      <router-link class="account-back" :to="{ name: 'Welcome' }">
        <ArrowLeft aria-hidden="true" />
        {{ t("profile.backToWorkspace") }}
      </router-link>
      <div class="account-identity">
        <el-avatar :size="48">
          <img
            :src="avatar"
            referrerpolicy="no-referrer"
            alt=""
            @error="failedAvatar = user.avatar"
          />
        </el-avatar>
        <div class="account-identity-text">
          <ReText class="font-bold">{{
            user.nickname || user.username
          }}</ReText>
          <ReText
            v-if="user.nickname && user.nickname !== user.username"
            type="info"
          >
            {{ user.username }}
          </ReText>
        </div>
      </div>
      <nav :aria-label="t('profile.title')">
        <el-menu
          class="account-navigation"
          :default-active="section.name"
          @select="name => router.push({ name })"
        >
          <el-menu-item
            v-for="item in sections"
            :key="item.name"
            :index="item.name"
          >
            <span class="account-nav-content">
              <el-icon><component :is="item.icon" /></el-icon>
              {{ t(item.label) }}
            </span>
          </el-menu-item>
        </el-menu>
      </nav>
    </el-aside>
    <main class="account-content" aria-labelledby="account-section-title">
      <header class="account-heading">
        <h1 id="account-section-title">{{ t(section.label) }}</h1>
        <dl v-if="user.tenant || organization" class="account-context">
          <div v-if="user.tenant">
            <dt>{{ t("profile.tenant") }}</dt>
            <dd>{{ user.tenant.name }}</dd>
          </div>
          <div v-if="organization">
            <dt>{{ t("profile.organization") }}</dt>
            <dd>{{ organization }}</dd>
          </div>
        </dl>
      </header>
      <Profile v-if="section.name === 'MyProfile'" />
      <template v-else-if="section.name === 'MyAccountSecurity'">
        <el-card class="page-panel" shadow="never">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <p class="text-sm text-[var(--el-text-color-regular)]">
              {{ t("profile.passwordHelp") }}
            </p>
            <el-button @click="passwordOpen = true">
              {{ t("system.changePassword") }}
            </el-button>
          </div>
        </el-card>
        <AuthenticatorSettings />
        <div class="mt-4"><SocialBindings /></div>
        <PasswordDialog v-model="passwordOpen" />
      </template>
      <Grants v-else personal />
    </main>
  </div>
</template>

<style scoped>
.account-settings {
  display: grid;
  grid-template-rows: minmax(0, 1fr);
  grid-template-columns: 240px minmax(0, 1fr);
  width: 100%;
  height: 100vh;
  height: 100dvh;
  background: var(--el-bg-color);
}

.account-sidebar {
  padding-inline: 8px;
  overflow: auto;
  background: var(--el-bg-color);
  border-inline-end: 1px solid var(--el-border-color-lighter);
}

.account-back {
  display: flex;
  gap: 8px;
  align-items: center;
  height: 50px;
  padding-inline: 20px;
  font-size: 14px;
  color: var(--el-text-color-regular);
}

.account-back svg {
  flex: none;
  width: 16px;
  height: 16px;
}

.account-back:hover {
  color: var(--el-color-primary);
}

.account-back:focus-visible {
  outline: 2px solid var(--el-color-primary);
  outline-offset: -2px;
}

.account-identity {
  display: flex;
  gap: 16px;
  align-items: center;
  margin: 16px 12px 16px 32px;
}

.account-identity :deep(.el-avatar) {
  flex: none;
}

.account-identity img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.account-identity-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  max-width: 130px;
}

.account-identity-text :deep(.el-text) {
  align-self: flex-start;
}

.account-context {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  font-size: 12px;
  line-height: 1.45;
  color: var(--el-text-color-secondary);
}

.account-context div {
  display: flex;
  gap: 6px;
}

.account-context dt {
  flex: none;
}

.account-context dd {
  color: var(--el-text-color-regular);
  overflow-wrap: anywhere;
}

.account-navigation {
  --el-menu-item-height: 48px;

  background: transparent;
  border: 0;
}

.account-navigation :deep(.el-menu-item) {
  background: transparent;
}

.account-navigation :deep(.el-menu-item.is-active) {
  font-weight: 600;
  color: var(--nav-tab-text, var(--el-color-primary));
}

.account-navigation :deep(.el-menu-item.is-active::before) {
  position: absolute;
  inset: 4px 8px;
  content: "";
  background: var(--nav-tab-bg, var(--el-color-primary-light-9));
  border-radius: 7px;
}

.account-navigation :deep(.el-menu-item:not(.is-active):hover) {
  background: var(--el-fill-color-light);
  border-radius: 7px;
}

.account-nav-content {
  position: relative;
  display: flex;
  align-items: center;
}

.account-content {
  min-width: 0;
  padding: clamp(16px, 3vw, 40px);
  overflow: auto;
}

.account-heading {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.account-heading h1 {
  font-size: 20px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

@media (width <= 768px) {
  .account-settings {
    grid-template-rows: auto minmax(0, 1fr);
    grid-template-columns: minmax(0, 1fr);
  }

  .account-sidebar {
    border-inline-end: none;
    border-bottom: 1px solid var(--el-border-color-lighter);
  }

  .account-navigation {
    --el-menu-item-height: 44px;

    display: flex;
    overflow-x: auto;
    border-inline-end: 0;
  }

  .account-back {
    height: 40px;
    padding-inline: 8px;
  }

  .account-identity {
    display: none;
  }

  .account-navigation :deep(.el-menu-item) {
    flex: 1 0 auto;
    justify-content: center;
    padding-inline: 10px;
  }

  .account-navigation :deep(.el-menu-item.is-active::before) {
    inset: 3px;
  }

  .account-nav-content {
    font-size: 13px;
  }

  .account-nav-content :deep(.el-icon) {
    width: auto;
    font-size: 15px;
  }
}

@media (width <= 360px) {
  .account-nav-content :deep(.el-icon) {
    display: none;
  }
}
</style>
