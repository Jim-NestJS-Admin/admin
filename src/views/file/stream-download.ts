import { getAdapter, type AxiosAdapter } from "axios";

type SavePicker = (options: {
  suggestedName: string;
}) => Promise<FileSystemFileHandle>;

// 在用户点击时选择目标，仍由生成客户端负责鉴权、会话刷新和请求取消。
export async function downloadTarget(
  name: string,
  bytes: number,
  signal: AbortSignal
): Promise<AxiosAdapter | undefined> {
  const picker = (window as Window & { showSaveFilePicker?: SavePicker })
    .showSaveFilePicker;
  if (!picker || !(bytes > 10 * 1024 * 1024)) return;
  const target = await picker.call(window, { suggestedName: name });
  signal.throwIfAborted();
  return async config => {
    const response = await getAdapter("fetch")({
      ...config,
      responseType: "stream",
      validateStatus: () => true
    });
    const data: ReadableStream<Uint8Array> = response.data;
    const type = String(response.headers["content-type"]);
    if (
      response.status !== 200 ||
      !type.startsWith("application/octet-stream")
    ) {
      const length = Number(response.headers["content-length"]);
      if (/json/i.test(type) && length > 0 && length <= 65536)
        response.data = await new Response(data, {
          headers: { "Content-Type": type }
        }).blob();
      else await data.cancel();
      throw { response };
    }
    let received = 0;
    const checked = data.pipeThrough(
      new TransformStream<Uint8Array, Uint8Array>({
        transform(chunk, controller) {
          received += chunk.byteLength;
          if (received > bytes) throw new Error();
          controller.enqueue(chunk);
        },
        flush() {
          if (received !== bytes) throw new Error();
        }
      })
    );
    try {
      signal.throwIfAborted();
      await checked.pipeTo(await target.createWritable(), { signal });
    } finally {
      if (!checked.locked) await checked.cancel().catch(() => undefined);
    }
    return { ...response, data: new Blob() };
  };
}
