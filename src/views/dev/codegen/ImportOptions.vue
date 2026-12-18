<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import type { SpecDraft } from "./spec";
const { t } = useI18n();
const props = defineProps<{ draft: SpecDraft }>();
const details = defineModel<string[]>("details");
const candidates = (fields: SpecDraft["fields"]) =>
  fields.filter(
    f =>
      f.property &&
      !f.declaredPerm &&
      ["string", "text", "boolean", "int"].includes(f.type)
  );
const model = defineModel<string[]>();
const selected = computed({
  get: () => model.value ?? [],
  set: (keys: string[]) => {
    model.value = keys.length ? keys : undefined;
  }
});
</script>
<template>
  <el-form-item :label="t('importSheet.columns')">
    <el-select
      v-model="selected"
      multiple
      clearable
      filterable
      :placeholder="t('importSheet.off')"
    >
      <el-option
        v-for="field in candidates(props.draft.fields)"
        :key="field.key"
        :value="field.property"
        :label="field.label + ' · ' + field.property"
      />
    </el-select>
  </el-form-item>
  <el-form-item
    v-if="
      draft.template === 'masterDetail' && selected.length && draft.children[0]
    "
    :label="t('importSheet.details')"
    required
  >
    <el-select
      v-model="details"
      multiple
      clearable
      filterable
      :placeholder="t('importSheet.details')"
    >
      <el-option
        v-for="field in candidates(draft.children[0].fields)"
        :key="field.key"
        :value="field.property"
        :label="field.label + ' · ' + field.property"
      />
    </el-select>
    <small>{{ t("importSheet.groupHint") }}</small>
  </el-form-item>
</template>
