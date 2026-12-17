<script setup lang="ts">
import { ref, nextTick, watch, onBeforeUnmount } from "vue";
import { useIntersectionObserver, onClickOutside } from "@vueuse/core";
import { useI18n } from "vue-i18n";
import EditIcon from "~icons/ri/edit-line";

const props = defineProps<{
  rowId: string;
  value: number;
  disabled: boolean;
  scrollHost?: HTMLElement;
}>();
const emit = defineEmits<{ save: [value: number] }>();
const { t } = useI18n();
const trigger = ref<HTMLButtonElement>(),
  panel = ref<HTMLElement>(),
  open = ref(false),
  draft = ref("");
let stop: (() => void) | undefined;
function close(restore = false) {
  stop?.();
  stop = undefined;
  open.value = false;
  if (restore) trigger.value?.focus({ preventScroll: true });
}
function begin() {
  if (open.value || props.disabled) return close();
  draft.value = String(props.value);
  open.value = true;
  const outside = onClickOutside(panel, () => close(), { ignore: [trigger] });
  const observer = useIntersectionObserver(
    trigger,
    ([entry]) => {
      if (entry && !entry.isIntersecting) close();
    },
    { root: props.scrollHost }
  );
  stop = () => {
    outside();
    observer.stop();
  };
}
function focus() {
  nextTick(() => panel.value?.querySelector("input")?.select());
}
function valid() {
  return /^[0-9]{1,7}$/.test(draft.value) && Number(draft.value) <= 1000000;
}
function submit() {
  if (
    !open.value ||
    props.disabled ||
    !valid() ||
    Number(draft.value) === props.value
  )
    return;
  close(true);
  emit("save", Number(draft.value));
}
watch([() => props.rowId, () => props.value, () => props.disabled], () =>
  close()
);
onBeforeUnmount(() => close());
</script>

<template>
  <button
    ref="trigger"
    class="crud-rank"
    type="button"
    :disabled="disabled"
    :aria-expanded="open"
    :aria-label="t('crud.editRank') + ' · ' + value"
    @click.stop="begin"
  >
    {{ value }} <EditIcon aria-hidden="true" />
  </button>
  <el-popover
    v-if="open"
    :virtual-ref="trigger"
    virtual-triggering
    visible
    :width="218"
    placement="bottom"
    @after-enter="focus"
  >
    <form
      ref="panel"
      class="crud-rank-form"
      @submit.prevent="submit"
      @keydown.esc.stop.prevent="close(true)"
    >
      <label
        >{{ t("crud.editRank") }}
        <el-input
          v-model="draft"
          inputmode="numeric"
          :aria-label="t('crud.editRank')"
          :aria-invalid="!valid()"
        />
      </label>
      <span v-if="!valid()" role="alert">{{ t("crud.rankHint") }}</span>
      <div>
        <el-button size="small" @click="close(true)">{{
          t("crud.cancel")
        }}</el-button>
        <el-button
          size="small"
          type="primary"
          native-type="submit"
          :disabled="disabled || !valid() || Number(draft) === value"
          >{{ t("crud.save") }}</el-button
        >
      </div>
    </form>
  </el-popover>
</template>

<style scoped>
.crud-rank {
  display: inline-flex;
  gap: 5px;
  align-items: center;
  padding: 3px 0;
  font: inherit;
  color: inherit;
  cursor: pointer;
  background: transparent;
  border: none;
}

.crud-rank svg {
  color: var(--el-text-color-secondary);
}

.crud-rank:hover,
.crud-rank:hover svg,
.crud-rank[aria-expanded="true"] {
  color: var(--el-color-primary);
}

.crud-rank-form label {
  display: grid;
  gap: 6px;
}

.crud-rank-form span {
  font-size: 12px;
  color: var(--el-color-danger);
}

.crud-rank-form > div {
  margin-top: 12px;
  text-align: right;
}
</style>
