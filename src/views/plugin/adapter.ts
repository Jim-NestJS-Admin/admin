import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { hasPerms } from "@/utils/auth";
import { pluginTarget } from "@/platform/policy.mjs";
import type { NavigationItem } from "@/platform/contracts";
import type { CrudPort, CrudRecord, CrudSchema } from "@/components/Crud/types";

export type Resource = components["schemas"]["PluginResource"];
type Target = NonNullable<ReturnType<typeof pluginTarget>>;
type Action = "schema" | "page" | "info" | "add" | "update" | "delete";

export function findTarget(
  menus: NavigationItem[],
  path: string,
  depth = 0
): Target | undefined {
  if (depth > 6) return;
  for (const item of menus) {
    if (item.kind === "directory" && item.children) {
      const found = findTarget(item.children, path, depth + 1);
      if (found) return found;
    } else if (item.path === path) return pluginTarget(item);
  }
}

function grant(target: Target, action: Action) {
  return action === "schema" || action === "page"
    ? target.permission
    : target.permission.slice(0, -4) + action;
}
async function request(
  target: Target,
  action: Action,
  body: Record<string, unknown>,
  signal: AbortSignal,
  key?: string
) {
  signal.throwIfAborted();
  if (!hasPerms(target.permission) || !hasPerms(grant(target, action)))
    throw Error("pageStatus.denied");
  const { data } = await api.pluginResourceExecute(
    {
      path: { id: target.id, resource: target.resource, action },
      body
    },
    { signal, ...(key && { headers: { "Idempotency-Key": key } }) }
  );
  signal.throwIfAborted();
  return data as Record<string, unknown>;
}

const reserved = new Set(
  [
    ...Object.getOwnPropertyNames(Object.prototype),
    "then",
    "prototype",
    "toJSON",
    "id",
    "version",
    "tenantId",
    "orgId",
    "createdBy",
    "updatedBy",
    "createdAt",
    "updatedAt",
    "deletedAt",
    "activeGuard",
    "deleteBatch"
  ].map(key => key.toLowerCase())
);
// 只把允许的字段交给内置组件。插件声明不能指定组件、URL、权限、HTML 或动态表达式。
export function parseResource(raw: unknown, key: string): Resource {
  const schema = raw as Resource;
  const names = new Set<string>();
  if (
    !schema ||
    schema.key !== key ||
    typeof schema.title !== "string" ||
    !Array.isArray(schema.fields) ||
    !schema.fields.length ||
    schema.fields.length > 24 ||
    schema.fields.some(field => {
      if (
        !field ||
        typeof field.key !== "string" ||
        !/^[a-z][a-zA-Z0-9]{0,30}$/.test(field.key) ||
        reserved.has(field.key.toLowerCase()) ||
        names.has(field.key.toLowerCase()) ||
        typeof field.title !== "string" ||
        !["string", "integer", "boolean"].includes(field.type) ||
        typeof field.required !== "boolean"
      )
        return true;
      names.add(field.key.toLowerCase());
      return false;
    }) ||
    !Array.isArray(schema.search) ||
    schema.search.length > 6 ||
    new Set(schema.search).size !== schema.search.length ||
    schema.search.some(
      name =>
        !schema.fields.some(
          field => field.key === name && field.type === "string"
        )
    ) ||
    (schema.page !== undefined &&
      (typeof schema.page !== "string" || schema.page.length > 65536))
  )
    throw Error("pluginManager.schemaError");
  return schema;
}
export async function describeResource(target: Target, signal: AbortSignal) {
  return parseResource(
    await request(target, "schema", {}, signal),
    target.resource
  );
}

export function resourcePage(
  target: Target,
  resource: Resource,
  columns?: string[]
) {
  const keys = resource.fields.map(field => field.key);
  const display = columns
    ? columns.map(name => resource.fields.find(field => field.key === name)!)
    : resource.fields;
  const schema: CrudSchema = {
    resource: "plugin/" + target.id + "/" + resource.key,
    permPrefix: target.permission.slice(0, -5),
    label: resource.title,
    api: ["page", "info", "add", "update", "delete"],
    maxSize: 100,
    defaultSort: [],
    defaultTableMode: "normal",
    deleteMode: "hard",
    columns: display.map(field => ({
      field: field.key,
      label: field.title,
      sortable: false,
      type:
        field.type === "boolean"
          ? "boolean"
          : field.type === "integer"
            ? "number"
            : "text"
    })),
    form: resource.fields.map(field => ({
      field: field.key,
      label: field.title,
      edit: "both",
      required: field.required,
      component:
        field.type === "boolean"
          ? "switch"
          : field.type === "integer"
            ? "number"
            : "input"
    })),
    actions: {
      page: {
        keyWords: resource.search,
        filterable: [],
        sortable: [],
        readable: keys
      },
      add: { writable: keys },
      update: { writable: keys }
    },
    children: [],
    query: [],
    tree: null,
    dictionaries: {}
  };
  const payload = (values: CrudRecord) =>
    Object.fromEntries(
      resource.fields.map(field => [field.key, values[field.key] ?? null])
    );
  const port: CrudPort = {
    async describe() {
      return schema;
    },
    async list(query, signal) {
      const result = await request(
        target,
        "page",
        { page: query.pageNumber, size: query.pageSize, keyword: query.search },
        signal
      );
      const total = (result.pagination as { total?: unknown })?.total;
      if (!Array.isArray(result.list) || typeof total !== "number")
        throw Error("crud.invalidData");
      return { rows: result.list, totalRows: total };
    },
    detail: (id, signal) => request(target, "info", { id }, signal),
    create: (values, ctx) =>
      request(
        target,
        "add",
        { data: payload(values) },
        ctx.signal,
        ctx.idempotencyKey
      ),
    update: (identity, values, ctx) =>
      request(
        target,
        "update",
        { id: identity.id, version: identity.version, data: payload(values) },
        ctx.signal,
        ctx.idempotencyKey
      ),
    remove: (ids, ctx) =>
      request(
        target,
        "delete",
        { ids: [...ids].sort() },
        ctx.signal,
        ctx.idempotencyKey
      ),
    validate(values) {
      const errors: Record<string, string[]> = {};
      for (const { key, type, required } of resource.fields) {
        const value = values[key];
        if (value == null) continue;
        if (
          type === "integer" &&
          (typeof value !== "number" ||
            !Number.isInteger(value) ||
            value < -2147483648 ||
            value > 2147483647)
        )
          errors[key] = ["pluginManager.invalidNumber"];
        if (
          type === "string" &&
          (typeof value !== "string" ||
            value.length > 255 ||
            (required && !value.trim()))
        )
          errors[key] = ["pluginManager.invalidText"];
      }
      return errors;
    }
  };
  return {
    port,
    permissions: {
      info: grant(target, "info"),
      create: grant(target, "add"),
      update: hasPerms(grant(target, "info"))
        ? grant(target, "update")
        : undefined,
      remove: grant(target, "delete")
    },
    pageKey: schema.resource,
    addDefaults: Object.fromEntries(
      resource.fields
        .filter(field => field.type === "boolean" && field.required)
        .map(field => [field.key, false])
    )
  };
}
