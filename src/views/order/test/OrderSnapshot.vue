<script setup lang="ts">
import {
  reviewDisplay,
  reviewRows
} from "@/components/Crud/document-values.mjs";
import {
  useDocumentLabels,
  reviewLineDefinition
} from "../../workflow/document-labels";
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
const lines = computed(() => reviewLineDefinition(props.source));
const columns = computed(() => {
  const l = lines.value;
  if (!l) return [];
  return [
    ...l.columns.map(c => ({
      field: c.field,
      label: label(props.source, "lines." + c.field),
      kind: c.type === "money" ? ("money" as const) : undefined,
      sum: c.field === l.quantity
    })),
    ...(l.quantity
      ? [
          {
            field: "lineAmount",
            label: t("businessDoc.lineAmount"),
            kind: "money" as const,
            sum: true
          }
        ]
      : [])
  ];
});
const details = computed(() => {
  const keys = props.supplier
    ? ["name"]
    : generic.value
      ? (props.fields ??
        Object.keys(props.record).filter(k => !k.startsWith("_")))
      : ["unitPrice", "qty"];
  return keys
    .filter(k => !lines.value || k !== "reviewTotal")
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
    :amount="
      lines?.quantity
        ? {
            field: 'reviewTotal',
            label: t('businessDoc.fields.reviewTotal'),
            kind: 'money'
          }
        : undefined
    "
    :lines="reviewRows(record, lines, !!instance)"
    :line-title="lines ? label(source, 'lines.title') : undefined"
    :columns="columns"
  />
</template>
