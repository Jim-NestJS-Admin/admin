import { useI18n } from "vue-i18n";

export function useOAuthScopePresentation() {
  const { t, te } = useI18n();
  return (code: string) => {
    const [module, action] = code.split(":");
    const titleKey = `oauth.permissionModules.${module}`;
    const detailKey = `oauth.permissionDetails.${module}.${action}`;
    const level =
      action === "read" || action === "write" || action === "risk"
        ? action
        : "other";
    const title = te(titleKey) ? t(titleKey) : t("oauth.permissionUnknown");
    const tag: "danger" | "warning" | "info" =
      level === "risk" ? "danger" : level === "write" ? "warning" : "info";
    return {
      code,
      title,
      tag,
      level: t(`oauth.permissionLevels.${level}`),
      description: te(detailKey)
        ? t(detailKey)
        : t(`oauth.permissionFallback.${level}`, { module: title, code })
    };
  };
}
