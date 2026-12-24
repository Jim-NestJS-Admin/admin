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

const {
  previewType,
  imagePreviewBlob,
  readableSize,
  storageBody,
  detailFields
} = await vite.ssrLoadModule("/src/views/file/model.ts");
test("CMS 按媒体记录恢复二进制图片预览，拒绝空文件和非图片", async () => {
  const bytes = new Uint8Array([137, 80, 78, 71]);
  const data = new Blob([bytes], { type: "application/octet-stream" });
  const image = imagePreviewBlob(data, "image/png");
  assert.equal(image.type, "image/png");
  assert.deepEqual(new Uint8Array(await image.arrayBuffer()), bytes);
  for (const type of ["application/pdf", "image/svg+xml", "text/html", ""])
    assert.equal(imagePreviewBlob(data, type), undefined);
  assert.equal(imagePreviewBlob(new Blob(), "image/jpeg"), undefined);
});
test("详情只使用可见字段的展示值，隐藏空组织并折叠审计信息", () => {
  const values = {
    name: "***.png",
    createdBy: "管理员",
    createdAt: "2026-12-13",
    orgId: "—",
    updatedAt: "2026-12-14",
    id: "3",
    version: "1"
  };
  const fields = detailFields(
    Object.keys(values).map(field => ({ field, label: field })),
    item => values[item.field]
  );
  assert.equal(fields.name, "***.png");
  assert.equal(fields.size, undefined);
  assert.equal(fields.format, undefined);
  assert.deepEqual(
    fields.primary.map(item => item.value),
    ["管理员", "2026-12-13"]
  );
  assert.deepEqual(
    fields.more.map(item => item.field),
    ["updatedAt", "id", "version"]
  );
});
test("仅预览文件策略允许的图片、PDF 和无宏 Office 文档", () => {
  for (const mime of ["image/png", "image/jpeg", "image/webp"])
    assert.equal(previewType(mime), "image");
  assert.equal(previewType("application/pdf"), "pdf");
  for (const suffix of [
    "wordprocessingml.document",
    "spreadsheetml.sheet",
    "presentationml.presentation"
  ]) {
    const mime = "application/vnd.openxmlformats-officedocument." + suffix;
    assert.equal(previewType(mime, true), "office");
    assert.equal(previewType(mime), undefined);
  }
  for (const mime of [
    "application/msword",
    "application/vnd.ms-excel",
    "application/vnd.ms-excel.sheet.macroEnabled.12",
    undefined,
    "text/html",
    "image/svg+xml",
    "example.pdf",
    "constructor"
  ])
    assert.equal(previewType(mime, true), undefined);
});
test("文件大小显示区分字节、KB 和 MB", () => {
  assert.equal(readableSize(700), "700 B");
  assert.equal(readableSize(1536), "1.5 KB");
  assert.equal(readableSize(1048576), "1.0 MB");
});
test("切回本地时不携带云参数，切云端只发送正式字段", () => {
  const config = {
    provider: "cos",
    revision: 3,
    bucket: " bucket-12345 ",
    region: " ap-guangzhou ",
    endpoint: "invalid"
  };
  assert.deepEqual(
    storageBody({
      ...config,
      provider: "local",
      secretId: "unused",
      secretKey: "unused"
    }),
    { provider: "local", revision: 3 }
  );
  const body = storageBody(config);
  assert.equal(body.region, "ap-guangzhou");
  assert.equal(body.bucket, "bucket-12345");
  assert.equal(Object.hasOwn(body, "endpoint"), false);
});
