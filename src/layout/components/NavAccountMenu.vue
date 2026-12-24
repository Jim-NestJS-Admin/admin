<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { useNav } from "@/layout/hooks/useNav";
import { useUserStoreHook } from "@/store/modules/user";
import OrganizationSwitch from "@/views/system/OrganizationSwitch.vue";
import DefaultAvatar from "@/assets/user.jpg";
import ProfileIcon from "~icons/ri/user-line";
import ExchangeIcon from "~icons/ri/exchange-line";
import LogoutIcon from "~icons/ri/logout-circle-r-line";

import SwitchIcon from "~icons/ri/expand-up-down-line";
import SafeIcon from "~icons/ri/shield-user-line";
import GrantsIcon from "~icons/ri/key-2-line";
import SettingsIcon from "~icons/ri/settings-3-line";
defineProps<{ sidebar?: boolean; compact?: boolean }>();
const { t } = useI18n();
const router = useRouter();
const { logout, onPanel, username, userAvatar } = useNav();
const account = useUserStoreHook();
const organizationOpen = ref(false);

const failedAvatar = ref("");
const avatar = computed(() =>
  failedAvatar.value === userAvatar.value ? DefaultAvatar : userAvatar.value
);
</script>

<template>
  <el-dropdown
    trigger="click"
    :class="{ 'side-dropdown': sidebar }"
    :placement="sidebar ? (compact ? 'right-end' : 'top-start') : 'bottom-end'"
    :show-arrow="!sidebar"
  >
    <button
      class="el-dropdown-link select-none"
      :class="{ 'side-account': sidebar, compact, 'navbar-bg-hover': !sidebar }"
      type="button"
      :aria-label="t('profile.openAccountMenu', { name: username })"
    >
      <img
        :key="avatar"
        :src="avatar"
        alt=""
        referrerpolicy="no-referrer"
        @error="failedAvatar = userAvatar"
      />
      <template v-if="sidebar"
        ><template v-if="!compact"
          ><span class="account-info"
            ><strong>{{ username }}</strong
            ><small>{{ account.tenant?.name }}</small></span
          ><SwitchIcon /></template
      ></template>
      <p v-else-if="username" class="dark:text-white">{{ username }}</p>
    </button>
    <template #dropdown>
      <el-dropdown-menu
        class="nav-account-menu"
        :class="{ 'side-popup': sidebar }"
      >
        <el-dropdown-item v-if="sidebar" disabled class="account-label"
          ><img :src="avatar" referrerpolicy="no-referrer" alt="" />{{
            username
          }}</el-dropdown-item
        >
        <el-dropdown-item @click="router.push({ name: 'MyProfile' })">
          <ProfileIcon class="nav-account-icon" aria-hidden="true" />
          {{ t("profile.title") }}
        </el-dropdown-item>
        <template v-if="sidebar">
          <el-dropdown-item @click="router.push({ name: 'MyAccountSecurity' })"
            ><SafeIcon class="nav-account-icon" />{{
              t("profile.security")
            }}</el-dropdown-item
          >
          <el-dropdown-item @click="router.push({ name: 'MyAuthorizations' })"
            ><GrantsIcon class="nav-account-icon" />{{
              t("oauth.myGrants")
            }}</el-dropdown-item
          >
          <el-dropdown-item divided @click="onPanel"
            ><SettingsIcon class="nav-account-icon" />{{
              t("buttons.pureOpenSystemSet")
            }}</el-dropdown-item
          >
        </template>
        <el-dropdown-item
          v-if="account.organizations.length > 1"
          @click="organizationOpen = true"
        >
          <ExchangeIcon class="nav-account-icon" aria-hidden="true" />
          {{ t("system.switchOrganization") }}
        </el-dropdown-item>
        <el-dropdown-item divided @click="logout">
          <LogoutIcon class="nav-account-icon" aria-hidden="true" />
          {{ t("buttons.pureLoginOut") }}
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
  <OrganizationSwitch v-model="organizationOpen" />
</template>

<style scoped>
.el-dropdown-link {
  display: flex;
  gap: 10px;
  align-items: center;
  height: 48px;
  padding: 10px;
  color: var(--el-text-color-primary);
  cursor: pointer;
  background: transparent;
  border: 0;
}

.el-dropdown-link:focus-visible {
  outline: 2px solid var(--el-color-primary);
  outline-offset: -2px;
}

.el-dropdown-link img {
  width: 22px;
  height: 22px;
  object-fit: cover;
  border-radius: 50%;
}

.el-dropdown-link p {
  max-width: 112px;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 14px;
  white-space: nowrap;
}

.nav-account-menu {
  min-width: 120px;
}

.nav-account-icon {
  margin-inline-end: 8px;
}

@media (width <= 480px) {
  .el-dropdown-link p {
    display: none;
  }
}

.side-dropdown {
  width: 100%;
  padding-top: 7px;
  margin-top: 7px;
  border-top: 1px solid
    color-mix(in srgb, var(--pure-theme-menu-text) 13%, transparent);
}

.side-account {
  width: 100%;
  color: var(--pure-theme-menu-text);
  text-align: left;
  border-radius: 8px;
}

.side-account:hover {
  background: color-mix(in srgb, currentcolor 7%, transparent) !important;
}

.side-account img {
  width: 28px;
  height: 28px;
}

.side-account.compact {
  justify-content: center;
  padding: 0;
}

.account-info {
  display: grid;
  flex: 1;
  gap: 3px;
  min-width: 0;
}

.account-info strong,
.account-info small {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.account-info strong {
  font-size: 14px;
  font-weight: 550;
  color: var(--pure-theme-sub-menu-active-text);
}

.account-info small {
  font-size: 12px;
  opacity: 0.7;
}

.side-account svg {
  font-size: 17px;
}

.side-popup {
  width: 212px;
  padding: 6px;
}

.side-popup :deep(.el-dropdown-menu__item) {
  gap: 5px;
  padding: 8px 10px;
  border-radius: 6px;
}

.side-popup :deep(.account-label) {
  font-weight: 600;
  color: var(--el-text-color-primary);
  overflow-wrap: anywhere;
  cursor: default;
  opacity: 1;
}

.account-label img {
  width: 23px;
  height: 23px;
  margin-right: 5px;
  object-fit: cover;
  border-radius: 50%;
}
</style>
