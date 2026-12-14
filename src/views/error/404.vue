<script setup lang="ts">
import StatusPage from "./StatusPage.vue";
import noExist from "@/assets/status/404.svg?component";

defineOptions({
  name: "404"
});
</script>
<template>
  <StatusPage code="404" message="pageStatus.missing"><noExist /></StatusPage>
</template>
