// 仅供本机测试。用页面会话保存已确认的偏移量，模拟刷新后连接同一个上传会话。
import { createApp } from "vue";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import { store } from "@/store";
import { i18n } from "@/plugins/i18n";
import { perm } from "@/directives/perm";
import { useUserStoreHook } from "@/store/modules/user";
import { api } from "@/api/client";
import { RequestFailure } from "@/utils/http";
import { normalizeFailure } from "@/platform/policy.mjs";
import { OPERATION_PERMISSIONS } from "@/api/constants";
import FileUpload from "@/views/file/FileUpload.vue";
import UploadPolicy from "@/views/file/UploadPolicy.vue";
const offset = () => Number(sessionStorage.getItem("offset") ?? 0);
const el = document.body.dataset;
const policy = {
  maxMiB: 500,
  extensions: ["jpg", "png", "mp4", "docx"],
  supported: ["jpg", "png", "mp4", "docx", "zip"]
};
Object.assign(api, {
  fileUploadPolicy: async () => {
    if (el.offline) throw Error();
    return { data: structuredClone(policy) };
  },
  fileStoragePolicy: async () => ({ data: structuredClone(policy) }),
  fileUploadPolicySave: async ({ body }) => {
    Object.assign(policy, body);
    el.savedPolicy = JSON.stringify(policy);
    return { data: structuredClone(policy) };
  },
  fileUploadStart: async ({ body }) => {
    el.start = String(offset());
    el.digest = body.sha256;
    el.extension = body.extension;
    return {
      data: {
        uploadId: "fixture",
        offset: offset(),
        partSize: body.bytes > 10485760 ? 4194304 : 1024
      }
    };
  },
  fileUploadPart: async (
    { query, body }: { query: { offset: number }; body: { file: Blob } },
    config: { signal: AbortSignal }
  ) => {
    await new Promise(resolve => setTimeout(resolve, 350));
    config.signal.throwIfAborted();
    if (sessionStorage.getItem("fail")) {
      sessionStorage.removeItem("fail");
      throw Error("模拟断线");
    }
    if (query.offset !== offset()) throw Error("偏移冲突");
    const next = query.offset + body.file.size;
    el.maxPart = String(Math.max(Number(el.maxPart || 0), body.file.size));
    sessionStorage.setItem("offset", String(next));
    return { data: { offset: next } };
  },
  fileUploadCancel: async () => {
    sessionStorage.clear();
    el.cancelled = "yes";
  },
  fileUploadFinish: async () => {
    if (sessionStorage.getItem("invalidFormat")) {
      throw new RequestFailure(
        normalizeFailure({
          response: {
            status: 400,
            data: { code: 4000, message: "文件格式不符" }
          }
        })
      );
    }
    if (sessionStorage.getItem("finishTimeout")) {
      sessionStorage.removeItem("finishTimeout");
      throw Error("模拟丢失合并回执");
    }
    el.saved = String(offset());
    el.count = String(Number(el.count || 0) + 1);
    sessionStorage.clear();
  }
});
const app = createApp(FileUpload);
app.use(store).use(i18n).use(ElementPlus).directive("perm", perm);
const user = useUserStoreHook();
user.accessToken = crypto.randomUUID();
user.expiresAt = Date.now() + 120000;
user.permissions = Object.values(OPERATION_PERMISSIONS).flat();
window.addEventListener("test-revoke", () => (user.permissions = []));
app.mount("#app");
const settings = createApp(UploadPolicy);
settings.use(store).use(i18n).use(ElementPlus).directive("perm", perm);
settings.mount(document.body.appendChild(document.createElement("div")));
