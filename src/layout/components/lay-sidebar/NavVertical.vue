<script setup lang="ts">
import { useRoute } from "vue-router";
import { emitter } from "@/utils/mitt";
import { useNav } from "@/layout/hooks/useNav";
import { responsiveStorageNameSpace } from "@/config";
import { storageLocal, isAllEmpty } from "@pureadmin/utils";
import { findRouteByPath, getParentPaths } from "@/router/utils";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { useWorkflowCounts } from "@/store/modules/workflow-counts";
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";
import LaySidebarLogo from "../lay-sidebar/components/SidebarLogo.vue";
import LaySidebarItem from "../lay-sidebar/components/SidebarItem.vue";
import LaySearch from "../lay-search/index.vue";
import NavAccountMenu from "../NavAccountMenu.vue";
import Feedback from "~icons/lucide/message-circle";
import Help from "~icons/lucide/circle-question-mark";
import External from "~icons/lucide/arrow-up-right";
import { useI18n } from "vue-i18n";
import { useSettingStoreHook } from "@/store/modules/settings";
const { t, locale } = useI18n();
const settings = useSettingStoreHook();
const resources = computed(() => [
  {
    key: "feedback",
    icon: Feedback,
    href: "https://github.com/Jim-NestJS-Admin/admin/issues"
  },
  {
    key: "help",
    icon: Help,
    href:
      "https://jim-nestjs-admin.github.io/doc/" +
      (locale.value === "en" ? "en/" : "")
  }
]);

const route = useRoute();
const menu = ref<{ open(index: string): void }>();
const counts = useWorkflowCounts();
function openGroup(path: string) {
  menu.value?.open(path);
}

const showLogo = ref(
  storageLocal().getItem<StorageConfigs>(
    `${responsiveStorageNameSpace()}configure`
  )?.showLogo ?? true
);

const {
  layout,
  device,
  pureApp,
  isCollapse,
  tooltipEffect,
  menuSelect,
  toggleSideBar
} = useNav();

const defaultActive = computed(() =>
  !isAllEmpty(route.meta?.activePath) ? route.meta.activePath : route.path
);

const menuData = computed(() => {
  const menus = usePermissionStoreHook().wholeMenus;
  if (pureApp.getLayout !== "mix") return menus;
  const path = defaultActive.value;
  const parent = getParentPaths(path, menus)[0] ?? path;
  const current = findRouteByPath(parent, menus);
  return current?.children ?? (current ? [current] : []);
});

const loading = computed(
  () => pureApp.getLayout !== "mix" && !menuData.value.length
);

watch(
  () => [route.path, usePermissionStoreHook().wholeMenus],
  () => {
    if (route.path.includes("/redirect")) return;
    menuSelect(route.path);
    if (device.value === "mobile" && pureApp.sidebar.opened) toggleSideBar();
  }
);

function changeLogo(key: boolean) {
  showLogo.value = key;
}
onMounted(() => {
  emitter.on("logoChange", changeLogo);
});

onBeforeUnmount(() => {
  // 解绑`logoChange`公共事件，防止多次触发
  emitter.off("logoChange", changeLogo);
});
</script>

<template>
  <div
    v-loading="loading"
    :class="['sidebar-container', showLogo ? 'has-logo' : 'no-logo']"
  >
    <LaySidebarLogo v-if="showLogo" :collapse="isCollapse" />
    <LaySearch
      v-if="layout === 'vertical' && !settings.hiddenSideBar"
      id="header-search"
      sidebar
      :compact="isCollapse"
    />
    <el-scrollbar
      wrap-class="scrollbar-wrapper"
      :class="[device === 'mobile' ? 'mobile' : 'pc']"
    >
      <el-menu
        ref="menu"
        unique-opened
        mode="vertical"
        popper-class="pure-scrollbar"
        class="outer-most select-none"
        :collapse="isCollapse"
        :collapse-transition="false"
        :popper-effect="tooltipEffect"
        :default-active="defaultActive"
      >
        <LaySidebarItem
          v-for="routes in menuData"
          :key="routes.path"
          :item="routes"
          :base-path="routes.path"
          :counts-by-path="counts.menuCountsByPath"
          :open-group="openGroup"
          class="outer-most select-none"
        />
      </el-menu>
    </el-scrollbar>
    <footer
      v-if="layout === 'vertical' && !settings.hiddenSideBar"
      class="side-foot"
      :class="{ compact: isCollapse }"
    >
      <a
        v-for="r in resources"
        :key="r.key"
        :href="r.href"
        target="_blank"
        rel="noopener noreferrer"
        :title="t('sidebarLinks.' + r.key)"
      >
        <component :is="r.icon" /><template v-if="!isCollapse"
          >{{ t("sidebarLinks." + r.key) }}<External class="external"
        /></template>
      </a>
      <NavAccountMenu sidebar :compact="isCollapse" />
    </footer>
  </div>
</template>

<style scoped>
:deep(.el-loading-mask) {
  opacity: 0.45;
}

.side-foot {
  flex: none;
  padding: 8px 12px 12px;
  font-size: 13px;
  color: var(--pure-theme-menu-text);
}

.side-foot a {
  gap: 10px;
  align-items: center;
  height: 34px;
  padding: 0 10px;
  color: inherit;
  border-radius: 7px;
  opacity: 0.86;
}

.side-foot a:hover {
  color: var(--pure-theme-menu-title-hover);
  background: var(--pure-theme-menu-hover);
  opacity: 1;
}

.side-foot a svg {
  font-size: 17px;
}

.side-foot a .external {
  margin-left: auto;
  font-size: 14px;
  opacity: 0.65;
}

.side-foot.compact {
  padding: 4px 5px;
}

.side-foot.compact a {
  justify-content: center;
  padding: 0;
}
</style>
