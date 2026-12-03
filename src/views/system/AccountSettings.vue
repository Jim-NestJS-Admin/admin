<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { useUserStoreHook } from "@/store/modules/user";
import DefaultAvatar from "@/assets/user.jpg";
import ArrowLeft from "~icons/ri/arrow-left-s-line";
import ProfileIcon from "~icons/ri/user-line";
import SecurityIcon from "~icons/ri/lock-password-line";
import AuthorizationIcon from "~icons/ri/shield-keyhole-line";
import Profile from "./Profile.vue";
import PasswordDialog from "./PasswordDialog.vue";
import Grants from "../oauth/grant.vue";

const { t } = useI18n();
const routeName = useRoute().name;
const user = useUserStoreHook();
const passwordOpen = ref(false);
const failedAvatar = ref("");
const avatar = computed(() =>
  user.avatar && user.avatar !== failedAvatar.value
    ? user.avatar
    : DefaultAvatar
);
const sections = [
  { name: "MyProfile", label: "profile.personalInfo", icon: ProfileIcon },
  { name: "MyAccountSecurity", label: "profile.security", icon: SecurityIcon },
  { name: "MyAuthorizations", label: "oauth.myGrants", icon: AuthorizationIcon }
];
const section = sections.find(item => item.name === routeName) ?? sections[0];
</script>

<template>
  <div class="account-settings">
    <aside class="account-sidebar">
      <router-link class="account-back" :to="{ name: 'Welcome' }">
        <ArrowLeft aria-hidden="true" />
        {{ t("profile.backToWorkspace") }}
      </router-link>
      <div class="account-identity">
        <img
          :src="avatar"
          referrerpolicy="no-referrer"
          alt=""
          @error="failedAvatar = user.avatar"
        />
        <div>
          <p class="account-identity-name">
            {{ user.nickname || user.username }}
          </p>
          <p
            v-if="user.nickname && user.nickname !== user.username"
            class="account-identity-login"
          >
            {{ user.username }}
          </p>
        </div>
      </div>
      <nav class="account-navigation" :aria-label="t('profile.title')">
        <router-link
          v-for="item in sections"
          :key="item.name"
          class="account-nav-link"
          :to="{ name: item.name }"
        >
          <component :is="item.icon" aria-hidden="true" />
          <span>{{ t(item.label) }}</span>
        </router-link>
      </nav>
    </aside>
    <main class="account-content" aria-labelledby="account-section-title">
      <header class="account-heading">
        <h1 id="account-section-title">{{ t(section.label) }}</h1>
      </header>
      <Profile v-if="section.name === 'MyProfile'" />
      <template v-else-if="section.name === 'MyAccountSecurity'">
        <el-card shadow="never">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <p class="text-sm text-[var(--el-text-color-regular)]">
              {{ t("profile.passwordHelp") }}
            </p>
            <el-button @click="passwordOpen = true">
              {{ t("system.changePassword") }}
            </el-button>
          </div>
        </el-card>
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
  grid-template-columns: 216px minmax(0, 1fr);
  width: 100%;
  height: 100vh;
  height: 100dvh;
  background: var(--el-bg-color);
}

.account-sidebar {
  padding: 18px 12px;
  overflow: auto;
  background: var(--el-fill-color-extra-light);
  border-inline-end: 1px solid var(--el-border-color-lighter);
}

.account-back,
.account-nav-link {
  display: flex;
  gap: 8px;
  align-items: center;
  min-height: 40px;
  padding: 8px 10px;
  color: var(--el-text-color-regular);
  border-radius: 6px;
}

.account-back svg,
.account-nav-link svg {
  flex: none;
  width: 16px;
  height: 16px;
}

.account-back:hover,
.account-nav-link:hover {
  color: var(--el-color-primary);
  background: var(--el-fill-color-light);
}

.account-back:focus-visible,
.account-nav-link:focus-visible {
  outline: 2px solid var(--el-color-primary);
  outline-offset: 1px;
}

.account-identity {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 14px 10px 18px;
}

.account-identity img {
  flex: none;
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: 50%;
}

.account-identity-name {
  font-weight: 600;
  color: var(--el-text-color-primary);
  overflow-wrap: anywhere;
}

.account-identity-login {
  margin-top: 2px;
  font-size: 12px;
  color: var(--el-text-color-regular);
  overflow-wrap: anywhere;
}

.account-navigation {
  display: grid;
  gap: 4px;
}

.account-nav-link[aria-current="page"] {
  font-weight: 600;
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
  box-shadow: inset 3px 0 var(--el-color-primary);
}

.account-content {
  min-width: 0;
  padding: clamp(16px, 3vw, 40px);
  overflow: auto;
}

.account-heading {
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
    flex-wrap: wrap;
  }
}
</style>
