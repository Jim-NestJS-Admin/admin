<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import { useRequestScope, type Document } from "./model";
import ReviewTrail from "./ReviewTrail.vue";
import OrderSnapshot from "../order/test/OrderSnapshot.vue";

const props = defineProps<{ id: string }>();
defineEmits<{ inspect: [tab: "progress" | "records"] }>();
const { t } = useI18n();
const { busy, error, run } = useRequestScope();
const doc = ref<Document>();
async function load() {
  await run(async signal => {
    const { data } = await api.workflowInstanceDocument(
      { body: { id: props.id } },
      { signal }
    );
    if (!signal.aborted) doc.value = data;
  });
}
void load();
</script>
<template>
  <el-skeleton v-if="busy" :rows="3" animated />
  <template v-else-if="doc?.businessSnapshot">
    <OrderSnapshot
      :source="doc.instance.businessType"
      :supplier="doc.instance.businessType === 'purchasing/supplier'"
      :record="doc.businessSnapshot"
      :instance="doc.instance"
    />
    <ReviewTrail
      :doc="doc"
      @records="$emit('inspect', 'records')"
      @progress="$emit('inspect', 'progress')"
    />
  </template>
  <el-alert
    v-else
    type="info"
    :closable="false"
    :title="t('businessDoc.unavailable')"
  >
    <el-button v-if="error" link @click="load">{{
      t("workflow.retry")
    }}</el-button>
  </el-alert>
</template>
