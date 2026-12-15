import { useI18n } from "vue-i18n";
import type { CrudPort } from "@/components/Crud/types";
export function useMemberPort(base: CrudPort, title: string): CrudPort {
  const { t, te } = useI18n();
  return {
    ...base,
    async describe(signal) {
      const schema = await base.describe(signal);
      schema.label = t("members." + title);
      for (const field of [
        ...schema.form,
        ...schema.columns,
        ...schema.query
      ]) {
        const key = "members." + field.field;
        if (te(key)) field.label = t(key);
      }
      return schema;
    }
  };
}
