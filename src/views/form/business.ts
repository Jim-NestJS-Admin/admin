import { ref, computed, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { onSessionReset } from "@/platform/lifecycle";

type Schemas = components["schemas"];
export type Config = Schemas["ReferenceConfig"];
export type Row = Schemas["ReferenceRow"];
type Source = Schemas["ReferenceSource"];

let pending: Promise<Source[]> | undefined;
onSessionReset(() => {
  pending = undefined;
});
function load() {
  if (!pending) {
    const request = api
      .formReferenceSources()
      .then(({ data }) => data.list)
      .finally(() => {
        if (pending === request) pending = undefined;
      });
    pending = request;
  }
  return pending;
}
export function useSources() {
  const { t, te } = useI18n();
  const raw = ref<Source[]>([]);
  const loading = ref(false),
    failed = ref(false);
  let epoch = 0;
  const clear = onSessionReset(() => {
    epoch++;
    raw.value = [];
    loading.value = false;
  });
  onBeforeUnmount(() => {
    epoch++;
    clear();
  });
  async function refresh() {
    const current = ++epoch;
    loading.value = true;
    failed.value = false;
    try {
      const list = await load();
      if (current === epoch) raw.value = list;
    } catch {
      if (current === epoch) failed.value = true;
    } finally {
      if (current === epoch) loading.value = false;
    }
  }
  void refresh();
  const sources = computed(() =>
    raw.value.map(item => {
      const path = item.source.replace("/", ".");
      const title = "businessRef." + path.replace(".", "_");
      return {
        ...item,
        label: te(title) ? t(title) : item.label,
        columns: item.columns.map(column => {
          const key =
            path === "order.test"
              ? "businessRef." + column.key
              : path + "." + column.key;
          return { ...column, label: te(key) ? t(key) : column.label };
        })
      };
    })
  );
  return { sources, loading, failed, refresh };
}
