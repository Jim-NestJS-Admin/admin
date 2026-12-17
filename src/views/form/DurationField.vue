<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import type { Field } from "./model";
type Period = {
  start: string;
  end: string;
  automatic: number;
  total: number;
  adjusted?: number;
  reason?: string;
};
const props = defineProps<{
  mode: NonNullable<Field["duration"]>["mode"];
  adjustable?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  modelValue?: unknown;
}>();
const emit = defineEmits<{ "update:modelValue": [value: Period | null] }>();
const { t } = useI18n();
const period = computed(() =>
  props.modelValue &&
  typeof props.modelValue === "object" &&
  "start" in props.modelValue
    ? (props.modelValue as Period)
    : undefined
);
const hourly = computed(() => props.mode === "hours");
const unit = computed(() => t(hourly.value ? "duration.hour" : "duration.day"));
const sides = ["start", "end"] as const;
function select(side: "start" | "end", next: string | null) {
  const start = (side === "start" ? next : period.value?.start) ?? "";
  const end = (side === "end" ? next : period.value?.end) ?? "";
  if (!start && !end) {
    emit("update:modelValue", null);
    return;
  }
  if (!start || !end || start > end) {
    emit("update:modelValue", { start, end, automatic: 0, total: 0 });
    return;
  }
  const parse = (v: string) =>
    Date.parse(hourly.value ? v.replace(" ", "T") + ":00Z" : v + "T00:00Z");
  const a = parse(start),
    b = parse(end);
  const days = (b - a) / 86400000 + 1;
  let automatic = hourly.value ? Math.round((b - a) / 36000) / 100 : days;
  if (props.mode === "weekdays") {
    automatic = Math.floor(days / 7) * 5;
    const day = (new Date(a).getUTCDay() + 6) % 7;
    for (let i = 0; i < days % 7; i++) if ((day + i) % 7 < 5) automatic++;
  }
  emit("update:modelValue", { start, end, automatic, total: automatic });
}
function change(n?: number, reason = period.value?.reason ?? "") {
  const p = period.value;
  if (!p) return;
  const { start, end, automatic } = p;
  if (n === undefined || n == null || n === automatic)
    emit("update:modelValue", { start, end, automatic, total: automatic });
  else
    emit("update:modelValue", {
      start,
      end,
      automatic,
      adjusted: n,
      reason,
      total: n
    });
}
</script>
<template>
  <div class="period-field">
    <div v-if="readonly">
      {{ period ? period.start + " — " + period.end : "—" }}
    </div>
    <div v-else class="period-dates">
      <label v-for="side in sides" :key="side + mode"
        >{{ t("duration." + side) }}
        <el-date-picker
          :type="hourly ? 'datetime' : 'date'"
          :disabled="disabled"
          :model-value="period?.[side] || null"
          :value-format="hourly ? 'YYYY-MM-DD HH:mm' : 'YYYY-MM-DD'"
          :format="hourly ? 'YYYY-MM-DD HH:mm' : 'YYYY-MM-DD'"
          time-format="HH:mm"
          :placeholder="t('duration.' + side)"
          @update:model-value="select(side, $event)"
        />
      </label>
    </div>
    <div class="period-note">{{ t("duration." + mode) }}</div>
    <template v-if="period?.start && period.end">
      <div
        v-if="period.start > period.end || (hourly && period.automatic <= 0)"
        role="alert"
      >
        {{ t("duration.invalid") }}
      </div>
      <div v-else class="period-values" aria-live="polite">
        <span>{{ t("duration.auto") }} {{ period.automatic }} {{ unit }}</span>
        <strong>{{ t("duration.total") }} {{ period.total }} {{ unit }}</strong>
        <el-button
          v-if="!readonly && period.adjusted != null"
          link
          type="primary"
          :disabled="disabled"
          @click="change()"
          >{{ t("duration.reset") }}</el-button
        >
      </div>
      <template
        v-if="
          !readonly &&
          adjustable &&
          period.start <= period.end &&
          (!hourly || period.automatic > 0)
        "
      >
        <label class="period-adjust"
          >{{ t("duration.adjust") }}
          <el-input-number
            :aria-label="t('duration.adjust')"
            :model-value="period.total"
            :disabled="disabled"
            :min="hourly ? 0.01 : 0.5"
            :step="0.5"
            :step-strictly="!hourly"
            :precision="hourly ? 2 : 1"
            controls-position="right"
            @update:model-value="change($event)"
          >
            <template #suffix>{{ unit }}</template></el-input-number
          >
        </label>
        <label v-if="period.adjusted != null" class="period-reason"
          >{{ t("duration.reasonLabel") }} *
          <el-input
            :aria-label="t('duration.reason')"
            :model-value="period.reason"
            :placeholder="t('duration.reason')"
            :disabled="disabled"
            maxlength="300"
            @update:model-value="change(period?.adjusted, $event)"
          />
        </label>
      </template>
      <span v-else-if="period.reason"
        >{{ t("duration.reasonLabel") }} · {{ period.reason }}</span
      >
    </template>
  </div>
</template>
<style scoped>
.period-field {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
  width: 100%;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.period-adjust {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 12px;
  align-items: center;
}

.period-reason {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.period-dates {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr));
  gap: 8px;
}

.period-dates label {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.period-field :deep(.el-date-editor) {
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
}

.period-values {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  align-items: center;
}

.period-values strong {
  color: var(--el-color-primary);
}

.period-note {
  font-size: 13px;
  color: var(--el-text-color-secondary);
}
</style>
