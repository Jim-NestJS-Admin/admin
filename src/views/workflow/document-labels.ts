import { useI18n } from "vue-i18n";
const definitions = Object.values(
  import.meta.glob<{
    source: string;
    title: string;
    labels: Record<string, string>;
  }>("../*/*/review.document.json", { eager: true, import: "default" })
);

export function useDocumentLabels() {
  const { t, te } = useI18n();
  return (source: string | undefined, field?: string) => {
    const def = definitions.find(d => d.source === source);
    const fallback = field
      ? (def?.labels[field] ?? field)
      : (def?.title ?? source ?? "");
    const key =
      "documents." + source?.replace("/", ".") + "." + (field ?? "title");
    return te(key) ? t(key) : fallback;
  };
}
