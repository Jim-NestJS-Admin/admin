<script setup lang="ts">
import { useNav } from "@/layout/hooks/useNav";
import { useSettingStoreHook } from "@/store/modules/settings";
import NavAccountMenu from "../NavAccountMenu.vue";
import LaySearch from "../lay-search/index.vue";
import LayNotice from "../lay-notice/index.vue";
import LayNavMix from "../lay-sidebar/NavMix.vue";
import { useTranslationLang } from "@/layout/hooks/useTranslationLang";
import LaySidebarFullScreen from "../lay-sidebar/components/SidebarFullScreen.vue";
import LaySidebarBreadCrumb from "../lay-sidebar/components/SidebarBreadCrumb.vue";
import LaySidebarTopCollapse from "../lay-sidebar/components/SidebarTopCollapse.vue";

import GlobalizationIcon from "@/assets/svg/globalization.svg?component";
import Setting from "~icons/ri/settings-3-line";
import SidebarFold from "~icons/ri/sidebar-fold-line";
import SidebarUnfold from "~icons/ri/sidebar-unfold-line";
import Check from "~icons/ep/check";

const {
  layout,
  device,
  onPanel,
  pureApp,
  toggleSideBar,
  getDropdownItemStyle,
  getDropdownItemClass
} = useNav();

const settings = useSettingStoreHook();
const { t, locale, translationCh, translationEn } = useTranslationLang();
</script>

<template>
  <div class="navbar">
    <LaySidebarTopCollapse
      v-if="device === 'mobile'"
      class="hamburger-container"
      :is-active="pureApp.sidebar.opened"
      @toggleClick="toggleSideBar"
    />

    <button
      v-if="
        device !== 'mobile' && layout === 'vertical' && !settings.hiddenSideBar
      "
      type="button"
      class="sidebar-toggle"
      :aria-expanded="pureApp.sidebar.opened"
      :aria-label="
        t(
          pureApp.sidebar.opened
            ? 'buttons.pureClickCollapse'
            : 'buttons.pureClickExpand'
        )
      "
      :title="
        t(
          pureApp.sidebar.opened
            ? 'buttons.pureClickCollapse'
            : 'buttons.pureClickExpand'
        )
      "
      @click="toggleSideBar"
    >
      <component
        :is="pureApp.sidebar.opened ? SidebarFold : SidebarUnfold"
        aria-hidden="true"
      />
    </button>
    <LaySidebarBreadCrumb
      v-if="layout !== 'mix' && device !== 'mobile'"
      class="breadcrumb-container"
    />

    <LayNavMix v-if="layout === 'mix'" />

    <div v-if="layout === 'vertical'" class="vertical-header-right">
      <!-- 菜单搜索 -->
      <LaySearch v-if="settings.hiddenSideBar" id="header-search" />
      <!-- 国际化 -->
      <el-dropdown id="header-translation" trigger="click">
        <GlobalizationIcon
          class="navbar-bg-hover w-[40px] h-[48px] p-[11px] cursor-pointer outline-hidden"
        />
        <template #dropdown>
          <el-dropdown-menu class="translation">
            <el-dropdown-item
              :style="getDropdownItemStyle(locale, 'zh')"
              :class="['dark:text-white!', getDropdownItemClass(locale, 'zh')]"
              @click="translationCh"
            >
              <IconifyIconOffline
                v-show="locale === 'zh'"
                class="check-zh"
                :icon="Check"
              />
              简体中文
            </el-dropdown-item>
            <el-dropdown-item
              :style="getDropdownItemStyle(locale, 'en')"
              :class="['dark:text-white!', getDropdownItemClass(locale, 'en')]"
              @click="translationEn"
            >
              <span v-show="locale === 'en'" class="check-en">
                <IconifyIconOffline :icon="Check" />
              </span>
              English
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
      <!-- 全屏 -->
      <LaySidebarFullScreen id="full-screen" />
      <!-- 消息通知 -->
      <LayNotice id="header-notice" />
      <NavAccountMenu v-if="settings.hiddenSideBar" />
      <span
        class="set-icon navbar-bg-hover"
        :title="t('buttons.pureOpenSystemSet')"
        @click="onPanel"
      >
        <IconifyIconOffline :icon="Setting" />
      </span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.navbar {
  width: 100%;
  height: 48px;
  overflow: hidden;
  background: var(--el-bg-color);
  box-shadow: inset 0 -1px var(--pure-border-color);

  .hamburger-container {
    float: left;
    height: 100%;
    line-height: 48px;
    cursor: pointer;
  }

  .sidebar-toggle {
    float: left;
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    margin: 8px 0 8px 12px;
    font-size: 19px;
    color: var(--el-text-color-regular);
    cursor: pointer;
    background: transparent;
    border: 0;
    border-radius: 6px;

    &:hover,
    &:focus-visible {
      color: var(--el-text-color-primary);
      background: var(--el-fill-color-light);
    }
  }

  .sidebar-toggle + .breadcrumb-container {
    margin-left: 6px;
  }

  .vertical-header-right {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    min-width: 0;
    height: 48px;
    color: var(--el-text-color-regular);
  }

  .breadcrumb-container {
    float: left;
    margin-left: 16px;
  }
}

.translation {
  ::v-deep(.el-dropdown-menu__item) {
    padding: 5px 40px;
  }

  .check-zh {
    position: absolute;
    left: 20px;
  }

  .check-en {
    position: absolute;
    left: 20px;
  }
}
</style>
