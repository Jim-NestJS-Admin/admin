// 只在 Vite 开发环境挂载真实组件，验收读写均留在当前页面内存。
import { createApp } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
import ElementPlus from "element-plus";
import "@/style/reset.scss";
import "@/style/index.scss";
import "@/style/tailwind.css";
import "element-plus/dist/index.css";
import { store } from "@/store";
import { i18n } from "@/plugins/i18n";
import { getPlatformConfig } from "@/config";
import { injectResponsiveStorage } from "@/utils/responsive";
import { perm } from "@/directives/perm";
import { useUserStoreHook } from "@/store/modules/user";
import { api } from "@/api/client";
import { OPERATION_PERMISSIONS } from "@/api/constants";
import Studio from "@/views/cms/content.vue";
import type { Cms } from "@/views/cms/content";
const app = createApp(Studio);
const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: "/", component: Studio }]
});
const types = [
  { id: "1", name: "新闻稿", code: "news", version: 1, enabled: true }
];
const site = {
  id: "1",
  code: "au",
  name: "澳洲站",
  locales: ["zh-CN", "en-AU"],
  defaultLocale: "zh-CN"
};
const rows: Cms["CmsEntry"][] = [];
const revisions = new Map<string, Cms["CmsDraftSave"][]>();
function save({ body: b }: { body: Cms["CmsDraftSave"] }) {
  const id = b.contentId || String(rows.length + 1);
  let row = rows.find(r => r.id === id);
  if (!row) {
    row = {
      id,
      slug: b.slug,
      channelId: b.channelId,
      typeId: b.typeId,
      editions: [],
      sort: 0
    };
    rows.unshift(row);
  }
  const key = id + b.locale;
  const history = revisions.get(key) ?? [];
  history.unshift(JSON.parse(JSON.stringify(b)));
  revisions.set(key, history);
  row.editions = row.editions.filter(e => e.locale !== b.locale);
  row.editions.push({
    locale: b.locale,
    title: b.title,
    online: false,
    status: "draft",
    version: history.length,
    translateStatus: b.translateStatus
  });
  return { data: { id } };
}
for (const title of ["夏季新品发布会", "关于我们的品牌", "年末假期配送安排"]) {
  save({
    body: {
      siteId: "1",
      locale: "zh-CN",
      typeId: "1",
      channelId: "2",
      version: 0,
      slug: "story-" + (rows.length + 1),
      sort: 0,
      title,
      body: "面向澳洲站的中文公告。",
      summary: "编辑后可以保存新的草稿。",
      extra: {},
      mediaIds: [],
      translateStatus: "reviewed",
      seo: {}
    }
  });
}
rows[1].editions[0].status = "published";
rows[1].editions[0].online = true;
rows[2].editions[0].status = "review";
for (const key of Object.keys(api))
  Object.assign(api, {
    [key]: async () => {
      throw Error("此操作未在隔离页开放");
    }
  });
const list = (items: unknown[]) => ({
  data: { list: items, total: items.length }
});
Object.assign(api, {
  cmsSitePage: async () => list([site]),
  cmsChannelTree: async () =>
    list([{ id: "2", name: "新闻中心", type: "list" }]),
  cmsContentLibrary: async () => ({
    data: { media: [], mediaTotal: 0, types }
  }),
  cmsContentPage: async ({ body }: { body: Cms["CmsContentQuery"] }) =>
    list(
      structuredClone(
        rows.filter(
          r =>
            !body.keyword ||
            r.editions.some(e => e.title.includes(body.keyword!))
        )
      )
    ),
  cmsContentConfig: async () => ({
    data: { tenantId: "1", version: 0, webhook: "", hasKey: false }
  }),
  formDefinitionCurrentPage: async () => list([]),
  workflowDefinitionPage: async () => list([]),
  cmsContentSave: save,
  cmsContentDetail: async ({ body: b }: { body: Cms["CmsEditionQuery"] }) => {
    const versions = revisions.get(b.contentId + b.locale)!;
    return {
      data: {
        ...versions[b.versionId ? versions.length - Number(b.versionId) : 0],
        version: versions.length,
        draftId: String(versions.length),
        media: [],
        history: versions.map((_, i) => ({
          id: String(versions.length - i),
          createdAt: new Date().toISOString()
        }))
      }
    };
  }
});
getPlatformConfig(app).then(async config => {
  app.use(store).use(i18n).use(router).use(ElementPlus).directive("perm", perm);
  const user = useUserStoreHook();
  user.accessToken = crypto.randomUUID();
  user.expiresAt = Date.now() + 3600000;
  user.permissions = Object.values(OPERATION_PERMISSIONS).flat();
  await router.isReady();
  injectResponsiveStorage(app, config);
  document.body.setAttribute("layout", "vertical");
  app.mount("#app");
});
