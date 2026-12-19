import { api, type OperationBody } from "@/api/client";

export type ConfigAction = "save" | "reset" | "restore";

// 同一内容重试复用幂等键。模块和身份切换时由调用者清空。
export function useConfigWriter() {
  let intent: { fingerprint: string; key: string } | undefined;
  function clearIntent() {
    intent = undefined;
  }
  async function write(
    action: ConfigAction,
    resource: string,
    version: number,
    config: unknown,
    historyId: string | undefined,
    signal: AbortSignal
  ) {
    const fingerprint = JSON.stringify([
      action,
      resource,
      version,
      historyId,
      config
    ]);
    if (intent?.fingerprint !== fingerprint)
      intent = { fingerprint, key: crypto.randomUUID() };
    const context = { signal, headers: { "Idempotency-Key": intent.key } };
    if (action === "save")
      await api.systemPageConfigSave(
        {
          body: {
            resource,
            version,
            config
          } as OperationBody<"systemPageConfigSave">
        },
        context
      );
    else if (action === "reset")
      await api.systemPageConfigReset({ body: { resource, version } }, context);
    else
      await api.systemPageConfigRestore(
        { body: { resource, version, historyId } },
        context
      );
    if (!signal.aborted) clearIntent();
  }
  return { write, clearIntent };
}
