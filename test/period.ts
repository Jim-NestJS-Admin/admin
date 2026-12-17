import { createApp, h, ref } from "vue";
import { useI18n } from "vue-i18n";
import ElementPlus from "element-plus";
import zh from "element-plus/es/locale/lang/zh-cn";
import en from "element-plus/es/locale/lang/en";
import "element-plus/dist/index.css";
import { store } from "@/store";
import { i18n } from "@/plugins/i18n";
import { api } from "@/api/client";
import FormPreview from "@/views/form/FormPreview.vue";
import NodeSettings from "@/views/workflow/NodeSettings.vue";
const english = location.search.includes("en=1");
const title = english ? "Leave duration" : "请假时长";
const duration = {
  mode: location.search.includes("hours") ? "hours" : "weekdays",
  adjustable: true
};
const designer = {
  schemaVersion: 1,
  option: { form: { labelPosition: "top" } },
  rule: [
    {
      field: "period",
      title,
      type: "duration",
      props: duration,
      $required: true
    }
  ]
};
const fields = [
  {
    field: "period",
    title,
    duration,
    component: "duration",
    type: "duration",
    required: true,
    visible: true,
    queryable: true,
    options: [],
    validation: {}
  }
];
Object.assign(api, {
  formDefinitionPage: async () => ({ data: { list: [], total: 0 } }),
  workflowDefinitionHooks: async () => ({
    data: {
      list: [
        {
          key: "require-comment.v1",
          title: "同意时必须填写意见",
          titleEn: "Require a comment on approval",
          phase: "beforeApprove"
        }
      ]
    }
  })
});
const app = createApp({
  setup() {
    const { locale } = useI18n();
    if (english) locale.value = "en";
    const node = ref({
      id: "check",
      name: "Review",
      type: "approve",
      actor: { type: "applicant" },
      empty: "stop",
      mode: "all"
    });
    const preview = ref();
    const result = ref("");
    return () =>
      h(
        "main",
        {
          style: "font:14px sans-serif;max-width:630px;padding:16px;margin:auto"
        },
        [
          h(FormPreview, { designer, fields, embedded: true, ref: preview }),
          h(
            "button",
            {
              onClick: async () => {
                result.value = JSON.stringify(
                  await preview.value.applicationValues(true)
                );
              }
            },
            "check"
          ),
          h("output", { style: "overflow-wrap:anywhere" }, result.value),
          h(NodeSettings, {
            modelValue: node.value,
            "onUpdate:modelValue": v => (node.value = v),
            fields,
            formDefinitionId: "1",
            formLabel: title,
            formState: "ready",
            initialTab: "approval"
          }),
          h("output", node.value.hooks?.join(","))
        ]
      );
  }
});
app
  .use(store)
  .use(i18n)
  .use(ElementPlus, { locale: english ? en : zh })
  .mount("#app");
