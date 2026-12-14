<script setup lang="ts">
import { useElementSize } from "@vueuse/core";
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { defaultRule, type Rule } from "./rule";
const { t, locale } = useI18n();
const props = defineProps<{
  modelValue?: Rule;
  disabled?: boolean;
  minSeconds?: number;
}>();
const emit = defineEmits<{
  "update:modelValue": [value: Rule];
  valid: [ok: boolean];
}>();
const picker = ref<HTMLElement>();
const { width } = useElementSize(picker);
const compact = computed(() => width.value < 500);
const modes = [
  "once",
  "interval",
  "daily",
  "weekly",
  "monthly",
  "cron"
] as const;
const units = ["second", "minute", "hour", "day"];
const zoneList = Array.from(
  new Set([
    "Asia/Shanghai",
    "UTC",
    "Asia/Singapore",
    "Europe/London",
    "America/New_York",
    ...(Intl.supportedValuesOf?.("timeZone") ?? [])
  ])
);
const state = ref<Rule>(
  props.modelValue ? structuredCloneSafe(props.modelValue) : defaultRule()
);
function structuredCloneSafe(rule: Rule): Rule {
  return JSON.parse(JSON.stringify(rule));
}
const ending = ref(
  state.value.limit ? "limit" : state.value.end ? "end" : "never"
);
const result = ref<components["schemas"]["SchedulePreview"]>();
const error = ref("");
const weekly = computed(() => state.value.mode === "weekly");
const monthly = computed(() => state.value.mode === "monthly");
const calendar = computed(
  () => weekly.value || monthly.value || state.value.mode === "daily"
);
const modeChoices = computed(() =>
  modes.map(value => ({ label: t("scheduler." + value), value }))
);
function modeChanged() {
  state.value.afterFinish = false;
  state.value.step = 1;
  if (state.value.mode === "interval") {
    state.value.step = 30;
    state.value.unit = "minute";
  }
  if (state.value.mode === "once") {
    changeEnd("never");
    if (!props.modelValue?.start || state.value.start < defaultRule().start)
      state.value.start = defaultRule().start;
  }
  if (monthly.value && state.value.ordinal)
    state.value.weekdays = [state.value.weekdays[0] ?? 1];
}
function addTime() {
  const existing = new Set(state.value.times);
  const next = Array.from(
    { length: 24 },
    (_, i) => String((i + 12) % 24).padStart(2, "0") + ":00"
  ).find(time => !existing.has(time));
  if (next) state.value.times.push(next);
}
function changeEnd(v: string) {
  ending.value = v;
  state.value.limit = v === "limit" ? 10 : undefined;
  state.value.end = v === "end" ? state.value.start : undefined;
}
function date(value: string) {
  return new Intl.DateTimeFormat(locale.value, {
    timeZone: state.value.zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    weekday: "short"
  }).format(new Date(value));
}
watch(
  () => props.modelValue,
  r => {
    if (r && JSON.stringify(r) !== JSON.stringify(state.value)) {
      state.value = structuredCloneSafe(r);
      ending.value = r.limit ? "limit" : r.end ? "end" : "never";
    }
  },
  { deep: true }
);
watch(
  [state, () => props.minSeconds],
  (_, __, cleanup) => {
    const rule = structuredCloneSafe(state.value);
    if (!props.disabled) emit("update:modelValue", rule);
    emit("valid", false);
    result.value = undefined;
    error.value = "";
    const c = new AbortController();
    const timer = setTimeout(async () => {
      try {
        if (
          rule.mode === "interval" &&
          rule.step *
            { second: 1, minute: 60, hour: 3600, day: 86400 }[rule.unit] <
            (props.minSeconds ?? 10)
        )
          throw Error(t("scheduler.min", { n: props.minSeconds ?? 10 }));
        if (
          (ending.value === "end" && !rule.end) ||
          (ending.value === "limit" && !rule.limit)
        )
          throw Error(t("scheduler.invalid"));
        const data = (
          await api.taskPlanPreview({ body: rule }, { signal: c.signal })
        ).data;
        if (c.signal.aborted) return;
        result.value = data;
        emit("valid", data.dates.length > 0);
      } catch (e) {
        if (!c.signal.aborted)
          error.value = e instanceof Error ? e.message : t("scheduler.invalid");
      }
    }, 260);
    cleanup(() => {
      clearTimeout(timer);
      c.abort();
    });
  },
  { immediate: true, deep: true }
);
</script>
<template>
  <div ref="picker" class="schedule-picker" :inert="disabled">
    <el-form-item :label="t('scheduler.frequency')">
      <el-select v-if="compact" v-model="state.mode" @change="modeChanged">
        <el-option
          v-for="mode in modeChoices"
          :key="mode.value"
          :label="mode.label"
          :value="mode.value"
        />
      </el-select>
      <el-segmented
        v-else
        v-model="state.mode"
        :options="modeChoices"
        @change="modeChanged"
      />
    </el-form-item>
    <el-form-item
      v-if="calendar || state.mode === 'interval'"
      :label="t('scheduler.every')"
    >
      <el-input-number
        v-model="state.step"
        :min="1"
        :max="9999"
        :value-on-clear="1"
        controls-position="right"
      />
      <el-select
        v-if="state.mode === 'interval'"
        v-model="state.unit"
        class="unit"
        ><el-option
          v-for="u in units"
          :key="u"
          :value="u"
          :label="t('scheduler.' + u)"
      /></el-select>
      <span v-else>{{
        t("scheduler." + (weekly ? "week" : monthly ? "month" : "day"))
      }}</span>
    </el-form-item>
    <el-form-item v-if="state.mode === 'interval'">
      <el-radio-group v-model="state.afterFinish"
        ><el-radio :value="false">{{ t("scheduler.fixed") }}</el-radio
        ><el-radio :value="true">{{
          t("scheduler.finish")
        }}</el-radio></el-radio-group
      >
    </el-form-item>
    <el-form-item v-if="weekly" :label="t('scheduler.onDays')">
      <el-checkbox-group
        v-if="compact"
        v-model="state.weekdays"
        class="weekdays"
      >
        <el-checkbox v-for="n in 7" :key="n" :value="n">{{
          t("scheduler.d" + n)
        }}</el-checkbox>
      </el-checkbox-group>
      <el-checkbox-group v-else v-model="state.weekdays"
        ><el-checkbox-button v-for="n in 7" :key="n" :value="n">{{
          t("scheduler.d" + n)
        }}</el-checkbox-button></el-checkbox-group
      >
    </el-form-item>
    <el-form-item v-if="monthly" :label="t('scheduler.onDays')">
      <el-select
        v-model="state.ordinal"
        class="unit"
        @change="state.weekdays = [state.weekdays[0] ?? 1]"
      >
        <el-option :value="0" :label="t('scheduler.byDate')" /><el-option
          v-for="n in 5"
          :key="n"
          :value="n"
          :label="t('scheduler.nth', { n })"
        />
      </el-select>
      <el-select
        v-if="state.ordinal"
        :model-value="state.weekdays[0]"
        class="unit"
        @change="state.weekdays = [$event]"
        ><el-option
          v-for="n in 7"
          :key="n"
          :value="n"
          :label="t('scheduler.d' + n)"
      /></el-select>
      <template v-else>
        <el-select v-model="state.dates" multiple class="days"
          ><el-option :value="0" :label="t('scheduler.last')" /><el-option
            v-for="n in 31"
            :key="n"
            :value="n"
            :label="String(n)"
        /></el-select>
        <el-checkbox v-model="state.clamp">{{
          t("scheduler.clamp")
        }}</el-checkbox>
      </template>
    </el-form-item>
    <el-form-item v-if="calendar" :label="t('scheduler.times')">
      <div v-for="(_, i) in state.times" :key="i" class="time">
        <el-time-picker
          v-model="state.times[i]"
          format="HH:mm"
          value-format="HH:mm"
          :clearable="false"
        />
        <el-button
          v-if="state.times.length > 1"
          text
          :aria-label="t('scheduler.removeTime')"
          @click="state.times.splice(i, 1)"
          >×</el-button
        >
      </div>
      <el-button
        v-if="state.times.length < 24"
        link
        type="primary"
        @click="addTime()"
        >＋ {{ t("scheduler.addTime") }}</el-button
      >
    </el-form-item>
    <el-form-item v-if="state.mode === 'cron'" :label="t('scheduler.cronLabel')"
      ><el-input v-model="state.cron" maxlength="120" placeholder="0 0 2 * * *"
    /></el-form-item>
    <div class="pairs">
      <el-form-item :label="t('scheduler.start')"
        ><el-date-picker
          v-model="state.start"
          type="datetime"
          value-format="YYYY-MM-DDTHH:mm:ss"
          :clearable="false"
      /></el-form-item>
      <el-form-item :label="t('scheduler.zone')"
        ><el-select v-model="state.zone" filterable
          ><el-option
            v-for="z in zoneList"
            :key="z"
            :label="z"
            :value="z" /></el-select
      ></el-form-item>
    </div>
    <el-form-item v-if="state.mode !== 'once'" :label="t('scheduler.until')">
      <el-select :model-value="ending" class="unit" @change="changeEnd"
        ><el-option
          v-for="v in ['never', 'end', 'limit']"
          :key="v"
          :value="v"
          :label="t('scheduler.' + v)"
      /></el-select>
      <el-date-picker
        v-if="ending === 'end'"
        v-model="state.end"
        type="datetime"
        value-format="YYYY-MM-DDTHH:mm:ss"
        :clearable="false"
      />
      <el-input-number
        v-if="ending === 'limit'"
        v-model="state.limit"
        :min="1"
        :max="1000000"
      />
    </el-form-item>
    <el-alert v-if="error" type="warning" :closable="false" :title="error" />
    <div v-else-if="result" class="preview" aria-live="polite">
      <strong>{{ result.summary }}</strong>
      <span
        >{{
          t(state.afterFinish ? "scheduler.estimate" : "scheduler.preview")
        }}
        · {{ state.zone }}</span
      >
      <ol>
        <li v-for="value in result.dates" :key="value">{{ date(value) }}</li>
      </ol>
      <span v-if="!result.dates.length">{{ t("scheduler.expired") }}</span>
    </div>
  </div>
</template>
<style scoped lang="scss">
.schedule-picker {
  width: 100%;

  :deep(.el-form-item__content) {
    gap: 8px;
  }

  :deep(.el-segmented) {
    max-width: 100%;
    overflow-x: auto;
  }

  .weekdays {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(72px, 100%), 1fr));
    width: 100%;

    .el-checkbox {
      margin-inline-end: 0;
    }
  }

  .unit {
    width: 132px;
  }

  .days {
    flex: 1;
    min-width: 145px;
  }

  .pairs {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(218px, 100%), 1fr));
    gap: 0 16px;
  }

  .time {
    display: flex;
    align-items: center;
  }

  .time :deep(.el-date-editor) {
    width: 112px;
  }

  .preview {
    display: grid;
    gap: 5px;
    padding: 14px 16px;
    line-height: 1.55;
    background: var(--el-fill-color-light);
    border-radius: 6px;
  }

  strong {
    color: var(--el-color-primary);
    overflow-wrap: anywhere;
  }

  .preview span {
    font-size: 12px;
    color: var(--el-text-color-secondary);
  }

  ol {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));
    gap: 3px 12px;
    padding: 0;
    margin: 0;
    font-size: 13px;
    font-variant-numeric: tabular-nums;
    list-style: none;
  }
}
</style>
