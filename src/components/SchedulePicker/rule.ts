import type { components } from "@/api/schema";
export type Rule = components["schemas"]["ScheduleRule"];
export function defaultRule(): Rule {
  const d = new Date(Date.now() + 120000);
  const start =
    new Date(d.getTime() - d.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 16) + ":00";
  return {
    mode: "daily",
    start,
    zone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Shanghai",
    step: 1,
    unit: "minute",
    times: ["02:00"],
    weekdays: [1],
    dates: [1],
    afterFinish: false,
    clamp: false,
    ordinal: 0,
    cron: "0 0 2 * * *"
  };
}
