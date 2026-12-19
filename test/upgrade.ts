import { createApp, h, ref, reactive, computed, nextTick } from "vue";
import { useI18n } from "vue-i18n";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import { i18n } from "@/plugins/i18n";
import { store } from "@/store";
import { api } from "@/api/client";
import SpecWizard from "@/views/dev/codegen/SpecWizard.vue";
import { resources } from "@/platform/system/resources";
import Report from "@/views/dev/codegen/UpgradeDiagnostics.vue";
import {
  useSpecRequests,
  useTableImport
} from "@/views/dev/codegen/useSpecRequests";
import { useSpecDelivery } from "@/views/dev/codegen/useSpecDelivery";
import { emptyDraft, writeSpec } from "@/views/dev/codegen/spec";
const english = location.search.includes("en");
createApp({
  setup() {
    useI18n().locale.value = english ? "en" : "zh";
    const draft = reactive(emptyDraft()),
      specText = computed(() => JSON.stringify(draft)),
      busy = ref(""),
      error = ref(""),
      picked = ref(["a"]),
      baseline = ref(""),
      errors = ref([]);
    const track = useSpecRequests(() => {});
    let finish;
    const delay = () =>
      new Promise(resolve => {
        finish = resolve;
      });
    resources["dict-type"].port.list = async () => ({ rows: [], total: 0 });
    Object.assign(api, {
      devCodegenValidateSpec: async () => ({ data: { errors: [] } }),
      devCodegenFieldTypes: async () => ({ data: [] }),
      devCodegenImportSpec: delay,
      devCodegenPreviewSpec: delay
    });
    const runImport = useTableImport(
      track,
      picked,
      draft,
      specText,
      busy,
      error,
      () => {
        draft.title = "overwritten";
      }
    );
    const delivery = useSpecDelivery({
      specText,
      busy,
      error,
      errors,
      baseline,
      track,
      reveal: () => {},
      refreshRecord: async () => {}
    });
    const fingerprint = ref("current");
    const opened = ref(true);
    const record = {
      id: "1",
      version: 1,
      status: "draft",
      spec: writeSpec({
        ...emptyDraft(),
        moduleName: "equipment",
        businessName: "inspection",
        title: "Equipment",
        tableName: "equipment_inspection",
        permissionPrefix: "equipment:inspection"
      })
    };
    Object.assign(window, {
      refresh: () => {
        fingerprint.value = "changed";
      },
      async race() {
        const a = runImport();
        picked.value = ["b"];
        finish({ data: { spec: {} } });
        await a;
        const b = delivery.runPreview();
        draft.moduleName = "next";
        finish({ data: { fingerprint: "late", files: [] } });
        await b;
        await nextTick();
        return [draft.title, !!delivery.preview.value, error.value, busy.value];
      }
    });
    return () => [
      h(Report, {
        moduleId: "equipment/inspection",
        key: specText.value,
        specText: '{"a":1}',
        fingerprint: fingerprint.value
      }),
      opened.value
        ? h(SpecWizard, {
            record,
            onBack: () => {
              opened.value = false;
            }
          })
        : null
    ];
  }
})
  .use(store)
  .use(i18n)
  .use(ElementPlus)
  .mount("#app");
