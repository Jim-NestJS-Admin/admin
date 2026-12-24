import type { Resource } from "./adapter";

export type View = { title?: string; description?: string; columns?: string[] };

/** 只支持更改显示文本和列顺序。返回值不能提供 HTML、URL 或业务调用。 */
export function validateView(value: unknown, keys: string[]): View {
  const view = value as View;
  if (
    !view ||
    typeof view !== "object" ||
    Array.isArray(view) ||
    !Object.keys(view).length ||
    Object.keys(view).some(
      key => !["title", "description", "columns"].includes(key)
    )
  )
    throw Error("pluginManager.invalidView");
  for (const key of ["title", "description"] as const) {
    const text = view[key];
    if (
      Object.hasOwn(view, key) &&
      (typeof text !== "string" ||
        !text.trim() ||
        text.length > (key === "title" ? 80 : 240))
    )
      throw Error("pluginManager.invalidView");
  }
  if (Object.hasOwn(view, "columns")) {
    const columns = view.columns;
    if (
      !Array.isArray(columns) ||
      !columns.length ||
      columns.length > keys.length ||
      new Set(columns).size !== columns.length ||
      columns.some(key => !keys.includes(key))
    )
      throw Error("pluginManager.invalidView");
  }
  return view;
}

// srcdoc 只包含宿主引导逻辑，插件源码通过私有消息端口发送，仅在隔离 Worker 中执行一次。
// 端口不接收资源请求，不传登录信息、业务记录或当前页面 URL。
function bootstrap(nonce: string) {
  return `<!doctype html><meta http-equiv="Content-Security-Policy"
    content="default-src 'none'; script-src 'nonce-${nonce}'; worker-src blob:; connect-src 'none'; base-uri 'none'; form-action 'none'">
    <script nonce="${nonce}">
    window.addEventListener("message",event=>{
      if(event.source!==parent || event.data!=="${nonce}" || !event.ports[0])return;
      const port=event.ports[0];
      port.onmessage=({data})=>{
        port.onmessage=null;
        let worker,url;
        function finish(view){
          worker?.terminate();
          if(url)URL.revokeObjectURL(url);
          port.postMessage(view);
          port.close();
        }
        try{
          url=URL.createObjectURL(new Blob([data.source],{type:"text/javascript"}));
          // 单文件经典脚本，避免模块 Worker 对不透明来源的导入限制。
          worker=new Worker(url);
          worker.onerror=e=>{e.preventDefault();finish(null)};
          worker.onmessage=e=>finish(e.data);
          worker.postMessage(data.metadata);
        }catch{finish(null)}
      };
    },{once:true});
    </script>`;
}

export function readPluginView(resource: Resource, signal: AbortSignal) {
  const { title, fields, search, page } = resource;
  signal.throwIfAborted();
  const nonce = crypto.randomUUID().replaceAll("-", "");
  return new Promise<View>((resolve, reject) => {
    const frame = document.createElement("iframe");
    const channel = new MessageChannel();
    const timeout = window.setTimeout(fail, 2500);
    function cleanup() {
      clearTimeout(timeout);
      signal.removeEventListener("abort", fail);
      channel.port1.close();
      channel.port2.close();
      frame.remove();
    }
    function fail() {
      cleanup();
      reject(Error("pluginManager.invalidView"));
    }
    frame.hidden = true;
    frame.setAttribute("sandbox", "allow-scripts");
    frame.referrerPolicy = "no-referrer";
    signal.addEventListener("abort", fail, { once: true });
    channel.port1.onmessage = ({ data }) => {
      try {
        signal.throwIfAborted();
        const view = validateView(
          data,
          fields.map(field => field.key)
        );
        cleanup();
        resolve(view);
      } catch {
        fail();
      }
    };
    frame.onload = () => {
      if (signal.aborted || !frame.contentWindow) return fail();
      // 不透明来源没有可匹配的域名。只向刚创建的窗口交付一次性端口。
      frame.contentWindow.postMessage(nonce, "*", [channel.port2]);
      channel.port1.postMessage({
        source: page,
        metadata: {
          title,
          search,
          fields: fields.map(({ key, title, type, required }) => ({
            key,
            title,
            type,
            required
          }))
        }
      });
    };
    frame.srcdoc = bootstrap(nonce);
    document.body.append(frame);
  });
}
