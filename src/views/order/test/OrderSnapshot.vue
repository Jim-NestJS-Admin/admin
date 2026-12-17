<script setup lang="ts">
import { reviewDisplay } from "@/components/Crud/document-values.mjs";
import { useDocumentLabels } from "../../workflow/document-labels";
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import BusinessDocument from "@/components/Crud/BusinessDocument.vue";
import type { CrudRecord } from "@/components/Crud/types";
const props = defineProps<{
  source?: string;
  supplier?: boolean;
  record: CrudRecord;
  fields?: string[];
  instance?: CrudRecord;
}>();
const { t, locale } = useI18n();
const label = useDocumentLabels();
const generic = computed(
  () =>
    !!props.source &&
    !["purchasing/supplier", "order/test"].includes(props.source)
);
const details = computed(() => {
  const keys = props.supplier
    ? ["name"]
    : generic.value
      ? (props.fields ??
        Object.keys(props.record).filter(k => !k.startsWith("_")))
      : ["unitPrice", "qty"];
  return keys
    .map(field => ({
      field,
      label: props.supplier
        ? t("supplierReview.name")
        : generic.value
          ? label(props.source, field)
          : t("businessRef." + field)
    }))
    .concat(
      props.instance
        ? [
            { field: "_reviewSubmitted", label: t("businessDoc.submitted") },
            { field: "_reviewApplicant", label: t("businessDoc.applicant") },
            { field: "_reviewOrganization", label: t("businessDoc.org") }
          ]
        : []
    );
});
const snapshot = computed(() => {
  const i = props.instance;
  if (!i) return props.record;
  return {
    ...props.record,
    _reviewSubmitted: i.createdAt
      ? new Date(String(i.createdAt)).toLocaleString(locale.value)
      : undefined,
    _reviewApplicant: reviewDisplay(i, "applicantId"),
    _reviewOrganization: reviewDisplay(i, "orgId")
  };
});
</script>
<template>
  <BusinessDocument
    :title="
      supplier
        ? t('supplierReview.source')
        : generic
          ? label(source)
          : t('businessRef.order_test')
    "
    :record="snapshot"
    :number-field="supplier || generic ? undefined : 'orderNo'"
    :fields="details"
  />
</template>
