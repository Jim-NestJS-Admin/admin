<script setup lang="ts">
import { computed } from "vue";
const props = defineProps<{ values: number[] }>();
const points = computed(() => {
  const list =
    props.values.length === 1
      ? [...props.values, ...props.values]
      : props.values;
  const min = Math.min(...list, 0),
    max = Math.max(...list, 1);
  return list
    .map((v, i) =>
      [(i * 100) / (list.length - 1), 35 - ((v - min) * 30) / (max - min)].join(
        ","
      )
    )
    .join(" ");
});
</script>
<template>
  <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
    <polygon
      :points="'0,40 ' + points + ' 100,40'"
      fill="currentColor"
      opacity=".1"
    />
    <polyline
      :points="points"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      stroke-linejoin="round"
      vector-effect="non-scaling-stroke"
    />
  </svg>
</template>
