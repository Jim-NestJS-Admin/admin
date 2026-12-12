import { getPluginsList } from "./build/plugins";
import { include, exclude } from "./build/optimize";
import { type UserConfigExport, type ConfigEnv, loadEnv } from "vite";
import {
  root,
  alias,
  wrapperEnv,
  pathResolve,
  __APP_INFO__
} from "./build/utils";

export default ({ mode }: ConfigEnv): UserConfigExport => {
  const proxyTarget = loadEnv(mode, root).VITE_ADMIN_PROXY_TARGET;
  const { VITE_CDN, VITE_PORT, VITE_COMPRESSION, VITE_PUBLIC_PATH } =
    wrapperEnv(loadEnv(mode, root));
  return {
    base: VITE_PUBLIC_PATH,
    root,
    // 避免测试启动的独立 Vite 实例覆盖开发服务器正在使用的依赖缓存。
    cacheDir: "node_modules/.vite-admin",
    resolve: {
      alias: [
        // 上游默认产物内嵌旧编辑器/依赖，改用同版本源码让安全覆盖实际进入构建。
        {
          find: /^@form-create\/designer$/,
          replacement: pathResolve(
            "./node_modules/@form-create/designer/src/index.js",
            import.meta.url
          )
        },
        {
          find: /^@form-create\/component-wangeditor$/,
          replacement: pathResolve(
            "./src/components/FormDesigner/UnsupportedRichText.ts",
            import.meta.url
          )
        },
        ...Object.entries(alias).map(([find, replacement]) => ({
          find,
          replacement
        }))
      ]
    },
    // 服务端渲染
    server: {
      // 端口号
      port: VITE_PORT,
      host: "127.0.0.1",
      // 本地跨域代理 https://cn.vitejs.dev/config/server-options.html#server-proxy
      proxy: proxyTarget
        ? {
            "/admin/realtime/ws": {
              target: proxyTarget,
              ws: true,
              changeOrigin: false
            },
            "/admin": { target: proxyTarget, changeOrigin: false },
            "/oauth": { target: proxyTarget, changeOrigin: false },
            "/mcp": { target: proxyTarget, changeOrigin: false },
            "/.well-known": { target: proxyTarget, changeOrigin: false }
          }
        : {},
      // 预热文件以提前转换和缓存结果，降低启动期间的初始页面加载时长并防止转换瀑布
      warmup: {
        clientFiles: ["./index.html", "./src/{views,components}/*"]
      }
    },
    plugins: getPluginsList(VITE_CDN, VITE_COMPRESSION),
    // https://cn.vitejs.dev/config/dep-optimization-options.html#dep-optimization-options
    optimizeDeps: {
      include,
      exclude
    },
    build: {
      // https://cn.vitejs.dev/guide/build.html#browser-compatibility
      target: "es2015",
      sourcemap: false,
      // 消除打包大小超过500kb警告
      chunkSizeWarningLimit: 4000,
      rollupOptions: {
        input: {
          index: pathResolve("./index.html", import.meta.url)
        },
        // 静态资源分类打包
        output: {
          chunkFileNames: "static/js/[name]-[hash].js",
          entryFileNames: "static/js/[name]-[hash].js",
          assetFileNames: "static/[ext]/[name]-[hash].[ext]"
        }
      }
    },
    define: {
      __INTLIFY_PROD_DEVTOOLS__: false,
      __APP_INFO__: JSON.stringify(__APP_INFO__)
    }
  };
};
