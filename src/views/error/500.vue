<script setup lang="ts">
import StatusPage from "./StatusPage.vue";
import noServer from "@/assets/status/500.svg?component";

defineOptions({
  name: "500"
});
</script>
<template>
  <StatusPage code="500" message="pageStatus.error"><noServer /></StatusPage>
</template>
