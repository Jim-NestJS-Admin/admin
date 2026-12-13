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

const { languageTag, possibleFallbacks, defaultLanguage, loadLanguages } =
  await vite.ssrLoadModule("/src/views/cms/catalog.ts");
const { parentPaths, parentOptions, loadSites, siteQuery, validateChannel } =
  await vite.ssrLoadModule("/src/views/cms/channels.ts");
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
