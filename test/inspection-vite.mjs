import { createServer } from "vite";
const port = Number(process.argv[2]);
if (!process.send || !Number.isInteger(port) || port < 1 || port > 65535)
  throw Error("仅由巡检测试启动");
const server = await createServer({
  logLevel: "error",
  server: {
    host: "127.0.0.1",
    port: 18859,
    strictPort: true,
    open: false,
    hmr: false,
    watch: null,
    proxy: {
      "/admin/realtime/ws": { target: "http://127.0.0.1:" + port, ws: true },
      "/admin": { target: "http://127.0.0.1:" + port }
    }
  }
});
process.once("disconnect", async () => {
  await server.close();
  process.exit(0);
});
await server.listen();
process.send("ready");
