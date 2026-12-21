import type { components } from "@/api/schema";

export function writeOutcome(result: components["schemas"]["SpecWriteResult"]) {
  if (result.failed.length)
    return { type: "error", key: "codegen.writePartial" } as const;
  if (result.skipped.length)
    return { type: "warning", key: "codegen.writeProtected" } as const;
  if (result.written.length)
    return { type: "success", key: "codegen.written" } as const;
  return { type: "info", key: "codegen.writeUnchanged" } as const;
}
