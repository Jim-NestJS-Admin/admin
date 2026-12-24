import type { OperationBody } from "@/api/client";
import { previewType } from "@/components/JimFileViewer/model";
export * from "@/components/JimFileViewer/model";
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
