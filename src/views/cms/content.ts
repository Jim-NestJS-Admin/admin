import type { components } from "@/api/schema";
import { api } from "@/api/client";
import { ElMessage } from "element-plus";
import { requestText } from "../form/useFormWorkspace";
export type Cms = components["schemas"];
export function mutation() {
  return { headers: { "Idempotency-Key": crypto.randomUUID() } };
}
export function showFailure(e: unknown, t: (key: string) => string) {
  const message = requestText(e);
  ElMessage.error(message.startsWith("crud.") ? t(message) : message);
}
export async function loadAll<T>(
  load: (page: number) => Promise<{ data: { list: T[]; total: number } }>
) {
  const rows: T[] = [];
  for (let page = 1; ; page++) {
    const { data } = await load(page);
    rows.push(...data.list);
    if (!data.list.length || rows.length >= data.total) return rows;
  }
}
export async function prepareKey(tenant: string, site: string) {
  const hex = (bytes: Uint8Array) =>
    Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
  const secret = hex(crypto.getRandomValues(new Uint8Array(32)));
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(secret)
  );
  return {
    token: ["cms", tenant, site, secret].join("."),
    hash: hex(new Uint8Array(hash))
  };
}
export async function fetchLibrary(siteId: string, page = 1, keyword = "") {
  return (await api.cmsContentLibrary({ body: { siteId, page, keyword } }))
    .data;
}
export async function persistMedia(
  item: Cms["CmsMediaSave"],
  file: File | undefined,
  active: () => boolean
) {
  if (!item.fileId && file)
    item.fileId = (
      await api.fileAssetUpload({ body: { file } }, mutation())
    ).data.id;
  if (active()) return api.cmsContentMedia({ body: item }, mutation());
}
