function directory(data: ArrayBuffer) {
  const view = new DataView(data);
  const u16 = (pos: number) => view.getUint16(pos, true);
  const u32 = (pos: number) => view.getUint32(pos, true);
  const end = data.byteLength - 22;
  if (u32(end) !== 0x06054b50 || u16(end + 10) > 512) throw Error();
  let cursor = u32(end + 16);
  const entries = new Map<
    string,
    { start: number; size: number; raw: number; method: number }
  >();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  for (let n = 0; n < u16(end + 10); n++) {
    if (u32(cursor) !== 0x02014b50) throw Error();
    const nameLength = u16(cursor + 28);
    const name = decoder.decode(new Uint8Array(data, cursor + 46, nameLength));
    const local = u32(cursor + 42);
    const start = local + 30 + u16(local + 26) + u16(local + 28);
    const method = u16(cursor + 10);
    const size = u32(cursor + 20);
    const raw = u32(cursor + 24);
    if (
      u32(local) !== 0x04034b50 ||
      u16(local + 6) & 1 ||
      method !== u16(local + 8) ||
      start + size > u32(end + 16) ||
      name !==
        decoder.decode(new Uint8Array(data, local + 30, u16(local + 26))) ||
      entries.has(name)
    )
      throw Error();
    entries.set(name, { start, size, raw, method });
    cursor += 46 + nameLength + u16(cursor + 30) + u16(cursor + 32);
  }
  if (cursor !== end) throw Error();
  return entries;
}

// 完整渲染会同时展开各页，先校验目录和解压总量。
export async function richFormat(blob: Blob) {
  if (!blob.size || blob.size > 10 * 1024 * 1024) return;
  const entries = directory(await blob.arrayBuffer());
  if (!entries.has("[Content_Types].xml") || !entries.has("_rels/.rels"))
    return;
  let total = 0;
  for (const { raw } of entries.values()) {
    total += raw;
    if (total > 16 * 1024 * 1024) return;
  }
  if (entries.has("xl/workbook.xml")) return "xlsx";
  if (entries.has("word/document.xml")) return "docx";
  if (entries.has("ppt/presentation.xml")) return "pptx";
}
