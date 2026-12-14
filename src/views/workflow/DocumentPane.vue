<script setup lang="ts">
import { useId } from "vue";
import { useI18n } from "vue-i18n";
import Back from "~icons/ri/arrow-left-line";
defineOptions({ inheritAttrs: false });
defineProps<{ beforeClose: () => void }>();
const titleId = useId();
const { t } = useI18n();
</script>
<template>
  <section class="document-pane" :aria-labelledby="titleId">
    <header>
      <el-button
        text
        circle
        :icon="Back"
        :aria-label="t('crud.close')"
        @click="beforeClose()"
      />
      <slot name="header" :title-id="titleId" title-class="pane-title" />
    </header>
    <slot />
    <footer v-if="$slots.footer"><slot name="footer" /></footer>
  </section>
</template>
<style scoped>
.document-pane {
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100%;
  padding: 0 clamp(12px, 2vw, 26px);
  overflow: hidden;
  background: var(--el-bg-color);
}

header {
  display: flex;
  gap: 8px;
  align-items: center;
  min-height: 60px;
  padding: 10px 0;
}

footer {
  padding: 12px 0;
  border-top: 1px solid var(--el-border-color-lighter);
}
</style>
