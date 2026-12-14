// 只在 Vite 开发环境挂载真实组件，验收读写均留在当前页面内存。
import { createApp } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
import ElementPlus from "element-plus";
import zhCn from "element-plus/es/locale/lang/zh-cn";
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
  {
    id: "1",
    name: "常见问题 · FAQ",
    code: "faq",
    mode: "collection",
    formId: "42",
    version: 1,
    enabled: true
  }
];
const sites = [
  {
    id: "1",
    code: "au",
    name: "澳洲站",
    locales: ["en-AU", "zh-CN"],
    defaultLocale: "en-AU",
    fallbackToDefault: true
  },
  {
    id: "2",
    code: "sg",
    name: "新加坡站",
    locales: ["en-SG", "zh-CN"],
    defaultLocale: "en-SG",
    fallbackToDefault: false
  }
];
const rows: (Cms["CmsEntry"] & { siteId: string })[] = [];
const revisions = new Map<string, Cms["CmsDraftSave"][]>();
function save({ body: b }: { body: Cms["CmsDraftSave"] }) {
  const id = b.contentId || String(rows.length + 1);
  let row = rows.find(r => r.id === id);
  if (!row) {
    row = {
      id,
      siteId: b.siteId,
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
const menus = new Map<string, Cms["CmsMenuView"]>();
for (const site of sites) {
  const au = site.code === "au",
    lang = site.defaultLocale;
  const pairs = [
    [
      "shipping",
      "How long does delivery take?",
      au
        ? "2–5 business days across Australia."
        : "Next business day within Singapore.",
      "配送需要多久？",
      au
        ? "澳大利亚境内通常需要 2 到 5 个工作日。"
        : "新加坡境内通常下一个工作日送达。"
    ],
    [
      "pickup",
      "Where can I collect my order?",
      au ? "Sydney showroom" : "Singapore showroom",
      "可以在哪里自提？",
      au ? "悉尼展厅" : "新加坡展厅"
    ],
    [
      "returns",
      "How do I request a return?",
      au ? "Contact the AU support team." : "Contact our Singapore office.",
      "如何申请退货？",
      ""
    ]
  ];
  for (const [slug, q, a, cn, answer] of pairs.reverse()) {
    const draft = {
      siteId: site.id,
      locale: lang,
      typeId: "1",
      version: 0,
      slug,
      sort: 0,
      title: q,
      body: "",
      summary: "",
      extra: { answer: a },
      mediaIds: [],
      translateStatus: "reviewed" as const,
      seo: {}
    };
    const contentId = save({ body: draft }).data.id;
    if (answer)
      save({
        body: {
          ...draft,
          contentId,
          locale: "zh-CN",
          title: cn,
          extra: { answer }
        }
      });
    for (const e of rows[0].editions) {
      e.status = "published";
      e.online = true;
    }
  }
  for (const slot of ["header", "footer"] as const) {
    const nav = (
      id: string,
      parent: string,
      en: string,
      zh: string,
      target: string
    ): Cms["CmsMenuNode"] => ({
      id,
      parent,
      kind: target ? "path" : "group",
      target,
      labels: { [lang]: en, "zh-CN": zh },
      links: {},
      hidden: []
    });
    menus.set(site.id + slot, {
      siteId: site.id,
      slot,
      locale: lang,
      version: 2,
      contentId: site.id + (slot === "header" ? "10" : "20"),
      translation: {
        locale: lang,
        title: slot,
        online: true,
        status: "published",
        translateStatus: "reviewed",
        version: 2
      },
      items:
        slot === "header"
          ? [
              nav("home", "", "Home", "首页", "/"),
              nav("help", "", "Help centre", "帮助中心", ""),
              nav("faq", "help", "FAQ", "常见问题", "/faq"),
              nav(
                "store",
                "help",
                au ? "Sydney showroom" : "Singapore showroom",
                au ? "悉尼展厅" : "新加坡展厅",
                "/pickup"
              )
            ]
          : [nav("faq", "", "FAQ", "常见问题", "/faq")]
    });
  }
}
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
  cmsSitePage: async () => list(sites),
  cmsChannelTree: async () => list([]),
  cmsMenuRead: async ({ body }: { body: Cms["CmsMenuQuery"] }) => ({
    data: structuredClone(menus.get(body.siteId + body.slot))
  }),
  cmsMenuSave: async ({ body }: { body: Cms["CmsMenuSave"] }) => {
    const m = menus.get(body.siteId + body.slot)!;
    m.items = JSON.parse(JSON.stringify(body.items));
    m.version++;
    m.translation!.status = "draft";
    return { data: { id: m.contentId } };
  },
  cmsContentAction: async ({ body }: { body: Cms["CmsAction"] }) => {
    const m = [...menus.values()].find(m => m.contentId === body.contentId);
    const e =
      m?.translation ??
      rows
        .find(r => r.id === body.contentId)
        ?.editions.find(e => e.locale === body.locale);
    if (!e) throw Error("没有记录");
    e.online = body.action === "publish";
    e.status = e.online ? "published" : "offline";
    e.version++;
    if (m) m.version++;
    return { data: {} };
  },
  cmsContentSchema: async () => ({
    data: {
      fields: [
        {
          field: "answer",
          title: "回答",
          component: "input",
          type: "string",
          required: true,
          visible: true,
          options: [],
          validation: {}
        }
      ],
      designer: {
        schemaVersion: 1,
        rule: [
          {
            type: "input",
            field: "answer",
            title: "回答",
            props: { type: "textarea", rows: 4 },
            $required: true
          }
        ]
      }
    }
  }),
  cmsContentLibrary: async () => ({
    data: { media: [], mediaTotal: 0, types }
  }),
  cmsContentPage: async ({ body }: { body: Cms["CmsContentQuery"] }) =>
    list(
      structuredClone(
        rows.filter(r => {
          const edition = r.editions.find(e => e.locale === body.locale);
          return (
            r.siteId === body.siteId &&
            (!body.typeId || r.typeId === body.typeId) &&
            (!body.keyword ||
              r.editions.some(e => e.title.includes(body.keyword!)) ||
              r.slug.includes(body.keyword)) &&
            (!body.filter ||
              (body.filter === "missing"
                ? !edition
                : body.filter === "published"
                  ? edition?.online
                  : edition?.translateStatus === "stale"))
          );
        })
      )
    ),
  cmsContentConfig: async () => ({
    data: { tenantId: "1", version: 0, webhook: "", hasKey: false }
  }),
  formDefinitionCurrentPage: async () => list([{ id: "42", name: "FAQ 问答" }]),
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
  app
    .use(store)
    .use(i18n)
    .use(router)
    .use(ElementPlus, { locale: zhCn })
    .directive("perm", perm);
  const user = useUserStoreHook();
  user.accessToken = crypto.randomUUID();
  user.expiresAt = Date.now() + 3600000;
  user.permissions = Object.values(OPERATION_PERMISSIONS).flat();
  await router.isReady();
  injectResponsiveStorage(app, config);
  document.body.setAttribute("layout", "vertical");
  app.mount("#app");
});
