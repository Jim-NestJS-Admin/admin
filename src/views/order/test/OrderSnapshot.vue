<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import CrudRecordDetails from "@/components/Crud/CrudRecordDetails.vue";
defineProps<{ record: Record<string, unknown> }>();
const { t } = useI18n();
const items = computed(() =>
  ["orderNo", "unitPrice", "qty"].map(field => ({
    field,
    label: t("businessRef." + field),
    wide: field === "orderNo"
  }))
);
</script>
<template>
  <CrudRecordDetails v-slot="{ item }" :items="items">{{
    record[item.field] ?? "—"
  }}</CrudRecordDetails>
</template>
