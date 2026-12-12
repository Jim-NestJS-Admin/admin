<script setup lang="ts">
import { ref } from "vue";
import { formatValue } from "@/components/Crud/model.mjs";
import CrudPage from "@/components/Crud/CrudPage.vue";
import { generatedCrud } from "@/platform/generated-crud";
import { useTaskRefresh } from "./refresh";
const props = defineProps<{ planId?: string }>();
const list = ref<InstanceType<typeof CrudPage>>();
const { port } = generatedCrud("taskRun");
const original = port.list;
if (props.planId)
  port.list = (q, s) =>
    original({ ...q, equality: { ...q.equality, planId: props.planId } }, s);
useTaskRefresh(() => list.value?.refresh());
</script>
<template>
  <CrudPage ref="list" :port="port" page-key="task:run"
    ><template #cell-finishedAt="{ value }">{{
      formatValue(value, "datetime")
    }}</template></CrudPage
  >
</template>
