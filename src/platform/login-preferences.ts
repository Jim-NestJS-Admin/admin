import { normalizeTenantCode } from "./tenant-code";

// 只保存最近一个租户和账号。旧版单独存账号，无法可靠判断租户。
const key = "jna-login-account";
const oldKey = "jna-remember-account";

export function readLoginAccount(tenant: string): string {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
    if (
      saved &&
      typeof saved === "object" &&
      "tenant" in saved &&
      "account" in saved &&
      saved.tenant === normalizeTenantCode(tenant) &&
      typeof saved.account === "string" &&
      saved.account.length <= 64
    )
      return saved.account;
  } catch {
    // 存储不可用或内容损坏时允许手动填写。
  }
  return "";
}

export function rememberLoginAccount(tenant: string, account: string) {
  try {
    localStorage.removeItem(oldKey);
    if (account.trim())
      localStorage.setItem(
        key,
        JSON.stringify({
          tenant: normalizeTenantCode(tenant),
          account: account.trim()
        })
      );
    else localStorage.removeItem(key);
  } catch {
    // 隐私模式下不影响登录。
  }
}

// 仅在登录成功后交给浏览器，浏览器不支持时仍可用表单的自动填充。
export async function offerBrowserPasswordSave(id: string, password: string) {
  try {
    const { PasswordCredential, navigator } = window as Window & {
      PasswordCredential?: new (data: {
        id: string;
        password: string;
      }) => Credential;
    };
    if (!PasswordCredential || !navigator.credentials?.store) return;
    await navigator.credentials.store(new PasswordCredential({ id, password }));
  } catch {
    // 密码管理器被禁用或用户拒绝时，不影响登录，也不另行保存密码。
  }
}

export function secureLoginOrigin({
  protocol,
  hostname
}: Pick<Location, "protocol" | "hostname">) {
  return (
    protocol === "https:" ||
    (protocol === "http:" &&
      ["localhost", "127.0.0.1", "[::1]"].includes(hostname))
  );
}
