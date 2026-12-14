<script setup lang="ts">
import { useI18n } from "vue-i18n";
defineProps<{ code: string; message: string }>();
const { t } = useI18n();
</script>
<template>
  <section class="status-page">
    <div class="artwork" aria-hidden="true"><slot /></div>
    <div>
      <h1>{{ code }}</h1>
      <p>{{ t(message) }}</p>
      <el-button type="primary" @click="$router.push('/')">{{
        t("pageStatus.back")
      }}</el-button>
    </div>
  </section>
</template>
<style scoped>
.status-page {
  display: flex;
  gap: clamp(24px, 5vw, 72px);
  align-items: center;
  justify-content: center;
  min-height: 70dvh;
  padding: 20px;
  color: var(--el-text-color-primary);
}

.artwork {
  width: min(38vw, 380px);
}

.artwork :deep(svg) {
  width: 100%;
  height: auto;
}

h1 {
  margin: 0;
  font-size: clamp(38px, 5vw, 60px);
  font-weight: 600;
  line-height: 1.1;
}

p {
  margin: 12px 0 24px;
  font-size: 17px;
  line-height: 1.6;
  color: var(--el-text-color-regular);
}

@media (width<=760px) {
  .status-page {
    flex-direction: column;
    text-align: center;
  }

  .artwork {
    width: min(75%, 280px);
  }
}
</style>
