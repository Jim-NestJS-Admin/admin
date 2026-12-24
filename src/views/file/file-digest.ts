import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";

// 单次最多读取 1 MiB，每段异步读取让浏览器有机会响应取消和重绘。
export async function fileDigest(
  file: Blob,
  signal: AbortSignal,
  progress: (percent: number) => void
) {
  const hash = sha256.create();
  const size = 1024 * 1024;
  try {
    for (let offset = 0; offset < file.size; offset += size) {
      signal.throwIfAborted();
      const part = await file.slice(offset, offset + size).arrayBuffer();
      signal.throwIfAborted();
      hash.update(new Uint8Array(part));
      progress(Math.floor((100 * (offset + part.byteLength)) / file.size));
    }
    return bytesToHex(hash.digest());
  } finally {
    hash.destroy();
  }
}
