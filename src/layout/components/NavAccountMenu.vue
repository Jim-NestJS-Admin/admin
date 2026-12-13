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

const { t } = useI18n();
const router = useRouter();
const { logout, username, userAvatar } = useNav();
const account = useUserStoreHook();
const organizationOpen = ref(false);

const failedAvatar = ref("");
const avatar = computed(() =>
  failedAvatar.value === userAvatar.value ? DefaultAvatar : userAvatar.value
);
</script>

<template>
  <el-dropdown trigger="click" placement="bottom-end">
    <button
      class="el-dropdown-link navbar-bg-hover select-none"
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
      <p v-if="username" class="dark:text-white">{{ username }}</p>
    </button>
    <template #dropdown>
      <el-dropdown-menu class="nav-account-menu">
        <el-dropdown-item @click="router.push({ name: 'MyProfile' })">
          <ProfileIcon class="nav-account-icon" aria-hidden="true" />
          {{ t("profile.title") }}
        </el-dropdown-item>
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
</style>
