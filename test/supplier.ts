import { createApp, h } from "vue";
import { useI18n } from "vue-i18n";
import ElementPlus from "element-plus";
import zh from "element-plus/es/locale/lang/zh-cn";
import en from "element-plus/es/locale/lang/en";
import "element-plus/dist/index.css";
import { store } from "@/store";
import { i18n } from "@/plugins/i18n";
import { api } from "@/api/client";
import { perm } from "@/directives/perm";
import { useUserStoreHook } from "@/store/modules/user";
import Supplier from "@/views/purchasing/supplier/index.vue";
import schema from "./fixtures/supplier-schema.json";
const params = new URLSearchParams(location.search);
const english = params.has("en");
const row = {
  id: "1",
  version: 1,
  name: english ? "Northwind Studio" : "远景设计工作室",
  contactPhone: "138****1234",
  enabled: true,
  approvalStatus: "draft"
};
const reply = (data: unknown) => async () => ({ data });
Object.assign(api, {
  purchasingSupplierSchema: reply(schema),
  purchasingSupplierPage: reply({ list: [row], total: 1 }),
  purchasingSupplierInfo: reply(row),
  purchasingSupplierReviewPlan: reply({
    definitionId: params.has("missing") ? null : "7",
    revision: 2,
    name: english ? "Supplier onboarding" : "供应商准入"
  }),
  purchasingSupplierSubmit: async ({ body }: { body: unknown }) => {
    if (
      JSON.stringify(body) !==
      JSON.stringify({ id: "1", version: 1, definitionId: "7" })
    )
      throw Error("送审参数错误");
    row.approvalStatus = "running";
    return { data: { instanceId: "9" } };
  },
  sessionPreferenceGet: reply({ value: null })
});
createApp({
  setup() {
    const { locale } = useI18n();
    locale.value = english ? "en" : "zh";
    const user = useUserStoreHook();
    user.applySession({
      accessToken: "synthetic-browser-only",
      expiresAt: Date.now() + 3600000,
      user: { id: "test", username: "test" },
      organizationId: "test",
      permissions: [
        "purchasing:supplier:page",
        "purchasing:supplier:info",
        "workflow:instance:add",
        ...(params.has("readonly") ? [] : ["purchasing:supplier:submit"])
      ],
      menus: []
    });
    return () => h(Supplier);
  }
})
  .use(store)
  .use(i18n)
  .use(ElementPlus, { locale: english ? en : zh })
  .directive("perm", perm)
  .mount("#app");
