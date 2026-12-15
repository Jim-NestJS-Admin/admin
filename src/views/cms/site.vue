<script setup lang="ts">
import { useI18n } from "vue-i18n";
import CrudPage from "@/components/Crud/CrudPage.vue";
import { defaultCell } from "@/components/Crud/model.mjs";
import type { CrudCell, CrudRecord } from "@/components/Crud/types";
import { generatedCrud } from "@/platform/generated-crud";
import TimeZoneSelect from "@/views/system/code-rule/TimeZoneSelect.vue";
import { provideTimeZoneDirectory } from "@/views/system/code-rule/time-zone-directory";
import LanguagePicker from "./LanguagePicker.vue";
import { defaultLanguage, useCmsPort } from "./catalog";
defineOptions({ name: "CmsSite" });
const { t } = useI18n();
provideTimeZoneDirectory("cmsSiteTimeZones");
const generated = generatedCrud("cmsSite");
const port = useCmsPort(generated.port, "site", values => {
  const errors: Record<string, string[]> = {};
  if (Array.isArray(values.locales) && !values.locales.length)
    errors.locales = ["cms.required"];
  if (Array.isArray(values.domains) && !values.domains.length)
    errors.domains = ["cms.domainRequired"];
  return errors;
});
function cell(row: CrudRecord, field: string): CrudCell {
  const result = defaultCell(row, field) as CrudCell;
  if (
    ["visible", "readonly"].includes(result.state) &&
    Array.isArray(result.display)
  )
    return { ...result, display: result.display.join(", ") };
  return result;
}
function selectLanguages(values: CrudRecord, selection: unknown) {
  const locales = Array.isArray(selection) ? selection : [];
  values.locales = locales;
  values.defaultLocale = defaultLanguage(locales, values.defaultLocale);
}
function supported(values: CrudRecord, record?: CrudRecord): string[] {
  const locales = values.locales ?? record?.locales;
  return Array.isArray(locales) ? locales : [];
}
</script>
<template>
  <CrudPage
    :port="port"
    :permissions="generated.permissions"
    page-key="cms:site"
    :cell="cell"
    :add-defaults="{
      domains: [],
      locales: [],
      timezone: 'UTC',
      fallbackToDefault: false
    }"
  >
    <template #form-code="{ values, disabled }"
      ><el-input
        :model-value="values.code as string"
        :disabled="disabled"
        :placeholder="t('cms.siteHint')"
        maxlength="32"
        @update:model-value="values.code = $event"
    /></template>
    <template #form-domains="{ values, disabled }">
      <el-select
        :model-value="values.domains as string[]"
        multiple
        filterable
        allow-create
        default-first-option
        :reserve-keyword="false"
        :disabled="disabled"
        :aria-label="t('cms.site.domains')"
        :placeholder="t('cms.domainHint')"
        @update:model-value="
          values.domains = ($event as string[]).map(d => d.trim().toLowerCase())
        "
      />
    </template>
    <template #form-locales="{ values, disabled }">
      <LanguagePicker
        :model-value="values.locales"
        multiple
        :disabled="disabled"
        @update:model-value="selectLanguages(values, $event)"
      />
    </template>
    <template #form-defaultLocale="{ values, record, disabled }">
      <el-select
        v-model="values.defaultLocale"
        :disabled="disabled || !supported(values, record).length"
        :placeholder="
          t(
            supported(values, record).length
              ? 'crud.chooseValue'
              : 'cms.chooseFirst'
          )
        "
        :aria-label="t('cms.site.defaultLocale')"
      >
        <el-option
          v-for="code in supported(values, record)"
          :key="code"
          :value="code"
        />
      </el-select>
    </template>
    <template #form-timezone="{ values, disabled }">
      <TimeZoneSelect
        :model-value="values.timezone as string"
        :disabled="disabled"
        @update:model-value="values.timezone = $event"
      />
    </template>
  </CrudPage>
</template>
