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
