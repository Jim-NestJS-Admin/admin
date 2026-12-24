import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  watch
} from "vue";
import { api, type OperationResponse } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { useRequestScope } from "@/platform/useRequestScope";
import { onSessionReset } from "@/platform/lifecycle";
import { useUserStoreHook } from "@/store/modules/user";
import { hasPerms } from "@/utils/auth";
import { RequestFailure } from "@/utils/http";

type Snapshot = OperationResponse<"platformPluginsList">["data"];
export type PluginRow = Snapshot["items"][number];
export type Action = keyof typeof operations;
export const operations = {
  install: "platformPluginsInstall",
  enable: "platformPluginsEnable",
  disable: "platformPluginsDisable",
  upgrade: "platformPluginsUpgrade",
  rollback: "platformPluginsRollback",
  uninstall: "platformPluginsUninstall",
  upload: "platformPluginsUpload"
} as const;

const versions = new Intl.Collator("en", { numeric: true });
export function packages(row: PluginRow, action: Action) {
  return row.packages
    .filter(item => {
      if (!item.digest || !item.version) return false;
      if (action === "install") return true;
      if (action === "upgrade")
        return versions.compare(item.version, row.version) > 0;
      if (action === "rollback")
        return item.version === row.previous && row.previous !== row.version;
      return item.version === row.version;
    })
    .sort((a, b) => versions.compare(b.version, a.version));
}

export function stateOf(row: PluginRow) {
  return row.state === "absent" && !row.packages.length ? "missing" : row.state;
}
export function available(row: PluginRow): Action[] {
  switch (row.state) {
    case "absent":
      return ["install"];
    case "installed":
      return ["enable", "uninstall"];
    case "running":
      return ["upgrade", "rollback", "disable"];
    case "fault":
      return ["enable", "disable"];
    default:
      return [];
  }
}
export function label(action: Action, row?: PluginRow) {
  return action === "enable" && row?.state === "fault" ? "restart" : action;
}

function failure(reason: unknown, action?: Action) {
  const status =
    reason instanceof RequestFailure ? reason.failure.status : undefined;
  if (status === 403 || status === 401) return "pageStatus.denied";
  if (!action) return "pluginManager.loadedFailed";
  if (status === 409 || status === 404) return "pluginManager.stale";
  if ([400, 413, 422].includes(status ?? 0))
    return action === "upload"
      ? "pluginManager.rejected"
      : "pluginManager.invalid";
  return "pluginManager.failed";
}

export function usePluginManager() {
  const user = useUserStoreHook();
  const allowed = computed(
    () =>
      user.tenant?.platform === true &&
      hasPerms(permission("platformPluginsList"))
  );
  const { run, busy, error, reset } = useRequestScope();
  const data = shallowRef<Snapshot>();
  const sampled = shallowRef<Date>();
  const current = shallowRef<PluginRow>();
  const action = ref<Action>();
  const version = ref("");
  const acknowledged = ref(false);
  const file = shallowRef<File>();
  const options = computed(() =>
    current.value && action.value ? packages(current.value, action.value) : []
  );
  const target = computed(() =>
    options.value.find(item => item.version === version.value)
  );
  const activeLabel = computed(
    () => action.value && label(action.value, current.value)
  );
  const can = (type: Action) =>
    allowed.value &&
    data.value?.configured === true &&
    hasPerms(permission(operations[type]));
  function actions(row: PluginRow) {
    return available(row).filter(
      item => can(item) && packages(row, item).length
    );
  }
  const ready = computed(() => {
    const type = action.value;
    if (!type || !can(type) || busy.value) return false;
    if (type === "upload") return !!file.value;
    return (
      !!current.value &&
      !!target.value &&
      actions(current.value).includes(type) &&
      (type !== "uninstall" || acknowledged.value)
    );
  });
  function close() {
    reset();
    action.value = undefined;
    current.value = undefined;
    file.value = undefined;
    version.value = "";
    acknowledged.value = false;
  }
  function clear() {
    close();
    sampled.value = undefined;
    data.value = undefined;
  }
  onBeforeUnmount(onSessionReset(clear));
  watch(
    [
      allowed,
      () => user.userId,
      () => user.tenant?.id,
      () => user.organizationId
    ],
    clear,
    { flush: "sync" }
  );
  watch(
    () => action.value && can(action.value),
    granted => {
      if (granted === false) close();
    },
    { flush: "sync" }
  );
  function setSnapshot(snapshot: Snapshot) {
    data.value = snapshot;
    sampled.value = new Date();
  }
  function refresh() {
    if (!allowed.value || action.value || busy.value) return;
    return run(async signal => {
      data.value = undefined;
      try {
        const response = await api.platformPluginsList({}, { signal });
        if (!signal.aborted) setSnapshot(response.data);
      } catch (reason) {
        throw new Error(failure(reason));
      }
    });
  }
  onMounted(refresh);
  function open(type: Action, row?: PluginRow) {
    if (busy.value || action.value || !can(type)) return;
    if (type !== "upload" && (!row || !actions(row).includes(type))) return;
    current.value = row;
    action.value = type;
    version.value = options.value[0]?.version ?? "";
  }
  function choose(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const selected = input.files?.[0];
    input.value = "";
    if (!selected || busy.value || action.value !== "upload") return;
    reset();
    file.value = undefined;
    if (
      !selected.name.toLowerCase().endsWith(".jim") ||
      !selected.size ||
      selected.size > 700 * 1024
    ) {
      error.value = "pluginManager.fileHint";
      return;
    }
    file.value = selected;
  }
  async function apply() {
    const type = action.value;
    const selected = target.value;
    const row = current.value;
    const upload = file.value;
    if (!ready.value || !type) return;
    const snapshot = await run(async (signal, key) => {
      try {
        if (type === "upload" && upload) {
          let content: string;
          try {
            // 保留原文（含 BOM），不解析、不重排签名字段，也不用包内容作为幂等键缓存。
            content = new TextDecoder("utf-8", {
              fatal: true,
              ignoreBOM: true
            }).decode(await upload.arrayBuffer());
          } catch {
            throw new Error("pluginManager.fileHint");
          }
          if (signal.aborted || !can(type)) return;
          return (
            await api[operations.upload](
              { body: { content } },
              { signal, headers: { "Idempotency-Key": key(type) } }
            )
          ).data;
        }
        if (!row || !selected || type === "upload") return;
        const { version, digest } = selected;
        const config = {
          signal,
          headers: { "Idempotency-Key": key([type, row.id, version, digest]) }
        };
        return (
          await api[operations[type]](
            { body: { id: row.id, version, digest } },
            config
          )
        ).data;
      } catch (reason) {
        if (
          reason instanceof Error &&
          reason.message === "pluginManager.fileHint"
        )
          throw reason;
        throw new Error(failure(reason, type));
      }
    });
    if (!snapshot || action.value !== type || !can(type)) return;
    close();
    setSnapshot(snapshot);
    return true;
  }
  return {
    operations,
    allowed,
    busy,
    error,
    data,
    sampled,
    current,
    action,
    version,
    acknowledged,
    file,
    options,
    target,
    activeLabel,
    can,
    actions,
    ready,
    close,
    refresh,
    open,
    choose,
    apply
  };
}
