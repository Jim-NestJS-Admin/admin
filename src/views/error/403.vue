<script setup lang="ts">
import StatusPage from "./StatusPage.vue";
import noAccess from "@/assets/status/403.svg?component";

defineOptions({
  name: "403"
});
</script>
<template>
  <StatusPage code="403" message="pageStatus.denied"><noAccess /></StatusPage>
</template>
