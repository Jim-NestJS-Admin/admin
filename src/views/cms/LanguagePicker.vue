<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { onSessionReset } from "@/platform/lifecycle";
import { loadLanguages, possibleFallbacks, type Language } from "./catalog";
import { hasPerms } from "@/utils/auth";
import { permission } from "@/platform/system/resources";
type Selection = string | string[] | undefined;
const props = defineProps<{
  multiple?: boolean;
  current?: unknown;
  disabled?: boolean;
  modelValue: unknown;
}>();
const emit = defineEmits<{
  "update:modelValue": [value: string | string[] | null];
}>();
const { t, locale } = useI18n();
const options = ref<Language[]>([]);
const loading = ref(false),
  failed = ref(false);
const choices = computed(() => {
  if (!props.multiple) return possibleFallbacks(options.value, props.current);
  if (!hasPerms(permission("cmsLocaleAdd"))) return options.value;
  const names = new Intl.DisplayNames([locale.value], { type: "language" });
  const codes = [
    "en-AU",
    "en-SG",
    "zh-CN",
    "zh-TW",
    "zh-HK",
    "en",
    "en-US",
    "en-GB",
    "ms-MY",
    "id-ID",
    "ja-JP",
    "ko-KR",
    "fr-FR",
    "es-ES",
    "de-DE",
    "th-TH",
    "vi-VN"
  ];
  return [
    ...options.value,
    ...codes
      .filter(code => !options.value.some(o => o.code === code))
      .map(code => ({ code, label: names.of(code) + " (" + code + ")" }))
  ];
});
let request: AbortController | undefined;
function reset() {
  request?.abort();
  options.value = [];
  loading.value = false;
  failed.value = false;
}
async function load() {
  reset();
  const active = (request = new AbortController());
  loading.value = true;
  try {
    const data = await loadLanguages(active.signal);
    if (!active.signal.aborted) options.value = data;
  } catch {
    if (!active.signal.aborted) failed.value = true;
  } finally {
    if (!active.signal.aborted) loading.value = false;
  }
}
const stop = onSessionReset(reset);
onMounted(load);
onBeforeUnmount(() => {
  stop();
  reset();
});
</script>
<template>
  <div v-if="failed" role="alert">
    {{ t("cms.loadError") }}
    <el-button link type="primary" @click="load">{{
      t("cms.retry")
    }}</el-button>
  </div>
  <el-select
    v-else
    :model-value="modelValue as Selection"
    :multiple="multiple"
    :loading="loading"
    :disabled="disabled || loading || !choices.length"
    :aria-label="t(multiple ? 'cms.site.locales' : 'cms.locale.fallback')"
    :placeholder="
      multiple
        ? t(!loading && !choices.length ? 'cms.empty' : 'crud.chooseValue')
        : t('cms.noFallback')
    "
    filterable
    clearable
    :value-on-clear="null"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <el-option
      v-for="item in choices"
      :key="item.code"
      :label="item.label"
      :value="item.code"
    />
  </el-select>
</template>
