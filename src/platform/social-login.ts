import type { components } from "@/api/schema";

export type SocialPlatform =
  components["schemas"]["SocialPlatformBody"]["platform"];
type SocialExchange = components["schemas"]["SocialExchangeBody"];
const hosts: Record<SocialPlatform, readonly string[]> = {
  wecom: ["open.work.weixin.qq.com", "open.weixin.qq.com"],
  dingtalk: ["login.dingtalk.com"],
  feishu: ["accounts.feishu.cn"]
};

const url = new URL(window.location.href);
const platform = url.searchParams.get("social");
const flow = url.searchParams.get("flow");
let callback:
  | { flow: "login" | "bind"; body: SocialExchange | null }
  | undefined;
if (
  platform &&
  Object.hasOwn(hosts, platform) &&
  (flow === "login" || flow === "bind")
) {
  const state = url.searchParams.get("state");
  const code = url.searchParams.get("code") ?? url.searchParams.get("authCode");
  callback = {
    flow,
    body:
      state && code
        ? { platform: platform as SocialPlatform, state, code }
        : null
  };
  for (const key of [
    "social",
    "flow",
    "code",
    "authCode",
    "state",
    "error",
    "error_description"
  ])
    url.searchParams.delete(key);
  window.history.replaceState(window.history.state, "", url);
}

export function socialCallbackFlow() {
  return callback?.flow;
}

export function takeSocialCallback(expected: "login" | "bind") {
  if (callback?.flow !== expected) return;
  const result = callback.body;
  callback = undefined;
  return result;
}

export function followSocialAuthorization(
  platform: SocialPlatform,
  target: string
) {
  const url = new URL(target);
  if (url.protocol !== "https:" || !hosts[platform].includes(url.hostname))
    throw new Error("admin.serviceUnavailable");
  window.location.assign(url.href);
}
