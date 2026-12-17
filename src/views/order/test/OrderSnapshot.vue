<script setup lang="ts">
import { useUserStoreHook } from "@/store/modules/user";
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
const user = useUserStoreHook();
const { t, te, locale } = useI18n();
const definitions = Object.values(
  import.meta.glob<{
    source: string;
    title: string;
    labels: Record<string, string>;
  }>("../../*/*/review.document.json", { eager: true, import: "default" })
);
const definition = computed(() =>
  definitions.find(d => d.source === props.source)
);
function translate(name: string, fallback: string) {
  const key = "documents." + props.source?.replace("/", ".") + "." + name;
  return te(key) ? t(key) : fallback;
}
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
          ? translate(field, definition.value?.labels[field] ?? field)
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
    _reviewApplicant:
      i.applicantId === user.userId
        ? user.nickname || user.username
        : i.applicantId
          ? "#" + i.applicantId
          : undefined,
    _reviewOrganization: i.orgId ? "#" + i.orgId : undefined
  };
});
</script>
<template>
  <BusinessDocument
    :title="
      supplier
        ? t('supplierReview.source')
        : generic
          ? translate('title', definition?.title ?? String(source))
          : t('businessRef.order_test')
    "
    :record="snapshot"
    :number-field="supplier || generic ? undefined : 'orderNo'"
    :fields="details"
  />
</template>
