<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import CrudRecordDetails from "@/components/Crud/CrudRecordDetails.vue";
const props = defineProps<{
  supplier?: boolean;
  record: Record<string, unknown>;
}>();
const { t } = useI18n();
const items = computed(() =>
  (props.supplier ? ["name"] : ["orderNo", "unitPrice", "qty"]).map(field => ({
    field,
    label: props.supplier
      ? t("supplierReview.name")
      : t("businessRef." + field),
    wide: props.supplier || field === "orderNo"
  }))
);
</script>
<template>
  <CrudRecordDetails v-slot="{ item }" :items="items">{{
    record[item.field] ?? "—"
  }}</CrudRecordDetails>
</template>
