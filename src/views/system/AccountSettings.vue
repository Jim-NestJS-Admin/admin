<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { ReText } from "@/components/ReText";
import { useRoute } from "vue-router";
import { useUserStoreHook } from "@/store/modules/user";
import DefaultAvatar from "@/assets/user.jpg";
import ArrowLeft from "~icons/ri/arrow-left-s-line";
import ProfileIcon from "~icons/lucide/user";
import SecurityIcon from "~icons/lucide/lock";
import AuthorizationIcon from "~icons/lucide/shield-check";
import Profile from "./Profile.vue";
import PasswordDialog from "./PasswordDialog.vue";
import AuthenticatorSettings from "./AuthenticatorSettings.vue";
import SocialBindings from "./SocialBindings.vue";
import Grants from "../oauth/grant.vue";

const { t } = useI18n();
const route = useRoute();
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
      <nav class="account-navigation" :aria-label="t('profile.title')">
        <router-link
          v-for="item in sections"
          :key="item.name"
          :to="{ name: item.name }"
          exact-active-class="is-current"
          class="account-nav-content"
        >
          <component :is="item.icon" aria-hidden="true" />{{ t(item.label) }}
        </router-link>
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
  display: grid;
  gap: 4px;
  padding: 4px 8px;
}

.account-nav-content {
  display: flex;
  gap: 10px;
  align-items: center;
  min-height: 40px;
  padding-inline: 12px;
  font-size: 14px;
  color: var(--el-text-color-regular);
  white-space: nowrap;
  border-radius: 7px;
}

.account-nav-content svg {
  width: 17px;
  height: 17px;
  stroke-width: 1.75;
}

.account-nav-content:hover {
  background: var(--el-fill-color-light);
}

.account-nav-content:focus-visible {
  outline: 2px solid var(--el-color-primary);
  outline-offset: -2px;
}

.account-nav-content.is-current {
  font-weight: 600;
  color: var(--nav-tab-text, var(--el-color-primary));
  background: var(--nav-tab-bg, var(--el-color-primary-light-9));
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
    display: flex;
    padding: 3px;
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

  .account-nav-content {
    flex: 1 0 auto;
    gap: 5px;
    justify-content: center;
    padding-inline: 8px;
    font-size: 13px;
  }

  .account-nav-content svg {
    width: 15px;
    height: 15px;
  }
}

@media (width <= 360px) {
  .account-nav-content svg {
    display: none;
  }
}
</style>
