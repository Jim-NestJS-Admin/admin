import { createApp, h,ref } from "vue";
import { useI18n } from "vue-i18n";
import ElementPlus,{ElDrawer} from "element-plus";
import "element-plus/dist/index.css";
import { i18n } from "@/plugins/i18n";
import { store } from "@/store";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { useUserStoreHook } from "@/store/modules/user";
import DeliveryLog from "@/components/DeliveryLog.vue";
const english = location.search.includes("en");
createApp({
  setup() {
    useI18n().locale.value = english ? "en" : "zh";
    const user = useUserStoreHook();
    user.userId = "7";
    user.accessToken = crypto.randomUUID();
    user.expiresAt = Date.now() + 120000;
    user.organizationId = "11";
    user.permissions = [
      permission("notifyMessageInfo"),
      permission("notifyMessagePage"),
      permission("notifyMessageReviewDelivery")
    ];
    Object.assign(window, {
      revoke: () => user.permissions.pop(),
      leave: () => {
        user.organizationId = "12";
        user.permissions = [];
      }
    });
    Object.assign(api, {
      notifyMessagePage: async () => ({
        data: { list: [{ id: "9", event: "assigned" }] }
      }),
      notifyMessageDeliveries: async () => ({
        data: {
          rows: [
            {
              channel: "wecom",
              deliveryId: "87",
              attempts: 1,
              status: localStorage.getItem("mock-state") || "review",
              version: 1
            }
          ]
        }
      }),
      notifyMessageReviewDelivery: async ({ body }) => {
        if (localStorage.getItem("mock-state")) throw Error("stale");
        if (body.resolution !== "received" || body.id !== "9")
          throw Error("wrong review");
        localStorage.setItem("mock-state", "confirmed");
        return { data: { id: "9" } };
      }
    });
    const show=ref(true);
    return () => {
      const log=h(DeliveryLog,english?{instanceId:"5",compact:true}:{id:"9"});
      return english?h(ElDrawer,{modelValue:show.value,"onUpdate:modelValue":value=>{show.value=value},size:"100%",showClose:false},{default:()=>log}):log;
    };
  }
})
  .use(store)
  .use(i18n)
  .use(ElementPlus)
  .mount("#app");
