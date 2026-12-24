// 用隔离的请求替身控制采样顺序，测试页不接触真实账号和后台。
import { createApp, h, ref } from "vue";
import { useI18n } from "vue-i18n";
import ElementPlus from "element-plus";
import "@/style/reset.scss";
import "@/style/index.scss";
import "@/style/tailwind.css";
import "element-plus/dist/index.css";
import { store } from "@/store";
import { i18n } from "@/plugins/i18n";
import { useUserStoreHook } from "@/store/modules/user";
import { permission } from "@/platform/system/resources";
import { resetSessionViews } from "@/platform/lifecycle";
import { api } from "@/api/client";
import { RequestFailure } from "@/utils/http";
import Monitor from "@/views/platform/monitor.vue";
import { setup } from "./approval-fixture";

const params = new URLSearchParams(location.search);
const user = useUserStoreHook();
const grant = permission("platformMonitorInfo");
const calls = ref(0);
const aborts = ref(0);
let mode = "ok";
let release: (() => void) | undefined;
const actions = {
  reset: resetSessionViews,
  revoke: () => {
    user.permissions = user.permissions.filter(x => x !== grant);
  },
  grant: () => user.permissions.push(grant),
  tenant: () => {
    user.tenant!.platform = false;
  },
  platform: () => {
    user.tenant!.platform = true;
  },
  error: () => {
    mode = "error";
  },
  deny: () => {
    mode = "deny";
  },
  hold: () => {
    mode = "hold";
  },
  release: () => release?.()
};
const app = createApp({
  setup() {
    if (params.get("lang") === "en") useI18n().locale.value = "en";
    return () => [
      h(Monitor),
      h("aside", { hidden: true }, [
        ...Object.entries(actions).map(([id, onClick]) =>
          h("button", { id, onClick }, id)
        ),
        h("output", JSON.stringify([calls.value, aborts.value]))
      ])
    ];
  }
});
setup(app);
user.tenant = {
  id: "1",
  code: "test",
  name: "测试",
  platform: !params.has("tenant")
};
user.permissions.push(grant);
user.accessToken = crypto.randomUUID();
user.expiresAt = Date.now() + 3600000;
Object.assign(api, {
  async platformMonitorInfo(_: unknown, { signal }: { signal: AbortSignal }) {
    const index = ++calls.value,
      next = mode;
    mode = "ok";
    if (next === "hold") {
      signal.addEventListener("abort", () => aborts.value++, { once: true });
      await new Promise<void>(resolve => {
        release = resolve;
      });
    }
    if (next === "error") throw Error("内部调试信息");
    if (next === "deny")
      throw new RequestFailure({
        status: 403,
        message: "Denied",
        code: 403,
        data: null
      });
    return {
      data: {
        sampledAt: "2026-12-17T00:00:00Z",
        uptimeSeconds: 3661,
        rssBytes: 1048576 * (256 + index),
        heapUsedBytes: 1048576 * 40,
        heapTotalBytes: 1048576 * 90,
        database: true,
        redis: index !== 1,
        services: [
          {
            name: "warehouse-parcel",
            version: index === 1 ? "1.1.0" : "1.0.0",
            contract: "1",
            mode: index === 1 ? "remote" : "local",
            active: index === 1 ? "green" : "local",
            fallback: index !== 1,
            calls: index,
            inFlight: 0
          }
        ],
        elapsedMs: 12
      }
    };
  }
});
app.use(store).use(i18n).use(ElementPlus);
app.mount("#app");
