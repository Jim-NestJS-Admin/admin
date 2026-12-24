import wecomStyle from "../views/login/wecom-scan.css?inline";
import type { SocialPlatform } from "./social-login";
import type { components } from "@/api/schema";

export type ScanResult = components["schemas"]["SocialExchangeBody"];
export type ScanFlow = "login" | "bind" | "legacy";
const endpoints = {
  wecom: "https://open.work.weixin.qq.com/wwopen/sso/qrConnect",
  dingtalk: "https://login.dingtalk.com/oauth2/auth",
  feishu: "https://accounts.feishu.cn/open-apis/authen/v1/authorize"
};

// 只使用平台托管的扫码框，不向管理页注入第三方脚本。
export function createScan(
  platform: SocialPlatform,
  target: string,
  flow: ScanFlow,
  origin: string,
  chinese = false
) {
  const auth = new URL(target);
  const redirect = new URL(auth.searchParams.get("redirect_uri") || "");
  const state = auth.searchParams.get("state");
  if (
    auth.origin + auth.pathname !== endpoints[platform] ||
    auth.username ||
    auth.password ||
    !state ||
    redirect.origin !== origin ||
    redirect.pathname !== "/" ||
    (flow === "legacy"
      ? platform !== "wecom" || redirect.searchParams.get("wecom") !== "1"
      : redirect.searchParams.get("social") !== platform ||
        redirect.searchParams.get("flow") !== flow)
  )
    throw new Error("Invalid scan request");
  const frame = new URL(auth);
  if (platform === "wecom") {
    frame.searchParams.set("login_type", "jssdk");
    frame.searchParams.set("version", "1.2.4");
    // 保留企业微信的状态切换与多语言确认提示，只调整中文文案。
    const title = chinese
      ? '.impowerBox #wx_after_scan h4{font-size:0}.impowerBox #wx_after_scan h4::after{content:"扫码成功";font-size:19px}.impowerBox #wx_timeout_tips .wrp_code_rl_label,.impowerBox #wx_timeout_tips .wrp_code_rl_btn{font-size:0}.impowerBox #wx_timeout_tips .wrp_code_rl_label::after{content:"二维码已失效";font-size:16px}.impowerBox #wx_timeout_tips .wrp_code_rl_btn::after{content:"刷新二维码";font-size:14px}'
      : "";
    const css = String.fromCharCode(
      ...new TextEncoder().encode(wecomStyle + title)
    );
    frame.searchParams.set("href", "data:text/css;base64," + btoa(css));
  } else if (platform === "dingtalk") {
    frame.searchParams.set("iframe", "true");
  } else {
    frame.pathname = "/accounts/auth_login/qr";
    frame.search = new URLSearchParams({
      goto: auth.href,
      sdk_version: "1.0.3"
    }).toString();
  }
  function receive(
    from: string,
    data: unknown
  ): ScanResult | string | undefined {
    let address: unknown;
    if (from === auth.origin) {
      if (platform === "wecom") address = data;
      if (
        platform === "dingtalk" &&
        typeof data === "object" &&
        data &&
        "success" in data &&
        data.success === true &&
        "redirectUrl" in data
      )
        address = data.redirectUrl;
      if (
        platform === "feishu" &&
        typeof data === "object" &&
        data &&
        "source" in data &&
        data.source === "qrcode" &&
        "tmp_code" in data &&
        typeof data.tmp_code === "string" &&
        data.tmp_code &&
        data.tmp_code.length <= 2048
      ) {
        const next = new URL(auth);
        next.searchParams.set("tmp_code", data.tmp_code);
        return next.href;
      }
    }
    if (typeof address !== "string") return;
    let url: URL;
    try {
      url = new URL(address);
    } catch {
      return;
    }
    if (
      url.origin !== origin ||
      url.pathname !== redirect.pathname ||
      url.searchParams.get("state") !== state ||
      url.searchParams.getAll("state").length !== 1
    )
      return;
    for (const [key, value] of redirect.searchParams)
      if (url.searchParams.get(key) !== value) return;
    const code =
      url.searchParams.get("code") || url.searchParams.get("authCode");
    if (code && !url.searchParams.has("error"))
      return { platform, code, state };
  }
  return { src: frame.href, origin: auth.origin, receive };
}
