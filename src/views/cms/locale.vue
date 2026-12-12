<script setup lang="ts">
import { useI18n } from "vue-i18n";
import CrudPage from "@/components/Crud/CrudPage.vue";
import { generatedCrud } from "@/platform/generated-crud";
import { languageTag, useCmsPort } from "./catalog";
import LanguagePicker from "./LanguagePicker.vue";
defineOptions({ name: "CmsLocale" });
const { t } = useI18n();
const generated = generatedCrud("cmsLocale");
const port = useCmsPort(generated.port, "locale", (values, { mode }) => {
  const errors: Record<string, string[]> = {};
  if (mode === "add" && values.code && !languageTag(values.code))
    errors.code = ["cms.tagError"];
  return errors;
});
</script>
<template>
  <CrudPage
    :port="port"
    :permissions="generated.permissions"
    page-key="cms:locale"
  >
    <template #form-code="{ values, disabled }"
      ><el-input
        :model-value="values.code as string"
        :disabled="disabled"
        :placeholder="t('cms.tagHint')"
        maxlength="64"
        @update:model-value="values.code = $event"
    /></template>
    <template #form-fallback="{ values, record, disabled }">
      <LanguagePicker
        v-model="values.fallback"
        :disabled="disabled"
        :current="values.code ?? record?.code"
      />
    </template>
  </CrudPage>
</template>
