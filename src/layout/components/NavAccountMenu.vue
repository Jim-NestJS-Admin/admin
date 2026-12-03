<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { useNav } from "@/layout/hooks/useNav";
import { useUserStoreHook } from "@/store/modules/user";
import OrganizationSwitch from "@/views/system/OrganizationSwitch.vue";
import DefaultAvatar from "@/assets/user.jpg";
import ChevronDown from "~icons/ri/arrow-down-s-line";
import ProfileIcon from "~icons/ri/user-line";
import ShieldKeyhole from "~icons/ri/shield-keyhole-line";
import ExchangeIcon from "~icons/ri/exchange-line";
import LogoutIcon from "~icons/ri/logout-circle-r-line";

defineProps<{ themed?: boolean }>();

const { t } = useI18n();
const router = useRouter();
const { logout, username, userAvatar } = useNav();
const account = useUserStoreHook();
const organizationOpen = ref(false);
const expanded = ref(false);
const failedAvatar = ref("");
const avatar = computed(() =>
  failedAvatar.value === userAvatar.value ? DefaultAvatar : userAvatar.value
);
const organization = computed(() => {
  const current = account.organizations.find(
    item => item.id === account.organizationId
  );
  return current?.path.join(" / ") || current?.name;
});
</script>

<template>
  <el-dropdown
    class="nav-account"
    :class="{ 'nav-account--themed': themed }"
    trigger="click"
    placement="bottom-end"
    popper-class="nav-account-popper"
    :show-arrow="false"
    @visible-change="expanded = $event"
  >
    <button
      class="nav-account-trigger"
      type="button"
      :aria-label="t('profile.openAccountMenu', { name: username })"
      :aria-expanded="expanded"
    >
      <img
        :key="avatar"
        :src="avatar"
        alt=""
        referrerpolicy="no-referrer"
        @error="failedAvatar = userAvatar"
      />
      <span class="nav-account-name">{{ username }}</span>
      <ChevronDown class="nav-account-chevron" aria-hidden="true" />
    </button>
    <template #dropdown>
      <el-dropdown-menu class="nav-account-menu">
        <li class="nav-account-identity" role="presentation">
          <img
            :key="avatar"
            :src="avatar"
            alt=""
            referrerpolicy="no-referrer"
            @error="failedAvatar = userAvatar"
          />
          <div class="nav-account-details">
            <p class="nav-account-title">{{ username }}</p>
            <p v-if="account.tenant" class="nav-account-context">
              {{ account.tenant.name }}
            </p>
            <p v-if="organization" class="nav-account-context">
              {{ organization }}
            </p>
          </div>
        </li>
        <el-dropdown-item @click="router.push({ name: 'MyProfile' })">
          <ProfileIcon class="nav-account-icon" aria-hidden="true" />
          {{ t("profile.title") }}
        </el-dropdown-item>
        <el-dropdown-item @click="router.push({ name: 'MyAuthorizations' })">
          <ShieldKeyhole class="nav-account-icon" aria-hidden="true" />
          {{ t("oauth.myGrants") }}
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
.nav-account {
  flex: 0 0 auto;
  margin-inline: 4px;
  color: var(--el-text-color-primary);
}

.nav-account--themed {
  color: var(--pure-theme-sub-menu-active-text);
}

.nav-account-trigger {
  display: flex;
  gap: 7px;
  align-items: center;
  min-width: 0;
  height: 36px;
  padding-inline: 6px 8px;
  color: inherit;
  cursor: pointer;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 8px;
}

.nav-account-trigger:hover,
.nav-account-trigger[aria-expanded="true"] {
  background: color-mix(in srgb, currentcolor 7%, transparent);
  border-color: color-mix(in srgb, currentcolor 10%, transparent);
}

.nav-account-trigger:focus-visible {
  outline: 2px solid var(--el-color-primary);
  outline-offset: 1px;
}

.nav-account-trigger img,
.nav-account-identity img {
  flex: 0 0 auto;
  object-fit: cover;
  background: var(--el-fill-color-light);
  border-radius: 50%;
}

.nav-account-trigger img {
  width: 26px;
  height: 26px;
}

.nav-account-name {
  max-width: clamp(48px, 9vw, 112px);
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
}

.nav-account-chevron,
.nav-account-icon {
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
}

.nav-account-trigger[aria-expanded="true"] .nav-account-chevron {
  transform: rotate(180deg);
}

:global(.nav-account-popper.el-popper) {
  padding: 6px;
  overflow: hidden;
  border-radius: 12px;
  box-shadow: var(--el-box-shadow-light);
}

.nav-account-menu.el-dropdown-menu {
  width: min(236px, calc(100vw - 36px));
}

.nav-account-identity {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 11px 10px;
  margin-bottom: 5px;
  background: var(--el-fill-color-light);
  border-radius: 8px;
}

.nav-account-identity img {
  width: 38px;
  height: 38px;
}

.nav-account-details {
  min-width: 0;
}

.nav-account-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  overflow-wrap: anywhere;
}

.nav-account-context {
  margin-top: 1px;
  font-size: 12px;
  color: var(--el-text-color-regular);
  overflow-wrap: anywhere;
}

.nav-account-menu :deep(.el-dropdown-menu__item) {
  gap: 9px;
  min-height: 36px;
  padding: 5px 10px;
  font-size: 13px;
  border-radius: 6px;
}

.nav-account-menu
  :deep(.el-dropdown-menu__item:not(.is-disabled):is(:hover, :focus)) {
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
}

.nav-account-menu :deep(.el-dropdown-menu__item--divided) {
  margin: 4px 3px;
}

@media (width <= 480px) {
  .nav-account-name {
    display: none;
  }
}
</style>
