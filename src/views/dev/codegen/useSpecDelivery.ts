import { computed, ref, type Ref } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { requestMessage, specErrorsOf } from "./request";
import { STEPS, type SpecError } from "./spec";
import { writeOutcome } from "./writeOutcome";
type Preview = components["schemas"]["SpecPreviewResult"];
type WriteResult = components["schemas"]["SpecWriteResult"];
export function useSpecDelivery({
  specText,
  busy,
  error,
  errors,
  baseline,
  track,
  reveal,
  refreshRecord
}: {
  specText: Readonly<Ref<string>>;
  busy: Ref<string>;
  error: Ref<string>;
  errors: Ref<SpecError[]>;
  baseline: Ref<string>;
  track: <T>(fn: (signal: AbortSignal) => Promise<T>) => Promise<T>;
  reveal: (step: number) => void;
  refreshRecord: () => Promise<void>;
}) {
  const { t, locale } = useI18n();
  const language = () => ({ "Accept-Language": locale.value });
  const preview = ref<Preview>(),
    previewFor = ref(""),
    previewError = ref("");
  const previewStale = computed(
    () => !!preview.value && previewFor.value !== specText.value
  );
  async function runPreview() {
    if (busy.value) return;
    busy.value = "preview";
    previewError.value = "";
    const text = specText.value;
    try {
      const response = await track(signal =>
        api.devCodegenPreviewSpec(
          { body: { spec: JSON.parse(text) } },
          { signal, headers: language() }
        )
      );
      if (text !== specText.value) return;
      if (preview.value?.fingerprint !== response.data.fingerprint)
        overwrite.value = [];
      preview.value = response.data;
      previewFor.value = text;
      overwrite.value = overwrite.value.filter(key =>
        response.data.files.some(
          file => file.key === key && file.action === "skip-modified"
        )
      );
      writeResult.value = undefined;
    } catch (reason) {
      if (
        text !== specText.value ||
        (reason instanceof DOMException && reason.name === "AbortError")
      )
        return;
      const list = specErrorsOf(reason);
      if (list.length) {
        errors.value = list;
        reveal(STEPS.length - 1);
        previewError.value = t("codegen.fixFirst");
      } else previewError.value = requestMessage(reason, t);
    } finally {
      busy.value = "";
    }
  }
  /** 手改过的文件默认跳过；在代码预览或确认框里逐个勾选才覆盖 */
  const overwrite = ref<string[]>([]);
  const writable = computed(
    () =>
      preview.value?.files.filter(
        file =>
          file.action === "create" ||
          file.action === "overwrite" ||
          (file.action === "skip-modified" &&
            overwrite.value.includes(file.key))
      ) ?? []
  );
  const modifiedFiles = computed(
    () =>
      preview.value?.files.filter(file => file.action === "skip-modified") ?? []
  );
  const confirmOpen = ref(false);
  const writeResult = ref<WriteResult>();
  async function write() {
    if (
      busy.value ||
      writeResult.value ||
      !writable.value.length ||
      !preview.value ||
      previewStale.value
    )
      return;
    confirmOpen.value = false;
    busy.value = "write";
    error.value = "";
    try {
      const response = await track(signal =>
        api.devCodegenWriteSpec(
          {
            body: {
              spec: JSON.parse(previewFor.value),
              fingerprint: preview.value!.fingerprint,
              ...(overwrite.value.length
                ? { overwrite: [...overwrite.value] }
                : {})
            }
          },
          {
            signal,
            headers: { ...language(), "Idempotency-Key": crypto.randomUUID() }
          }
        )
      );
      writeResult.value = response.data;
      // 写入会同时保存规格，记录的版本和状态都变了
      baseline.value = previewFor.value;
      await refreshRecord();
      const { type, key } = writeOutcome(response.data);
      ElMessage({ type, message: t(key) });
    } catch (reason) {
      error.value = requestMessage(reason, t);
    } finally {
      busy.value = "";
    }
  }

  const writeSummary = computed(() =>
    t("codegen.plannedWrites", {
      create: writable.value.filter(f => f.action === "create").length,
      replace: writable.value.filter(f => f.action !== "create").length,
      skip: (preview.value?.files.length ?? 0) - writable.value.length
    })
  );
  return {
    preview,
    previewError,
    previewStale,
    runPreview,
    overwrite,
    writable,
    modifiedFiles,
    confirmOpen,
    writeResult,
    write,
    writeSummary
  };
}
