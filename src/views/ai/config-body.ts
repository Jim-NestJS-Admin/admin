import type { components } from "@/api/schema";
type Save = components["schemas"]["AiConfigSaveBody"];

// 普通设置保存时不携带密钥，避免密码管理器误填。
export function buildConfigBody(form: Save, editingKey: boolean): Save {
  const { apiKey, ...settings } = form;
  return editingKey && !settings.usePlatformKey && apiKey
    ? { ...settings, apiKey }
    : settings;
}
