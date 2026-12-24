import { createApp, h, shallowRef } from "vue";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import { store } from "@/store";
import { i18n } from "@/plugins/i18n";
import { perm } from "@/directives/perm";
import { useUserStoreHook } from "@/store/modules/user";
import { OPERATION_PERMISSIONS } from "@/api/constants";
import JimFileViewer from "@/components/JimFileViewer/index.vue";
import { formats, otherFormats } from "@/components/JimFileViewer/model";

const selected = shallowRef<File[]>([]);
const index = shallowRef(0);
const types = { ...formats, ...otherFormats };
const app = createApp({
  setup: () => () =>
    selected.value.length && user.permissions.length
      ? h(JimFileViewer, {
          items: selected.value.map((file, i) => ({
            id: String(i),
            name: file.name,
            bytes: file.size,
            mime:
              Object.keys(types).find(
                k =>
                  types[k].toUpperCase() ===
                  file.name.split(".").pop().toUpperCase()
              ) ?? ""
          })),
          index: index.value,
          "onUpdate:index": (i: number) => {
            index.value = i;
          },
          load: async (item: { id: string }) => {
            document.body.dataset.lastLoad = item.id;
            return selected.value[Number(item.id)];
          },
          onClose: () => {
            selected.value = [];
            index.value = 0;
          },
          onDownload: () => (document.body.dataset.download = "yes")
        })
      : h("input", {
          type: "file",
          multiple: true,
          onChange: (e: Event) =>
            (selected.value = Array.from((e.target as HTMLInputElement).files))
        })
});
app.use(store).use(i18n).use(ElementPlus).directive("perm", perm);
const user = useUserStoreHook();
// 仅内存模拟会话。浏览器夹具拦截所有 API 和站外请求。
user.accessToken = crypto.randomUUID();
user.expiresAt = Date.now() + 120000;
user.permissions = OPERATION_PERMISSIONS.fileAssetDownload.slice();
window.addEventListener("test-revoke", () => (user.permissions = []));
app.mount("#app");
