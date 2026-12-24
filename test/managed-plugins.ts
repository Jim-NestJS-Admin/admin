// 仅供本机隔离测试，无真实登录、网络、签名包或进程。
import { createApp, h, ref } from "vue";
import { useI18n } from "vue-i18n";
import ElementPlus from "element-plus";
import "@/style/reset.scss";
import "@/style/index.scss";
import "@/style/tailwind.css";
import "element-plus/dist/index.css";
import "element-plus/theme-chalk/dark/css-vars.css";
import { store } from "@/store";
import { i18n } from "@/plugins/i18n";
import { useUserStoreHook } from "@/store/modules/user";
import { permission } from "@/platform/system/resources";
import { resetSessionViews } from "@/platform/lifecycle";
import { api, type OperationBody } from "@/api/client";
import { setup } from "./approval-fixture";
import Plugins from "@/views/platform/plugins.vue";
import {
  operations,
  type PluginRow,
  type Action
} from "@/views/platform/plugin-manager";

const params = new URLSearchParams(location.search);
const user = useUserStoreHook();
const entries = Object.entries(operations) as [
  Action,
  (typeof operations)[Action]
][];
const state = ref({
  reads: 0,
  aborts: 0,
  writes: [] as {
    action: Action;
    key: string;
    version?: string;
    digest?: string;
    exact?: boolean;
  }[]
});
const bundle = (version: string, code: string) => ({
  version,
  digest: code.repeat(64),
  manifest: {
    id: "fulfillment",
    version,
    title: "履约",
    resources: [
      {
        key: "order",
        title: "订单",
        search: ["orderNo"],
        fields: [
          {
            key: "orderNo",
            title: "订单号",
            type: "string" as const,
            required: true
          }
        ],
        page: "self.onmessage=()=>{}"
      },
      {
        key: "stock",
        title: "库存",
        search: [],
        fields: [
          {
            key: "quantity",
            title: "数量",
            type: "integer" as const,
            required: true
          }
        ]
      }
    ]
  }
});
const sample = [
  bundle("1.2.0", "a"),
  bundle("1.10.0", "b"),
  bundle("1.3.0", "c")
];
function row(name: string, mode: PluginRow["state"]): PluginRow {
  return {
    id: name,
    title: name.toUpperCase(),
    state: mode,
    version: mode === "absent" ? "" : "1.2.0",
    previous: "",
    packages: [sample[0]]
  };
}
const order = row("fulfillment", "absent");
order.packages = [];
const items = [
  order,
  row("stock", "running"),
  row("booking", "installed"),
  row("catalog", "fault")
];
items[1].packages = sample;
const snapshot = () => ({
  data: { configured: !params.has("setup"), items: structuredClone(items) }
});
let fail = false,
  hold = false,
  release: (() => void) | undefined;
const controls = {
  fail: () => {
    fail = true;
  },
  hold: () => {
    hold = true;
  },
  release: () => release?.(),
  revoke: () => {
    user.permissions = user.permissions.filter(
      value => value !== permission(operations.install)
    );
  },
  deny: () => {
    user.tenant!.platform = false;
  },
  reset: resetSessionViews
};
const app = createApp({
  setup() {
    if (params.get("lang") === "en") useI18n().locale.value = "en";
    return () => [
      h(Plugins),
      h("aside", { hidden: true }, [
        ...Object.entries(controls).map(([id, onClick]) =>
          h("button", { id, onClick }, id)
        ),
        h("output", JSON.stringify(state.value))
      ])
    ];
  }
});
setup(app);
user.tenant = {
  id: "1",
  name: "测试",
  code: "test",
  platform: !params.has("tenant")
};
user.permissions.push(permission("platformPluginsList"));
if (!params.has("read"))
  user.permissions.push(...entries.map(([, name]) => permission(name)));
user.accessToken = crypto.randomUUID();
user.expiresAt = Date.now() + 3600000;
Object.assign(api, {
  async platformPluginsList(_: unknown, { signal }: { signal: AbortSignal }) {
    state.value.reads++;
    const result = snapshot();
    if (hold) {
      hold = false;
      signal.addEventListener("abort", () => state.value.aborts++, {
        once: true
      });
      await new Promise<void>(resolve => {
        release = resolve;
      });
    }
    return result;
  }
});
type Input = Partial<
  OperationBody<"platformPluginsUpload"> &
    OperationBody<"platformPluginsInstall">
>;
for (const [action, operation] of entries) {
  Object.assign(api, {
    [operation]: async (
      { body }: { body: Input },
      { headers }: { headers: Record<string, string> }
    ) => {
      state.value.writes.push({
        action,
        key: headers["Idempotency-Key"],
        version: body.version,
        digest: body.digest,
        ...(action === "upload" && {
          exact: body.content === ' { "note": "测试" }\r\n'
        })
      });
      if (fail) {
        fail = false;
        throw Error("内部测试堆栈");
      }
      const item =
        action === "upload"
          ? order
          : items.find(record => record.id === body.id);
      if (!item) throw new Error("unknown plugin");
      if (action === "upload") item.packages = [sample[0]];
      if (action === "install")
        Object.assign(item, { state: "installed", version: body.version });
      if (action === "enable")
        Object.assign(item, {
          state: "running",
          packages: sample
        });
      if (action === "upgrade" || action === "rollback")
        Object.assign(item, {
          version: body.version,
          previous: item.version
        });
      if (action === "disable") Object.assign(item, { state: "installed" });
      if (action === "uninstall")
        Object.assign(item, {
          state: "absent",
          version: "",
          previous: "",
          packages: []
        });
      return snapshot();
    }
  });
}
app.use(store).use(i18n).use(ElementPlus);
app.mount("#app");
