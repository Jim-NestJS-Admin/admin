import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";
import { createSSRApp, h, reactive, ref } from "vue";
import { createI18n } from "vue-i18n";
import { renderToString } from "vue/server-renderer";

test("快速筛选尊重字段权限，清空查询保留左树范围，回收站不清理主列表条件", async () => {
  const vite = await createServer({
    configFile: false,
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, ws: false }
  });
  try {
    const { useCrudQuery } = await vite.ssrLoadModule(
      "/src/components/Crud/useCrudQuery.ts"
    );
    const schema = ref({
      actions: { page: { filterable: ["enabled"] } },
      fieldPerms: { enabled: { state: "readonly" } }
    });
    const query = reactive({
      search: "paper",
      advanced: { field: "name" },
      equality: { orgId: "17", enabled: false }
    });
    const recycledView = ref(false);
    const draft = ref("paper");
    const reset = ref(0);
    let controls;
    let searches = 0;
    const app = createSSRApp({
      setup() {
        controls = useCrudQuery(
          { schema, query, recycledView, search: () => searches++ },
          { quickFilter: { field: "enabled" } },
          draft,
          reset
        );
        return () => h("div");
      }
    });
    app.use(createI18n({ legacy: false }));
    await renderToString(app);
    assert.equal(controls.appliedFilters.value, 3);
    for (const state of ["masked", "hidden"]) {
      schema.value.fieldPerms.enabled.state = state;
      assert.equal(controls.quickFilter.value, undefined);
      assert.equal(controls.quickFilterValue.value, undefined);
    }
    schema.value.fieldPerms.enabled.state = "readonly";
    recycledView.value = true;
    assert.equal(controls.appliedFilters.value, 1);
    controls.resetSearch();
    assert.equal(query.advanced.field, "name");
    assert.equal(query.equality.enabled, false);
    assert.equal(reset.value, 0);
    recycledView.value = false;
    controls.submitKeyword("  test  ");
    assert.equal(query.search, "test");
    controls.resetSearch();
    assert.equal(draft.value, "");
    assert.equal(query.advanced, undefined);
    assert.deepEqual(query.equality, { orgId: "17" });
    assert.equal(reset.value, 1);
    assert.equal(searches, 3);
  } finally {
    await vite.close();
  }
});
