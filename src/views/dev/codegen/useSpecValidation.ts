import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type Ref
} from "vue";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import { onSessionReset } from "@/platform/lifecycle";
import { requestMessage, specErrorsOf } from "./request";
import {
  fieldErrors,
  placeOf,
  stepOf,
  STEPS,
  type SpecDraft,
  type SpecError,
  type writeSpec
} from "./spec";
export function useSpecValidation(
  draft: SpecDraft,
  spec: Ref<ReturnType<typeof writeSpec>>,
  specText: Ref<string>,
  step: Ref<number>,
  hasSpec: boolean,
  error: Ref<string>
) {
  const { t } = useI18n();
  const errors = ref<SpecError[]>([]),
    validated = ref(false),
    validating = ref(false);
  let validateTimer: ReturnType<typeof setTimeout> | undefined;
  let validateRequest: AbortController | undefined;
  function cancel() {
    if (validateTimer) clearTimeout(validateTimer);
    validateRequest?.abort();
    validating.value = false;
  }
  const stop = onSessionReset(cancel);
  onBeforeUnmount(() => {
    stop();
    cancel();
  });
  async function validate() {
    cancel();
    validated.value = false;
    const request = new AbortController();
    validateRequest = request;
    validating.value = true;
    try {
      const response = await api.devCodegenValidateSpec(
        { body: { spec: spec.value } },
        { signal: request.signal }
      );
      if (request.signal.aborted) return;
      errors.value = response.data.errors ?? [];
      validated.value = true;
    } catch (reason) {
      if (request.signal.aborted) return;
      const list = specErrorsOf(reason);
      if (list.length) errors.value = list;
      else error.value = requestMessage(reason, t);
    } finally {
      if (validateRequest === request) validating.value = false;
    }
  }
  watch(specText, () => {
    validated.value = false;
    cancel();
    validateTimer = setTimeout(validate, 600);
  });
  onMounted(() => {
    if (hasSpec) void validate();
  });
  /**
   * 错误只在用户「试过」的步骤里显示：点过下一步、保存过、或已保存的记录；
   * 刚打开的空白表单不满屏标红。
   */
  const revealed = ref(new Set<number>(hasSpec ? STEPS.map((_, i) => i) : []));
  function reveal(upTo: number) {
    const next = new Set(revealed.value);
    for (let i = 0; i <= upTo; i++) next.add(i);
    revealed.value = next;
  }
  const shownErrors = computed(() =>
    errors.value.filter(item => revealed.value.has(stepOf(item.path)))
  );
  const cellErrors = computed(() => fieldErrors(draft, shownErrors.value));
  /** 不在字段格子上的错误（表信息、关系、选项，或整张表的字段数） */
  const errorAt = (path: string) =>
    shownErrors.value.find(item => item.path === path)?.message;
  const errorsOfStep = (index: number) =>
    shownErrors.value.filter(item => stepOf(item.path) === index);
  const tableErrors = (table: "main" | number) =>
    shownErrors.value.filter(item => {
      const place = placeOf(item.path);
      return place?.table === table;
    }).length;
  /** 前面步骤（含当前）没有错误才能继续往后 */
  const blocking = computed(() =>
    errors.value.filter(item => stepOf(item.path) <= step.value)
  );

  return {
    errors,
    validated,
    validating,
    validate,
    reveal,
    shownErrors,
    cellErrors,
    errorAt,
    errorsOfStep,
    tableErrors,
    blocking
  };
}
