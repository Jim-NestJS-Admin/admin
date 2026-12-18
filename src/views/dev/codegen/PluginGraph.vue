<script setup lang="ts">
import { computed, ref, onBeforeUnmount, watch, watchEffect } from "vue";
import { useI18n } from "vue-i18n";
import { useResizeObserver, useDark } from "@pureadmin/utils";
import { init, use, type ECharts } from "echarts/core";
import { GraphChart } from "echarts/charts";
import { SVGRenderer } from "echarts/renderers";
import type { components } from "@/api/schema";

type Plugin = components["schemas"]["PluginSummary"];
use([GraphChart, SVGRenderer]);
const { t } = useI18n();
const props = defineProps<{ modules: Plugin[]; shown: Plugin[] }>();
const selected = ref("");
const canvas = ref<HTMLDivElement>();
const { isDark: dark } = useDark();
let chart: ECharts | undefined;
const active = computed(
  () =>
    props.shown.find(m => m.id === selected.value) ??
    props.shown.find(m => m.requires.length || m.optional.length) ??
    props.shown[0]
);
const byId = computed(() => new Map(props.modules.map(m => [m.id, m])));
const enabled = (m: Plugin) =>
  ["enabled", "manual", "degraded"].includes(m.state);
const impact = computed(() => {
  const root = active.value;
  if (!root) return { stop: [], limited: [] };
  const stop = new Set([root.id]);
  let size = 0;
  while (size !== stop.size) {
    size = stop.size;
    for (const m of props.modules)
      if (enabled(m) && m.requires.some(d => stop.has(d))) stop.add(m.id);
  }
  const limited = props.modules
    .filter(
      m => enabled(m) && !stop.has(m.id) && m.optional.some(d => stop.has(d))
    )
    .map(m => m.id);
  stop.delete(root.id);
  return { stop: [...stop], limited };
});
const edges = computed(() => {
  const root = active.value;
  if (!root) return [];
  const links: { source: string; target: string; optional: boolean }[] = [];
  for (const m of props.modules)
    for (const k of ["requires", "optional"] as const)
      for (const d of m[k])
        if (m.id === root.id || d === root.id)
          links.push({ source: m.id, target: d, optional: k === "optional" });
  return links;
});
const ids = computed(() =>
  Array.from(new Set(edges.value.flatMap(e => [e.source, e.target])))
);
function draw() {
  const el = canvas.value;
  if (!el || !el.clientWidth || !active.value || !edges.value.length) return;
  if (!chart) chart = init(el, undefined, { renderer: "svg" });
  chart.resize();
  const color = (name: string) =>
    getComputedStyle(el)
      .getPropertyValue("--el-" + name)
      .trim();
  const main = active.value.id;
  const left = edges.value.filter(e => e.target === main).map(e => e.source);
  const right = edges.value.filter(e => e.source === main).map(e => e.target);
  const cols = [left, [main], right].filter(c => c.length);
  const height = el.clientHeight,
    width = el.clientWidth;
  // ECharts 将共线节点的纵坐标扩成上下各 1 像素，保持等比避免箭头和连线变形。
  const rows = Math.max(left.length, right.length);
  const inset = rows === 1 ? height / 2 - 1 : height / (2 * rows);
  const labelWidth = Math.min(148, Math.max(48, width / cols.length - 36));
  const data = cols.flatMap((column, i) =>
    column.map((id, j) => {
      const item = byId.value.get(id);
      const focus = id === main;
      return {
        id,
        name: item?.title ?? id,
        x: ((i + 0.5) * width) / cols.length,
        y: ((j + 0.5) * height) / column.length,
        symbol: "roundRect",
        symbolSize: [labelWidth, 34],
        itemStyle: {
          color: focus
            ? color("color-primary")
            : color(
                item && enabled(item) ? "fill-color" : "color-warning-light-9"
              )
        },
        label: {
          show: true,
          color: focus ? "#fff" : color("text-color-primary"),
          width: labelWidth - 8,
          overflow: "truncate"
        }
      };
    })
  );
  chart.setOption(
    {
      animation: false,
      series: [
        {
          type: "graph",
          layout: "none",
          silent: true,
          left: width / cols.length / 2,
          right: width / cols.length / 2,
          top: inset,
          bottom: inset,
          data,
          edgeSymbol: ["none", "arrow"],
          edgeSymbolSize: 6,
          links: edges.value.map(e => ({
            ...e,
            lineStyle: {
              color: color(e.optional ? "color-warning" : "color-primary"),
              type: e.optional ? "dashed" : "solid",
              width: 1.8,
              opacity: 1
            }
          }))
        }
      ]
    },
    true
  );
}
useResizeObserver(canvas, draw);
watch([active, edges, dark, canvas], draw, { flush: "post" });
watchEffect(() => {
  if (!edges.value.length && chart) {
    chart.dispose();
    chart = undefined;
  }
});
onBeforeUnmount(() => chart?.dispose());
</script>

<template>
  <section v-if="active" class="relations">
    <el-select
      :model-value="active.id"
      :aria-label="t('plugins.focus')"
      @update:model-value="selected = $event"
    >
      <el-option
        v-for="m in shown"
        :key="m.id"
        :label="m.title + ' · ' + m.id"
        :value="m.id"
      />
    </el-select>
    <template v-if="edges.length">
      <p>{{ t("plugins.legend") }}</p>
      <div
        ref="canvas"
        aria-hidden="true"
        :style="{ height: Math.max(118, ids.length * 48) + 'px' }"
      />
      <ul>
        <li v-for="edge in edges" :key="edge.source + '>' + edge.target">
          <span>{{ edge.source }}</span>
          <el-tag size="small" :type="edge.optional ? 'warning' : 'primary'">{{
            t(edge.optional ? "plugins.optional" : "plugins.requires")
          }}</el-tag>
          <span>→ {{ edge.target }}</span>
          <small>{{
            t("plugins." + (byId.get(edge.target)?.state ?? "missing"))
          }}</small>
        </li>
      </ul>
    </template>
    <el-empty v-else :image-size="65" :description="t('plugins.independent')" />
    <h3>{{ t("plugins.impact") }}</h3>
    <p v-if="!enabled(active)">{{ t("plugins." + active.state) }}</p>
    <template v-else>
      <p>
        {{ t("plugins.stop") }}
        <strong>{{ impact.stop.join(", ") || "—" }}</strong>
      </p>
      <p>
        {{ t("plugins.limited") }}
        <strong>{{ impact.limited.join(", ") || "—" }}</strong>
      </p>
    </template>
  </section>
</template>

<style scoped>
.relations {
  min-width: 0;
  font-size: 14px;
  color: var(--el-text-color-regular);
}

p {
  margin: 10px 0;
  line-height: 1.6;
}

ul {
  padding: 0;
  margin: 0;
}

li {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

small {
  margin-left: auto;
  color: var(--el-text-color-secondary);
}

h3 {
  margin: 20px 0 8px;
  font-size: 15px;
  color: var(--el-text-color-primary);
}
</style>
