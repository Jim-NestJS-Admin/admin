import type { TenantInfo } from "./contracts";

/** 按当前登录会话选择页面，避免平台账号打开无法保存的表单。 */
export function createCmsView(
  tenant: () => TenantInfo | null,
  guide: () => Promise<unknown>
) {
  return (load: () => Promise<unknown>) => () =>
    tenant()?.platform === false ? load() : guide();
}
