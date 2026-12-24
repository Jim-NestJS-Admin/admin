<script setup lang="ts">
import SearchIcon from "~icons/lucide/search";
import { useBoolean } from "../../hooks/useBoolean";
import SearchModal from "./components/SearchModal.vue";

import { useI18n } from "vue-i18n";
import { useEventListener } from "@vueuse/core";
const props = defineProps<{ sidebar?: boolean; compact?: boolean }>();
const { t } = useI18n();
const { bool: show, toggle } = useBoolean();
function handleSearch() {
  toggle();
}
useEventListener(window, "keydown", e => {
  if (
    !props.sidebar ||
    e.defaultPrevented ||
    e.repeat ||
    (!e.ctrlKey && !e.metaKey) ||
    e.key.toLowerCase() !== "k"
  )
    return;
  e.preventDefault();
  if (!show.value) handleSearch();
});
</script>

<template>
  <div>
    <button
      v-if="sidebar"
      type="button"
      class="side-search"
      :class="{ compact }"
      :aria-label="t('sidebarLinks.search')"
      :title="t('sidebarLinks.search')"
      @click="handleSearch"
    >
      <SearchIcon /><template v-if="!compact"
        >{{ t("sidebarLinks.search") }}<kbd>Ctrl K</kbd></template
      >
    </button>
    <div
      v-else
      class="search-container w-[40px] h-[48px] flex-c cursor-pointer navbar-bg-hover"
      @click="handleSearch"
    >
      <IconifyIconOffline icon="ri/search-line" />
    </div>
    <SearchModal v-model:value="show" />
  </div>
</template>

<style scoped>
.side-search {
  display: flex;
  gap: 8px;
  align-items: center;
  width: calc(100% - 24px);
  height: 34px;
  padding: 0 10px;
  margin: 4px 12px 14px;
  font-size: 13px;
  color: var(--pure-theme-menu-text);
  cursor: pointer;
  background: color-mix(in srgb, currentcolor 4%, transparent);
  border: 1px solid color-mix(in srgb, currentcolor 16%, transparent);
  border-radius: 7px;
}

.side-search:hover,
.side-search:focus-visible {
  border-color: var(--el-color-primary);
}

.side-search svg {
  font-size: 16px;
}

.side-search kbd {
  padding: 1px 4px;
  margin-left: auto;
  font: 11px/16px system-ui;
  border: 1px solid color-mix(in srgb, currentcolor 26%, transparent);
  border-radius: 4px;
  opacity: 0.75;
}

.compact {
  justify-content: center;
  width: 100%;
  margin: 6px 0;
  border: 0;
}
</style>
