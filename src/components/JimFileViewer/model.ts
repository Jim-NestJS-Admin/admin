export const formats: Record<string, string> = {
  "image/png": "PNG",
  "image/jpeg": "JPG",
  "image/webp": "WebP",
  "application/pdf": "PDF"
};
export const otherFormats: Record<string, string> = {
  "image/gif": "GIF",
  "video/mp4": "MP4",
  "video/webm": "WebM",
  "video/quicktime": "MOV",
  "audio/mpeg": "MP3",
  "audio/wav": "WAV",
  "audio/x-m4a": "M4A",
  "application/zip": "ZIP",
  "text/plain": "TXT",
  "text/html": "HTML",
  "text/css": "CSS",
  "text/javascript": "JS",
  "application/msword": "DOC",
  "application/vnd.ms-excel": "XLS",
  "application/vnd.ms-powerpoint": "PPT",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    "DOCX",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "XLSX",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation":
    "PPTX"
};
export function canPreviewSize(bytes: unknown) {
  return typeof bytes === "number" && bytes > 0 && bytes <= 10 * 1024 * 1024;
}
export function readableSize(bytes: number) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}
export function previewType(mime: unknown, fileCenter = false) {
  if (
    fileCenter &&
    (mime === "audio/mpeg" || mime === "audio/wav" || mime === "audio/x-m4a")
  )
    return "audio";
  if (fileCenter && mime === "image/gif") return "image";
  if (
    fileCenter &&
    (mime === "video/mp4" ||
      mime === "video/webm" ||
      mime === "video/quicktime")
  )
    return "video";
  if (
    fileCenter &&
    typeof mime === "string" &&
    Object.hasOwn(otherFormats, mime) &&
    mime.startsWith("application/vnd.openxmlformats-")
  )
    return "office";
  if (typeof mime !== "string" || !Object.hasOwn(formats, mime)) return;
  return mime === "application/pdf" ? "pdf" : "image";
}

export interface ViewerItem {
  id: string;
  name: string;
  mime: string;
  bytes: number;
}
