import test, { after } from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
const vite = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, ws: false },
  resolve: { alias: { "@": fileURLToPath(new URL("../src", import.meta.url)) } }
});
after(() => vite.close());

const { createCmsView } = await vite.ssrLoadModule("/src/platform/cms-view.ts");
const { groupsFor, currentGroup, matchesGroup, initialSlug, translatedTitle } =
  await vite.ssrLoadModule("/src/views/cms/workspace.ts");
const { languageTag, possibleFallbacks, defaultLanguage, loadLanguages } =
  await vite.ssrLoadModule("/src/views/cms/catalog.ts");
const { parentPaths, parentOptions, loadSites, siteQuery, validateChannel } =
  await vite.ssrLoadModule("/src/views/cms/channels.ts");

test("CMS 按登录会话加载页面，平台和缺失租户均不进入业务表单", async () => {
  let tenant = null;
  let loads = 0;
  const view = createCmsView(
    () => tenant,
    async () => "guide"
  )(async () => ++loads);
  assert.equal(await view(), "guide");
  tenant = { platform: true };
  assert.equal(await view(), "guide");
  assert.equal(loads, 0);
  tenant = { platform: false };
  assert.equal(await view(), 1);
  tenant = { platform: true };
  assert.equal(await view(), "guide");
  assert.equal(loads, 1);
});

test("语言代码规范化且剔除回退链上的循环候选", () => {
  assert.equal(languageTag("EN-sg"), "en-SG");
  assert.equal(languageTag("en_US"), undefined);
  const options = [
    { code: "en" },
    { code: "en-SG", fallback: "en" },
    { code: "en-AU", fallback: "en-SG" },
    { code: "zh-CN" }
  ];
  assert.deepEqual(
    possibleFallbacks(options, "EN").map(x => x.code),
    ["zh-CN"]
  );
});
test("单语言默认选中，多选保留有效默认项并清除失效项", () => {
  assert.equal(defaultLanguage(["en"], undefined), "en");
  assert.equal(defaultLanguage(["en", "fr"], "fr"), "fr");
  assert.equal(defaultLanguage(["en", "fr"], "de"), undefined);
  assert.equal(defaultLanguage([], "en"), undefined);
});
test("语言目录读取所有分页，跳过不可见的语言代码及掩码名称", async () => {
  const data = await loadLanguages(new AbortController().signal, {
    cmsLocalePage: async ({ body }) => ({
      data: {
        total: 3,
        list:
          body.page === 1
            ? [
                { code: "en", name: "English" },
                { code: "fr", _fieldState: { code: "hidden" } }
              ]
            : [
                {
                  code: "zh-CN",
                  name: "masked",
                  _fieldState: { name: "masked" }
                }
              ]
      }
    })
  });
  assert.deepEqual(
    data.map(x => x.label),
    ["English (en)", "zh-CN"]
  );
});

test("上级选择排除自己和整棵子树，不泄露不可见栏目名", () => {
  const rows = [
    { id: "1", name: "网站" },
    { id: "2", name: "栏目", parentId: "1" },
    { id: "3", name: "子栏目", parentId: "2" },
    { id: "4", name: "隐藏", parentId: "1", _fieldState: { name: "hidden" } }
  ];
  const nodes = parentOptions(rows, "2");
  assert.equal(nodes[0].label, "网站");
  assert.deepEqual(
    nodes[0].__crudTreeChildren.map(x => x.label),
    ["4"]
  );
  assert.deepEqual(parentPaths(nodes), [
    { label: "网站", value: "1" },
    { label: "网站 / 4", value: "4" }
  ]);
  assert.equal(rows.length, 4);
});
test("站点目录翻页和字段权限，搜索条件始终使用已选站点", async () => {
  const result = await loadSites(new AbortController().signal, {
    cmsSitePage: async ({ body }) => ({
      data: {
        total: 2,
        list:
          body.page === 1
            ? [{ id: "1", name: "甲", code: "site" }]
            : [
                {
                  id: "2",
                  name: "乙",
                  code: "B",
                  _fieldState: { name: "masked" }
                }
              ]
      }
    })
  });
  assert.deepEqual(
    result.map(x => x.label),
    ["甲 · site", "B"]
  );
  const query = { search: "news", equality: { siteId: "1", type: "page" } };
  assert.deepEqual(siteQuery(query, "2"), {
    search: "news",
    equality: { siteId: "2", type: "page" }
  });
  assert.equal(query.equality.siteId, "1");
});
test("路径与外链校验，允许普通页面清空外链", () => {
  for (const linkUrl of [
    null,
    "javascript:alert(1)",
    "//example.org",
    "https://user:pass@example.org",
    "https://example.org/a b"
  ])
    assert.ok(validateChannel({ type: "external", linkUrl }, {}).linkUrl);
  assert.ok(validateChannel({ slug: "a/b" }, {}).slug);
  assert.deepEqual(validateChannel({ type: "page", linkUrl: null }, {}), {});
  assert.deepEqual(
    validateChannel(
      {
        type: "external",
        slug: "help-center",
        linkUrl: "https://example.org/help"
      },
      {}
    ),
    {}
  );
});

const models = [
  { id: "1", mode: "collection", name: "常见问题", code: "faq", enabled: true },
  {
    id: "2",
    mode: "single",
    name: "联系我们",
    code: "contact",
    enabled: false
  },
  { id: "3", mode: "single", name: "首页", code: "home", enabled: true }
];
test("网站配置和业务列表按模型自动分组，不串组，停用项可查看且排在最后", () => {
  const pages = groupsFor(models, "single");
  assert.deepEqual(
    pages.map(m => m.id),
    ["3", "2"]
  );
  assert.deepEqual(
    groupsFor(models, "collection").map(m => m.id),
    ["1"]
  );
  assert.equal(currentGroup(pages, "1").id, "3");
  assert.equal(currentGroup(pages, "2").id, "2");
  assert.equal(currentGroup([], "2"), undefined);
});
test("分组搜索兼容中文和大小写编码", () => {
  assert.ok(matchesGroup(models[0], "问题"));
  assert.ok(matchesGroup(models[0], " FAQ "));
  assert.equal(matchesGroup(models[1], "首页"), false);
});
test("单页默认采用模型编码，列表每条路径独立且符合 48 字符限制", () => {
  assert.equal(initialSlug(models[2]), "home");
  const model = { ...models[0], code: "A".repeat(48) };
  const first = initialSlug(model);
  assert.match(first, /^[a-z0-9][a-z0-9_-]{0,47}$/);
  assert.notEqual(first, initialSlug(model));
});
test("列表标题先显示实际译文，缺译时展示本站原文，保持真实缺译状态", () => {
  const item = {
    slug: "q",
    editions: [
      { locale: "en-AU", title: "AU" },
      { locale: "zh-CN", title: "中文" }
    ]
  };
  assert.equal(translatedTitle(item, "zh-CN", "en-AU"), "中文");
  assert.equal(translatedTitle(item, "fr", "zh-CN"), "中文");
  assert.equal(translatedTitle({ ...item, editions: [] }, "zh-CN"), "q");
  assert.equal(item.editions.length, 2);
});
