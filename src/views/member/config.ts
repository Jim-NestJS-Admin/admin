import type { OperationBody } from "@/api/client";
type Client = OperationBody<"memberConfigure">;

export function clientIssue(f: Client) {
  if (!f.name.trim() || !/^[a-z][a-z0-9_-]{1,39}$/.test(f.code))
    return "members.requiredMobile";
  if (f.channel === "web" && (!f.siteId || !f.origin))
    return "members.required";
  if (
    (f.sid || f.sender || f.token || (f.enabled && !f.id)) &&
    !(f.sid && f.sender && f.token)
  )
    return "members.incompleteSms";
  if (f.appId && !f.id && !f.appSecret) return "members.missingWechat";
  return "";
}

export function clientBody(f: Client): Client {
  return {
    ...f,
    name: f.name.trim(),
    siteId: f.channel === "web" ? f.siteId : undefined,
    origin: f.channel === "web" ? f.origin : "",
    appSecret: (f.appId && f.appSecret) || undefined,
    sid: f.sid || undefined,
    token: f.token || undefined,
    sender: f.sender || undefined
  };
}
