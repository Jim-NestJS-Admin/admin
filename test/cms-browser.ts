// 只在 Vite 开发环境挂载真实组件，验收读写均留在当前页面内存。
import { createApp, h } from "vue";
import { createMemoryHistory, createRouter, RouterView } from "vue-router";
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
import { persistMedia, type Cms } from "@/views/cms/content";
import cover from "@/assets/login/bg.png?url";
const app = createApp({ render: () => h(RouterView) });
const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: "/", component: Studio }]
});
const types: Cms["CmsTypeItem"][] = [
  {
    id: "2",
    code: "home",
    name: "首页",
    mode: "single",
    formId: "43",
    version: 1,
    enabled: true
  },
  {
    id: "3",
    code: "about",
    name: "关于我们",
    mode: "single",
    version: 1,
    enabled: true
  },
  {
    id: "4",
    code: "contact",
    name: "联系我们",
    mode: "single",
    version: 1,
    enabled: true
  },
  {
    id: "1",
    name: "常见问题",
    code: "faq",
    mode: "collection",
    formId: "42",
    version: 1,
    enabled: true
  },
  {
    id: "5",
    code: "news",
    name: "新闻资讯",
    mode: "collection",
    version: 1,
    enabled: true
  },
  {
    id: "6",
    code: "partners",
    name: "合作伙伴",
    mode: "collection",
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
      sort: b.sort
    };
    rows.unshift(row);
  }
  const key = id + b.locale;
  const history = revisions.get(key) ?? [];
  history.unshift(JSON.parse(JSON.stringify(b)));
  revisions.set(key, history);
  const prior = row.editions.find(e => e.locale === b.locale);
  row.editions = row.editions.filter(e => e.locale !== b.locale);
  row.editions.push({
    locale: b.locale,
    title: b.title,
    online: prior?.online ?? false,
    status: "draft",
    version: (prior?.version ?? 0) + 1,
    translateStatus: b.translateStatus
  });
  return { data: { id } };
}
const files = new Map<string, File>();
const assets: (Cms["CmsMediaItem"] & { siteId: string })[] = [];
const menus = new Map<string, Cms["CmsMenuView"]>();
for (const site of sites) {
  const au = site.code === "au",
    lang = site.defaultLocale;
  const city = au ? "Sydney" : "Singapore",
    place = au ? "悉尼" : "新加坡";
  for (const type of types.filter(m => m.id !== "1" && m.id !== "6")) {
    const home = type.code === "home";
    const title = home
      ? "Studio " + city
      : type.code === "about"
        ? "About us"
        : type.code === "contact"
          ? "Visit our studio"
          : city + " showroom opens";
    const draft: Cms["CmsDraftSave"] = {
      siteId: site.id,
      locale: lang,
      typeId: type.id,
      slug: type.code,
      sort: 0,
      title,
      version: 0,
      summary: home ? "" : "Studio · " + city,
      body: home ? "" : "Meet our local team in " + city + ".",
      extra: home
        ? {
            hero: "Discover our " + city + " showroom",
            intro:
              "Explore new collections and get advice from our local team.",
            linkText: "Plan a visit",
            linkPath: "/contact"
          }
        : {},
      seo: {
        title: title + " | " + city,
        description: "Explore the latest collections in " + city + ".",
        keywords: "design, " + city
      },
      mediaIds: [],
      translateStatus: "reviewed"
    };
    const id = save({ body: draft }).data.id;
    if (type.code !== "contact")
      save({
        body: {
          ...draft,
          contentId: id,
          locale: "zh-CN",
          title: home
            ? place + "设计工作室"
            : type.code === "about"
              ? "关于我们"
              : place + "展厅开幕",
          summary: home ? "" : place + "设计工作室",
          body: home ? "" : "欢迎预约参观" + place + "展厅。",
          extra: home
            ? {
                hero: "探索" + place + "展厅",
                intro: "查看新品系列，获取本地团队的专业建议。",
                linkText: "预约到店",
                linkPath: "/contact"
              }
            : {},
          seo: {
            title: place + "设计工作室",
            description: "探索" + place + "最新系列。",
            keywords: "设计，" + place
          }
        }
      });
    for (const e of rows[0].editions) {
      e.status = "published";
      e.online = true;
    }
  }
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
      contentId: "menu" + site.id + slot,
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
  cmsContentSchema: async ({ body }: { body: { id: string } }) => {
    const home = types.find(m => m.id === body.id)?.formId === "43";
    const schema = home
      ? [
          ["hero", "首屏标题"],
          ["intro", "首屏介绍"],
          ["linkText", "按钮文字"],
          ["linkPath", "跳转地址"]
        ]
      : [["answer", "回答"]];
    return {
      data: {
        fields: schema.map(([field, title]) => ({
          field,
          title,
          component: "input",
          type: "string",
          required: true,
          visible: true,
          options: [],
          validation: {}
        })),
        designer: {
          schemaVersion: 1,
          option: { form: { labelPosition: "top" } },
          rule: schema.map(([field, title]) => ({
            type: "input",
            field,
            title,
            props:
              field === "answer" || field === "intro"
                ? { type: "textarea", rows: 3 }
                : {},
            $required: true
          }))
        }
      }
    };
  },
  cmsContentType: async ({ body }: { body: Cms["CmsTypeSave"] }) => {
    const id = body.id ?? String(types.length + 1);
    const index = types.findIndex(m => m.id === id);
    types.splice(index < 0 ? types.length : index, index < 0 ? 0 : 1, {
      ...body,
      id,
      mode: body.mode ?? "collection",
      version: (body.version ?? 0) + 1
    });
    return { data: { id } };
  },
  cmsContentLibrary: async ({ body }: { body: Cms["CmsContentQuery"] }) => {
    const media = assets.filter(
      m => m.siteId === body.siteId && m.name.includes(body.keyword || "")
    );
    return {
      data: { media, mediaTotal: media.length, types: structuredClone(types) }
    };
  },
  fileAssetUpload: async ({ body }: { body: { file: File } }) => {
    const id = String(files.size + 1);
    files.set(id, body.file);
    return { data: { id } };
  },
  fileAssetDownload: async ({ body }: { body: { id: string } }) =>
    files.get(body.id),
  cmsContentMedia: async ({ body }: { body: Cms["CmsMediaSave"] }) => {
    const file = files.get(body.fileId)!;
    const id = body.id ?? String(assets.length + 1);
    const index = assets.findIndex(m => m.id === id);
    assets.splice(index < 0 ? assets.length : index, index < 0 ? 0 : 1, {
      ...body,
      id,
      version: (body.version ?? 0) + 1,
      mime: file.type,
      bytes: file.size
    });
    return { data: { id } };
  },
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
  formDefinitionCurrentPage: async () =>
    list([
      { id: "42", name: "FAQ 问答", revision: 1 },
      { id: "43", name: "首页首屏", revision: 1 }
    ]),
  workflowDefinitionPage: async () => list([]),
  cmsContentSave: save,
  cmsContentDetail: async ({ body: b }: { body: Cms["CmsEditionQuery"] }) => {
    const versions = revisions.get(b.contentId + b.locale)!;
    return {
      data: {
        ...versions[b.versionId ? versions.length - Number(b.versionId) : 0],
        version: rows
          .find(r => r.id === b.contentId)
          ?.editions.find(e => e.locale === b.locale)?.version,
        draftId: String(versions.length),
        media: assets.filter(
          m => m.siteId === b.siteId && versions[0].mediaIds.includes(m.id)
        ),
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
  // 用项目内图片走一遍文件上传和媒体登记，两个接口都只写入上方的内存集合。
  const blob = await (await fetch(cover)).blob();
  const file = new File([blob], "Sydney.png", { type: blob.type });
  const site = sites.find(s => s.code === "au")!;
  const asset = await persistMedia(
    { siteId: site.id, name: file.name, fileId: "", folder: "首页", alt: {} },
    file,
    () => true
  );
  const home = rows.find(r => r.siteId === site.id && r.slug === "home")!;
  revisions.get(home.id + site.defaultLocale)![0].mediaIds = [asset!.data.id];
  await router.isReady();
  injectResponsiveStorage(app, config);
  document.body.setAttribute("layout", "vertical");
  app.mount("#app");
});
