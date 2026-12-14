import type { OperationBody } from "@/api/client";
export const formats: Record<string, string> = {
  "image/png": "PNG",
  "image/jpeg": "JPG",
  "image/webp": "WebP",
  "application/pdf": "PDF"
};
export function readableSize(bytes: number) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}
export function previewType(mime: unknown) {
  if (typeof mime !== "string" || !Object.hasOwn(formats, mime)) return;
  return mime === "application/pdf" ? "pdf" : "image";
}

/** 鉴权下载统一返回二进制流，只按文件记录中允许预览的图片类型恢复。 */
export function imagePreviewBlob(data: Blob, mime: string) {
  if (previewType(mime) !== "image" || !data.size) return;
  return data.slice(0, data.size, mime);
}

/** 只消费 CRUD 详情已授权的字段和格式化后的值。 */
export function detailFields<T extends { field: string; label: string }>(
  items: T[],
  display: (item: T) => string
) {
  const rows = items.map(item => ({ ...item, value: display(item) }));
  const value = (field: string) =>
    rows.find(item => item.field === field)?.value;
  const primary = ["createdBy", "createdAt", "orgId"];
  return {
    name: value("name"),
    format: value("mime"),
    size: value("bytes"),
    primary: rows.filter(
      item => primary.includes(item.field) && item.value !== "—"
    ),
    more: rows.filter(
      item => !["name", "mime", "bytes", ...primary].includes(item.field)
    )
  };
}
export type StorageForm = OperationBody<"fileStorageSave">;
export const regions = {
  cos: "ap-guangzhou",
  oss: "oss-cn-hangzhou",
  s3: "us-east-1"
};
export function storageBody(form: StorageForm): StorageForm {
  const { revision, provider } = form;
  return provider === "local"
    ? { provider, revision }
    : {
        provider,
        revision,
        region: form.region?.trim(),
        bucket: form.bucket?.trim(),
        secretId: form.secretId?.trim(),
        secretKey: form.secretKey?.trim()
      };
}
