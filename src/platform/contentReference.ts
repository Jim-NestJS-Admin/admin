import { ElMessage } from "element-plus";
import { RequestFailure } from "@/utils/http";
export function showFailure(e: unknown, t: (key: string) => string) {
  const message =
    e instanceof RequestFailure ? e.failure.message : "crud.requestFailed";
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
