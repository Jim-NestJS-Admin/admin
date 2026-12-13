<script setup lang="ts">
import { transformI18n } from "@/plugins/i18n";
import { useRoute, useRouter } from "vue-router";
import { computed } from "vue";
import { usePermissionStoreHook } from "@/store/modules/permission";
import { getParentPaths, findRouteByPath } from "@/router/utils";

const route = useRoute();
const router = useRouter();
const menus = usePermissionStoreHook();
const levelList = computed(() => {
  const routes = menus.wholeMenus;
  const current = findRouteByPath(route.path, routes) ?? route.matched.at(-1);
  const parents = getParentPaths(route.path, routes)
    .filter(path => path !== "/")
    .map(path => findRouteByPath(path, routes));
  return [...parents, current].filter(item => item?.meta?.title);
});

function handleLink(item) {
  if (item.path !== route.path && item.name !== route.name)
    router.push(item.redirect || item.path);
}
</script>

<template>
  <el-breadcrumb class="leading-[50px]! select-none" separator="/">
    <transition-group name="breadcrumb">
      <el-breadcrumb-item
        v-for="item in levelList"
        :key="item.path"
        class="inline! items-stretch!"
      >
        <a @click.prevent="handleLink(item)">
          {{ transformI18n(item.meta.title) }}
        </a>
      </el-breadcrumb-item>
    </transition-group>
  </el-breadcrumb>
</template>
