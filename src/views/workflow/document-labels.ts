import { useI18n } from "vue-i18n";
const definitions = Object.values(
  import.meta.glob<{
    source: string;
    title: string;
    lines?: {
      resource: string;
      quantity?: string;
      unitPrice?: string;
      title: string;
      columns: { field: string; label: string; type: string }[];
    };
    labels: Record<string, string>;
  }>("../*/*/review.document.json", { eager: true, import: "default" })
);

export function reviewLineDefinition(source?: string) {
  return definitions.find(d => d.source === source)?.lines;
}

export function useDocumentLabels() {
  const { t, te } = useI18n();
  return (source: string | undefined, field?: string) => {
    const def = definitions.find(d => d.source === source);
    const lines = def?.lines;
    const fallback = field?.startsWith("lines.")
      ? ((field === "lines.title"
          ? lines?.title
          : lines?.columns.find(c => c.field === field.slice(6))?.label) ??
        field)
      : field
        ? (def?.labels[field] ?? field)
        : (def?.title ?? source ?? "");
    const key =
      "documents." + source?.replace("/", ".") + "." + (field ?? "title");
    return te(key) ? t(key) : fallback;
  };
}
