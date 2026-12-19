/** 与服务端 stableStringify 的 UTF-8 字节保持一致（含末尾换行）。 */
export async function upgradeTarget(specText: string) {
  const sort = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(sort);
    if (value && typeof value === "object")
      return Object.fromEntries(
        Object.keys(value)
          .sort()
          .map(key => [key, sort((value as Record<string, unknown>)[key])])
      );
    return value;
  };
  const text = JSON.stringify(sort(JSON.parse(specText)), null, 2) + "\n";
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text)
  );
  return Array.from(new Uint8Array(hash), n =>
    n.toString(16).padStart(2, "0")
  ).join("");
}
