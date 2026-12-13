<script setup lang="ts">
import { ref } from "vue";
import SidebarItem from "@/layout/components/lay-sidebar/components/SidebarItem.vue";
import { useAppStoreHook } from "@/store/modules/app";
import ListIcon from "~icons/ri/list-check";
const app = useAppStoreHook();
document.documentElement.dataset.theme = "light";
const menu = ref();
const pending = ref(5),
  unread = ref(3);
const tree = {
  path: "/tasks",
  meta: { title: "任务中心", icon: ListIcon },
  children: [
    {
      path: "/workflow",
      meta: { title: "表单与流程" },
      children: [
        {
          path: "/workflow/instance",
          meta: { title: "审批工作台", showParent: true }
        }
      ]
    },
    { path: "/notify/message", meta: { title: "站内消息" } },
    { path: "/other", meta: { title: "其他入口" } }
  ]
};
function toggleTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.classList.toggle("dark") ? "default" : "light";
}
</script>
<template>
  <div
    class="app-wrapper"
    :class="app.sidebar.opened ? 'openSidebar' : 'hideSidebar'"
  >
    <div class="sidebar-container no-logo">
      <el-menu
        ref="menu"
        unique-opened
        :default-active="$route.path"
        :collapse="!app.sidebar.opened"
        :collapse-transition="false"
        class="outer-most select-none"
      >
        <SidebarItem
          :item="tree"
          :base-path="tree.path"
          :counts-by-path="{
            '/workflow/instance': pending,
            '/notify/message': unread
          }"
          :open-group="path => menu.open(path)"
          class="outer-most select-none"
        />
      </el-menu>
    </div>
    <main style="margin-left: 240px; padding: 24px">
      <p>
        合成待办 · 当前路由 <output>{{ $route.fullPath }}</output>
      </p>
      <el-button
        @click="
          pending = 5;
          unread = 3;
        "
        >混合 8</el-button
      >
      <el-button
        @click="
          pending = 108;
          unread = 0;
        "
        >待办 108</el-button
      >
      <el-button
        @click="
          pending = 0;
          unread = 0;
        "
        >归零</el-button
      >
      <el-button @click="app.sidebar.opened = !app.sidebar.opened"
        >切换侧栏</el-button
      >
      <el-button @click="toggleTheme">切换主题</el-button>
    </main>
  </div>
</template>
