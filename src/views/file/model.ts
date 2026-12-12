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
