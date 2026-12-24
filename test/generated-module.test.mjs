import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { createSSRApp, h } from "vue";
import { renderToString } from "vue/server-renderer";

test("生成页面到客户端的五种写操作，提交结果不明时保留原键和原请求体", async () => {
  const server = await createServer({
    configFile: false,
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, ws: false },
    resolve: {
      alias: { "@": fileURLToPath(new URL("../src", import.meta.url)) }
    }
  });
  try {
    const schema = JSON.parse(
      readFileSync(
        new URL("./fixtures/t03-user-schema.json", import.meta.url),
        "utf8"
      )
    );
    const { api, createApiClient } =
      await server.ssrLoadModule("/src/api/client.ts");
    const { generatedCrud } = await server.ssrLoadModule(
      "/src/platform/generated-crud.ts"
    );
    const { useCrud } = await server.ssrLoadModule(
      "/src/components/Crud/useCrud.ts"
    );
    const row = {
      id: "3",
      version: 4,
      username: "demo",
      nickname: "test",
      status: "enabled"
    };
    const writes = [];
    let interrupted = true;
    // 复用已生成的五种 CRUD 客户端方法，只在本次 Vite 实例内替换传输，绝不发起网络请求。
    Object.assign(
      api,
      createApiClient({
        async request(method, url, params, config) {
          const action = url.split("/").at(-1);
          if (action === "schema") return { data: schema };
          if (action === "page") return { data: { list: [row], total: 1 } };
          if (action === "info") return { data: row };
          if (method === "get") return { data: { value: {} } };
          writes.push({
            action,
            key: config.headers?.["Idempotency-Key"],
            body: JSON.stringify(params.data)
          });
          if (interrupted) throw new Error("模拟写入后响应丢失");
          return { data: row };
        }
      })
    );
    const { port } = generatedCrud("purchasingSupplier", "purchasing:supplier");
    let view;
    await renderToString(
      createSSRApp({
        setup() {
          view = useCrud(port, "test/module");
          return () => h("div");
        }
      })
    );
    await view.initialize();
    async function retry(action, execute) {
      const start = writes.length;
      interrupted = true;
      await execute(false);
      interrupted = false;
      await execute(true);
      const pair = writes.slice(start);
      assert.equal(pair.length, 2, action);
      assert.equal(pair[0].action, action);
      assert.match(pair[0].key, /^[a-f\d-]{36}$/);
      assert.deepEqual(pair[1], pair[0], action);
    }
    await view.edit();
    Object.assign(view.editor.values, { username: "demo", nickname: "test" });
    await retry("add", () => view.save());
    await view.edit(row);
    view.editor.values.nickname = "new";
    await retry("update", () => view.save());
    await retry("delete", reverse =>
      view.remove(reverse ? ["2", "3"] : ["3", "2"])
    );
    await view.showRecycled(true);
    const other = { ...row, id: "2" };
    for (const action of ["restore", "purge"]) {
      await retry(action, reverse =>
        view.recycleAction(action, reverse ? [other, row] : [row, other])
      );
    }
    assert.equal(new Set(writes.map(write => write.key)).size, 5);
    await view.showRecycled(false);
    await view.edit();
    interrupted = true;
    Object.assign(view.editor.values, { username: "demo", nickname: "test" });
    await view.save();
    view.editor.values.nickname = "changed";
    await view.save();
    assert.notEqual(writes.at(-2).key, writes.at(-1).key);
  } finally {
    await server.close();
  }
});
