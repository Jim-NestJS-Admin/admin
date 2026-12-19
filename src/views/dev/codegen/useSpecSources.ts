import { computed, ref, onMounted, type Ref } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { resources } from "@/platform/system/resources";
import { useUserStoreHook } from "@/store/modules/user";
import { requestMessage } from "./request";
import type { FieldTypeInfo } from "./spec";
type SpecTable = components["schemas"]["SpecTable"];

/** 字段目录、当前身份可见的字典和表选择共用向导的可取消请求。 */
export function useSpecSources(
  hasSpec: boolean,
  track: <T>(work: (signal: AbortSignal) => Promise<T>) => Promise<T>,
  busy: Ref<string>,
  error: Ref<string>
) {
  const { t } = useI18n();
  const user = useUserStoreHook();
  /* ---------- 字段类型目录、字典 ---------- */
  const catalog = ref<FieldTypeInfo[]>([]);
  const dictionaries = ref<{ code: string; name: string; builtin: boolean }[]>(
    []
  );
  async function loadCatalog() {
    try {
      const response = await track(signal =>
        api.devCodegenFieldTypes({}, { signal })
      );
      catalog.value = Array.isArray(response.data) ? response.data : [];
    } catch (reason) {
      error.value = requestMessage(reason, t);
    }
  }
  /** 字典下拉：业务字典 + （超级管理员）系统字典；读不到也不影响填写，可以手输编码 */
  async function loadDictionaries() {
    const port = resources["dict-type"].port;
    // 系统字典列表只给平台超级管理员（阶段 2）；其他人只列业务字典
    const kinds =
      user.superAdmin && user.tenant?.platform === true
        ? [false, true]
        : [false];
    const result: { code: string; name: string; builtin: boolean }[] = [];
    for (const builtin of kinds) {
      try {
        const page = await track(signal =>
          port.list(
            {
              pageNumber: 1,
              pageSize: 500,
              search: "",
              sorting: [],
              equality: { builtin }
            },
            signal
          )
        );
        for (const row of page.rows)
          if (typeof row.code === "string")
            result.push({
              code: row.code,
              name: String(row.name ?? row.code),
              builtin
            });
      } catch {
        /* 没有字典权限时只能手输编码 */
      }
    }
    dictionaries.value = result;
  }
  onMounted(() => {
    void loadCatalog();
    void loadDictionaries();
    if (!hasSpec) void loadTables();
  });

  /* ---------- ① 选来源 ---------- */
  const source = ref<"new" | "import">("new");
  const tables = ref<SpecTable[]>([]),
    tableWord = ref(""),
    picked = ref<string[]>([]);
  const shownTables = computed(() => {
    const word = tableWord.value.trim().toLowerCase();
    return word
      ? tables.value.filter(
          item =>
            item.table.toLowerCase().includes(word) ||
            item.comment.toLowerCase().includes(word)
        )
      : tables.value;
  });
  async function loadTables() {
    busy.value = "tables";
    try {
      const response = await track(signal =>
        api.devCodegenTables({}, { signal })
      );
      tables.value = Array.isArray(response.data) ? response.data : [];
    } catch (reason) {
      error.value = requestMessage(reason, t);
    } finally {
      busy.value = "";
    }
  }
  function togglePick(table: string) {
    const at = picked.value.indexOf(table);
    if (at >= 0) picked.value.splice(at, 1);
    else if (picked.value.length < 6) picked.value.push(table);
    else ElMessage.warning(t("codegen.pickLimit"));
  }
  return {
    catalog,
    dictionaries,
    source,
    tableWord,
    shownTables,
    picked,
    loadTables,
    togglePick
  };
}
