<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { getConfig } from "@/config";
import { posix } from "path-browserify";
import { menuType } from "@/layout/types";
import { ReText } from "@/components/ReText";
import { useNav } from "@/layout/hooks/useNav";
import { transformI18n } from "@/plugins/i18n";
import { useMenuBadge } from "@/layout/hooks/useMenuBadge";
import SidebarLinkItem from "./SidebarLinkItem.vue";
import SidebarExtraIcon from "./SidebarExtraIcon.vue";
import SidebarCountBadge from "./SidebarCountBadge.vue";
import { findMenuIcon } from "@/components/ReIcon/src/offlineIcon";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
import {
  type PropType,
  type CSSProperties,
  ref,
  toRaw,
  computed,
  useAttrs
} from "vue";

import { sideIcons } from "./sideIcons";
import ArrowUp from "~icons/ep/arrow-up-bold";
import EpArrowDown from "~icons/ep/arrow-down-bold";
import ArrowLeft from "~icons/ep/arrow-left-bold";
import ArrowRight from "~icons/ep/arrow-right-bold";

const attrs = useAttrs();
const { t } = useI18n();
const { layout, isCollapse, tooltipEffect, getDivStyle } = useNav();

const props = defineProps({
  item: {
    type: Object as PropType<menuType>
  },
  isNest: {
    type: Boolean,
    default: false
  },
  basePath: {
    type: String,
    default: ""
  },
  countsByPath: Object as PropType<Record<string, number>>,
  openGroup: Function as PropType<(path: string) => void>
});

const getNoDropdownStyle = computed((): CSSProperties => {
  return {
    width: "100%",
    display: "flex",
    alignItems: "center"
  };
});

function menuIcon(icon: Parameters<typeof useRenderIcon>[0]) {
  if (typeof icon !== "string") return useRenderIcon(icon);
  const key = findMenuIcon(icon)?.value ?? icon;
  if (layout.value === "vertical" && !props.isNest && sideIcons.has(key))
    return sideIcons.get(key);
  return useRenderIcon(key);
}
const getSubMenuIconStyle = computed((): CSSProperties => {
  return {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin:
      layout.value === "horizontal"
        ? "0 10px 0 0"
        : isCollapse.value
          ? "0 auto"
          : "0 10px 0 0"
  };
});

const textClass = computed(() => {
  const item = props.item;
  const baseClass = "w-full! text-inherit!";
  if (
    layout.value !== "horizontal" &&
    isCollapse.value &&
    !toRaw(item.meta.icon) &&
    ((layout.value === "vertical" && item.parentId === null) ||
      (layout.value === "mix" && item.pathList?.length === 2))
  ) {
    return `${baseClass} min-w-[54px]! text-center! px-3!`;
  }
  return baseClass;
});

const expandCloseIcon = computed(() => {
  if (!getConfig()?.MenuArrowIconNoTransition) return "";
  return {
    "expand-close-icon": useRenderIcon(EpArrowDown),
    "expand-open-icon": useRenderIcon(ArrowUp),
    "collapse-close-icon": useRenderIcon(ArrowRight),
    "collapse-open-icon": useRenderIcon(ArrowLeft)
  };
});

const onlyOneChild: menuType = ref(null);

function hasOneShowingChild(children: menuType[] = [], parent: menuType) {
  const showingChildren = children.filter((item: any) => {
    onlyOneChild.value = item;
    return true;
  });

  if (showingChildren[0]?.meta?.showParent) {
    return false;
  }

  if (showingChildren.length === 1) {
    return true;
  }

  if (showingChildren.length === 0) {
    onlyOneChild.value = { ...parent, path: "", noShowingChildren: true };
    return true;
  }
  return false;
}

function resolvePath(routePath) {
  const httpReg = /^http(s?):\/\//;
  if (httpReg.test(routePath) || httpReg.test(props.basePath)) {
    return routePath || props.basePath;
  } else {
    return posix.resolve(props.basePath, routePath);
  }
}

const { menuCount, badgeLabel, activateBadge } = useMenuBadge(props);
const compactBadge = computed(
  () => isCollapse.value && !props.isNest && layout.value !== "horizontal"
);
</script>

<template>
  <SidebarLinkItem
    v-if="
      hasOneShowingChild(item.children, item) &&
      (!onlyOneChild.children || onlyOneChild.noShowingChildren)
    "
    :to="item"
    :aria-label="
      [
        transformI18n(onlyOneChild.meta.title),
        menuCount ? t(badgeLabel, { count: menuCount }) : null
      ]
        .filter(Boolean)
        .join(' ')
    "
  >
    <el-menu-item
      :index="resolvePath(onlyOneChild.path)"
      :class="{ 'submenu-title-noDropdown': !isNest }"
      :style="getNoDropdownStyle"
      v-bind="attrs"
    >
      <div
        v-if="toRaw(item.meta.icon)"
        class="sub-menu-icon"
        :style="getSubMenuIconStyle"
      >
        <component
          :is="
            menuIcon(
              toRaw(onlyOneChild.meta.icon) ||
                (item.meta && toRaw(item.meta.icon))
            )
          "
        />
      </div>
      <el-text
        v-if="
          (!item?.meta.icon &&
            isCollapse &&
            layout === 'vertical' &&
            item?.pathList?.length === 1) ||
          (!onlyOneChild.meta.icon &&
            isCollapse &&
            layout === 'mix' &&
            item?.pathList?.length === 2)
        "
        truncated
        class="w-full! px-3! min-w-[54px]! text-center! text-inherit!"
      >
        {{ transformI18n(onlyOneChild.meta.title) }}
      </el-text>

      <SidebarCountBadge
        v-if="compactBadge && menuCount"
        :count="menuCount"
        :label-key="badgeLabel"
        class="sidebar-count-compact"
        @activate="activateBadge"
      />

      <template #title>
        <div :style="getDivStyle">
          <ReText
            :tippyProps="{
              offset: [0, -10],
              theme: tooltipEffect
            }"
            class="w-full! text-inherit!"
          >
            {{ transformI18n(onlyOneChild.meta.title) }}
          </ReText>
          <SidebarExtraIcon :extraIcon="onlyOneChild.meta.extraIcon" />
          <SidebarCountBadge
            v-if="!compactBadge && menuCount"
            :count="menuCount"
            :label-key="badgeLabel"
            @activate="activateBadge"
          />
        </div>
      </template>
    </el-menu-item>
  </SidebarLinkItem>
  <el-sub-menu
    v-else
    ref="subMenu"
    class="sidebar-menu-group"
    :aria-label="transformI18n(item.meta.title)"
    teleported
    :index="resolvePath(item.path)"
    v-bind="expandCloseIcon"
  >
    <template #title>
      <div
        v-if="toRaw(item.meta.icon)"
        :style="getSubMenuIconStyle"
        class="sub-menu-icon"
      >
        <component :is="menuIcon(item.meta && toRaw(item.meta.icon))" />
      </div>
      <ReText
        v-if="!compactBadge || !item.meta.icon"
        :tippyProps="{ offset: [0, -10], theme: tooltipEffect }"
        :class="textClass"
      >
        {{ transformI18n(item.meta.title) }}
      </ReText>
      <SidebarExtraIcon v-if="!compactBadge" :extraIcon="item.meta.extraIcon" />
      <SidebarCountBadge
        v-if="menuCount"
        :count="menuCount"
        :label-key="badgeLabel"
        group
        class="sidebar-count-group"
        :class="{ 'sidebar-count-compact': compactBadge }"
        @activate="activateBadge"
      />
    </template>

    <sidebar-item
      v-for="child in item.children"
      :key="child.path"
      :is-nest="true"
      :item="child"
      :base-path="resolvePath(child.path)"
      :counts-by-path="countsByPath"
      :open-group="openGroup"
      class="nest-menu"
    />
  </el-sub-menu>
</template>

<style scoped>
.sidebar-count-compact {
  position: absolute;
  inset-block: 1px auto;
  inset-inline-end: 2px;
  margin: 0;
  transform: scale(0.8);
  transform-origin: top right;
}

.sidebar-menu-group.is-opened
  > :deep(.el-sub-menu__title .sidebar-count-group) {
  display: none;
}
</style>
