import test from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

test("插件管理按状态和目标包判定动作，缺少精确版本或摘要时不允许执行", async () => {
  const vite = await createServer({
    configFile: false,
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, ws: false },
    resolve: {
      alias: { "@": fileURLToPath(new URL("../src", import.meta.url)) }
    }
  });
  try {
    const { available, packages, stateOf, label } = await vite.ssrLoadModule(
      "/src/views/platform/plugin-manager.ts"
    );
    const row = {
      state: "running",
      version: "1.2.0",
      previous: "1.1.0",
      packages: ["1.2.0", "1.3.0", "1.10.0", "1.1.0"].map((version, index) => ({
        version,
        digest: String(index).repeat(64)
      }))
    };
    const versions = action => packages(row, action).map(p => p.version);
    assert.deepEqual(versions("upgrade"), ["1.10.0", "1.3.0"]);
    assert.deepEqual(versions("rollback"), ["1.1.0"]);
    assert.deepEqual(versions("install"), [
      "1.10.0",
      "1.3.0",
      "1.2.0",
      "1.1.0"
    ]);
    for (const action of ["enable", "disable", "uninstall"]) {
      assert.deepEqual(versions(action), ["1.2.0"]);
    }
    const actions = () =>
      available(row).filter(action => packages(row, action).length);
    assert.deepEqual(actions(), ["upgrade", "rollback", "disable"]);
    row.previous = "1.0.0";
    assert.deepEqual(actions(), ["upgrade", "disable"]);
    row.previous = row.version;
    assert.deepEqual(versions("rollback"), []);
    row.state = "installed";
    assert.deepEqual(actions(), ["enable", "uninstall"]);
    row.state = "fault";
    assert.equal(label("enable", row), "restart");
    assert.deepEqual(actions(), ["enable", "disable"]);
    row.packages[0].digest = "";
    assert.deepEqual(actions(), []);
    row.state = "absent";
    assert.equal(stateOf(row), "absent");
    assert.deepEqual(actions(), ["install"]);
    row.packages = [];
    assert.equal(stateOf(row), "missing");
    assert.deepEqual(actions(), []);
  } finally {
    await vite.close();
  }
});
