<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useNav } from "@/layout/hooks/useNav";

const { t } = useI18n();
const { logout } = useNav();
</script>

<template>
  <el-result
    icon="info"
    :title="t('cms.tenantRequired')"
    :sub-title="t('cms.tenantGuide')"
  >
    <template #extra>
      <el-button type="primary" @click="logout">
        {{ t("cms.signInAgain") }}
      </el-button>
    </template>
  </el-result>
</template>
