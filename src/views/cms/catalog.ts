import { api, type OperationResponse } from "@/api/client";
import type { CrudPort } from "@/components/Crud/types";
import { useI18n } from "vue-i18n";

type Row = OperationResponse<"cmsLocalePage">["data"]["list"][number];
export type Language = {
  code: string;
  label: string;
  fallback?: string | null;
};

export function languageOptions(rows: Row[]): Language[] {
  return rows.flatMap(row => {
    const { code, name, fallback, _fieldState: state } = row;
    const visible = (key: string) => !state?.[key] || state[key] === "readonly";
    if (!code || !visible("code")) return [];
    return [
      {
        code,
        label: name && visible("name") ? name + " (" + code + ")" : code,
        fallback: visible("fallback") ? fallback : undefined
      }
    ];
  });
}
export async function loadLanguages(signal: AbortSignal, client = api) {
  const options: Language[] = [];
  let page = 1,
    count = 0;
  while (!signal.aborted) {
    const { data } = await client.cmsLocalePage(
      { body: { page, size: 100 } },
      { signal }
    );
    options.push(...languageOptions(data.list));
    count += data.list.length;
    if (!data.list.length || count >= data.total) break;
    page++;
  }
  return options;
}
export function languageTag(input: unknown) {
  if (typeof input !== "string") return;
  try {
    return Intl.getCanonicalLocales(input.trim())[0];
  } catch {
    return;
  }
}
export function possibleFallbacks(options: Language[], input: unknown) {
  const code = languageTag(input);
  if (!code) return options;
  const links = new Map(options.map(item => [item.code, item.fallback]));
  return options.filter(item => {
    const seen = new Set([code]);
    let current: string | undefined | null = item.code;
    while (current) {
      if (seen.has(current)) return false;
      seen.add(current);
      current = links.get(current);
    }
    return true;
  });
}
export function defaultLanguage(selected: string[], current: unknown) {
  return typeof current === "string" && selected.includes(current)
    ? current
    : selected.length === 1
      ? selected[0]
      : undefined;
}
export function useCmsPort(
  source: CrudPort,
  kind: "site" | "locale" | "channel",
  validate: CrudPort["validate"]
): CrudPort {
  const { t, te } = useI18n();
  const prefix = "cms." + kind + ".";
  return {
    ...source,
    validate,
    async describe(signal) {
      const schema = await source.describe(signal);
      schema.label = t(prefix + "title");
      for (const field of [
        ...schema.form,
        ...schema.columns,
        ...schema.query
      ]) {
        if (te(prefix + field.field)) field.label = t(prefix + field.field);
      }
      return schema;
    }
  };
}
