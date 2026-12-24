<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch } from "vue";
import echarts from "@/plugins/echarts";
const props = defineProps<{
  labels: string[];
  series: (number | null)[][];
  names: string[];
  colors: string[];
}>();
const host = ref<HTMLElement>();
let chart: ReturnType<typeof echarts.init> | undefined;
const observer = new ResizeObserver(() => chart?.resize());
function draw() {
  chart?.setOption(
    {
      animation: false,
      grid: { left: 8, right: 18, top: 14, bottom: 4, containLabel: true },
      tooltip: { trigger: "axis", renderMode: "richText", confine: true },
      xAxis: {
        type: "category",
        boundaryGap: false,
        data: props.labels,
        axisLabel: { color: "#8995a8", margin: 14, hideOverlap: true },
        axisTick: { show: false },
        axisLine: { show: false }
      },
      yAxis: {
        type: "value",
        minInterval: 1,
        axisLabel: { color: "#8995a8" },
        splitLine: {
          lineStyle: { type: "dashed", color: "rgba(139,152,173,.22)" }
        }
      },
      series: props.names.map((name, i) => ({
        name,
        type: "line",
        data: props.series[i],
        smooth: 0.34,
        smoothMonotone: "x",
        symbol: "circle",
        symbolSize: 7,
        showSymbol: false,
        lineStyle: { color: props.colors[i], width: 3 },
        itemStyle: { color: props.colors[i] },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: props.colors[i] + "50" },
            { offset: 1, color: props.colors[i] + "03" }
          ])
        }
      }))
    },
    true
  );
}
onMounted(() => {
  chart = echarts.init(host.value);
  observer.observe(host.value);
  draw();
});
watch(() => [props.labels, props.names, props.colors, props.series], draw);
onBeforeUnmount(() => {
  observer.disconnect();
  chart?.dispose();
});
</script>
<template>
  <div
    ref="host"
    class="trend"
    role="img"
    :aria-label="
      names
        .map(
          (n, i) =>
            n +
            ' ' +
            labels.map((day, k) => day + ' ' + (series[i][k] ?? '—')).join(', ')
        )
        .join(' / ')
    "
  />
</template>
<style scoped>
.trend {
  min-width: 0;
  height: 218px;
}
</style>
