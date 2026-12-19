import { ref, type Ref } from "vue";
import { useI18n } from "vue-i18n";
import { onBeforeRouteLeave } from "vue-router";
import { useEventListener } from "@vueuse/core";
import { ElMessage, ElMessageBox } from "element-plus";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { requestMessage, specErrorsOf } from "./request";
import type { SpecDraft, SpecError } from "./spec";
type SpecRecord = components["schemas"]["SpecRecord"];

export function useSpecDraft({
  record,
  draft,
  specText,
  baseline,
  dirty,
  busy,
  error,
  errors,
  reached,
  track,
  reveal,
  goBack
}: {
  record: SpecRecord | null;
  draft: SpecDraft;
  specText: Readonly<Ref<string>>;
  baseline: Ref<string>;
  dirty: Readonly<Ref<boolean>>;
  busy: Ref<string>;
  error: Ref<string>;
  errors: Ref<SpecError[]>;
  reached: Ref<number>;
  track: <T>(fn: (signal: AbortSignal) => Promise<T>) => Promise<T>;
  reveal: (step: number) => void;
  goBack: () => void;
}) {
  const { t } = useI18n();
  const recordId = ref(record?.id ?? ""),
    version = ref<number | undefined>(record?.version),
    status = ref<SpecRecord["status"] | "">(record?.status ?? "");

  async function refreshRecord() {
    const response = await track(signal => api.devCodegenList({}, { signal }));
    const list = Array.isArray(response.data) ? response.data : [];
    const found =
      list.find(item => item.id === recordId.value) ??
      list.find(
        item => item.name === `${draft.moduleName}.${draft.businessName}`
      );
    if (found) {
      recordId.value = found.id;
      version.value = found.version;
      status.value = found.status;
    }
  }
  async function save() {
    reveal(reached.value);
    busy.value = "save";
    error.value = "";
    try {
      const text = specText.value;
      const response = await track(signal =>
        api.devCodegenSaveSpec(
          {
            body: {
              ...(recordId.value
                ? { id: recordId.value, version: version.value }
                : {}),
              spec: JSON.parse(text)
            }
          },
          {
            signal,
            headers: { "Idempotency-Key": crypto.randomUUID() }
          }
        )
      );
      recordId.value = response.data.id;
      await refreshRecord();
      baseline.value = text;
      ElMessage.success(t("codegen.draftSaved"));
      return true;
    } catch (reason) {
      const list = specErrorsOf(reason);
      if (list.length) {
        errors.value = list;
        ElMessage.warning(t("codegen.fixFirst"));
      } else error.value = requestMessage(reason, t);
      return false;
    } finally {
      busy.value = "";
    }
  }

  /* ---------- 离开提示 ---------- */
  async function confirmLeave() {
    if (!dirty.value) return true;
    try {
      await ElMessageBox.confirm(
        t("codegen.leaveConfirm"),
        t("codegen.leave"),
        {
          type: "warning",
          confirmButtonText: t("codegen.leaveDiscard"),
          cancelButtonText: t("codegen.leaveStay")
        }
      );
      return true;
    } catch {
      return false;
    }
  }
  async function back() {
    if (await confirmLeave()) {
      baseline.value = specText.value;
      goBack();
    }
  }
  onBeforeRouteLeave(confirmLeave);
  useEventListener(window, "beforeunload", (event: BeforeUnloadEvent) => {
    if (dirty.value) event.preventDefault();
  });

  return { recordId, status, refreshRecord, save, back };
}
