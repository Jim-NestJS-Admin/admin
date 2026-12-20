// 只接受后端隔离验收父进程分配的两个回环端口，页面和 API 保持同源。
import assert from "node:assert/strict";
import { request } from "node:http";
import { createServer } from "vite";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
const env = process.env;
assert(
  process.connected && env.JIM_LIVE_MENU === "1" && env.JIM_CLUSTER_TEST === "1"
);
const ports = env.JIM_LIVE_APIS.split(",").map(Number);
const port = Number(env.JIM_LIVE_PORT);
assert(ports.length === 2 && new Set([...ports, port]).size === 3);
for (const p of [...ports, port])
  assert(Number.isInteger(p) && p >= 1024 && p <= 65535);
const host = "127.0.0.1";
env.VITE_ADMIN_PROXY_TARGET = "http://" + host + ":" + ports[0];
const cacheDir = await mkdtemp(join(tmpdir(), "jim-vite-"));
let index = 0;
let vite;
try {
  vite = await createServer({
    cacheDir,
    server: { host, port, strictPort: true, open: false },
    plugins: [
      {
        name: "jim-test-cluster",
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (!req.url.startsWith("/admin/")) return next();
            const node = index++ % 2;
            const api = request(
              {
                host,
                port: ports[node],
                method: req.method,
                path: req.url,
                headers: req.headers
              },
              response => {
                res.writeHead(response.statusCode, {
                  ...response.headers,
                  "x-jim-test-node": node ? "b" : "a"
                });
                response.on("error", () => res.destroy());
                response.pipe(res);
              }
            );
            api.on("error", () => {
              if (!res.headersSent) res.writeHead(502);
              res.end();
            });
            res.on("close", () => api.destroy());
            req.pipe(api);
          });
        }
      }
    ]
  });
  await vite.listen();
  await import("./live-menu.mjs");
} finally {
  await vite?.close();
  await rm(cacheDir, { recursive: true, force: true, maxRetries: 3 });
}
