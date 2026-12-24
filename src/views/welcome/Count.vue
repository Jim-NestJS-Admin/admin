<script setup lang="ts">
import { ref, watch, onBeforeUnmount } from "vue";
const props = defineProps<{ value?: number | null }>();
const count = ref<number | null>(null);
let frame = 0;
watch(
  () => props.value,
  value => {
    cancelAnimationFrame(frame);
    if (!value || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      count.value = value ?? null;
      return;
    }
    const start = performance.now();
    const step = (now: number) => {
      const ratio = Math.max(0, Math.min(1, (now - start) / 450));
      count.value = Math.round(value * (1 - (1 - ratio) ** 3));
      if (ratio < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  },
  { immediate: true }
);
onBeforeUnmount(() => cancelAnimationFrame(frame));
</script>
<template>{{ count == null ? "—" : count.toLocaleString() }}</template>
