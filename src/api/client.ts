// 此文件由 pnpm gen:api 生成，禁止手改。

import type { operations } from "./schema";
import { http } from "@/utils/http";
import type { PureHttpRequestConfig } from "@/utils/http/types";
type Content<T> = T extends { content: infer C }
  ? C extends { "application/json": infer J }
    ? J
    : C[keyof C]
  : void;
export type OperationBody<K extends keyof operations> = operations[K] extends {
  requestBody?: infer B;
}
  ? Content<NonNullable<B>>
  : never;
export type OperationParameter<
  K extends keyof operations,
  P extends string
> = operations[K] extends { parameters: infer V }
  ? P extends keyof V
    ? V[P]
    : never
  : never;
export type OperationResponse<K extends keyof operations> =
  operations[K] extends { responses: infer R }
    ? Content<
        R[Extract<
          keyof R,
          | 200
          | 201
          | 202
          | 203
          | 204
          | 205
          | 206
          | "200"
          | "201"
          | "202"
          | "204"
        >]
      >
    : never;
export type OperationInput<K extends keyof operations> = {
  body?: OperationBody<K>;
  path?: OperationParameter<K, "path">;
  query?: OperationParameter<K, "query">;
  headers?: OperationParameter<K, "header">;
};
function interpolate(path: string, params: unknown): string {
  return path.replace(/\{([^}]+)\}/g, (_match, key: string) => {
    const value = (params as Record<string, unknown> | undefined)?.[key];
    if (value === undefined || value === null)
      throw new Error("缺少接口路径参数");
    return encodeURIComponent(String(value));
  });
}
function multipart(body: unknown): FormData {
  const form = new FormData();
  for (const [key, value] of Object.entries((body ?? {}) as object)) {
    for (const item of Array.isArray(value) ? value : [value])
      if (item !== undefined && item !== null)
        form.append(key, item instanceof Blob ? item : String(item));
  }
  return form;
}
export function createApiClient(
  transport: Pick<typeof http, "request"> = http
) {
  void transport;
  return {
    authCaptcha(
      input: OperationInput<"authCaptcha"> & {
        query: OperationParameter<"authCaptcha", "query">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"authCaptcha">>(
        "get",
        interpolate("/admin/auth/captcha", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    authLogin(
      input: OperationInput<"authLogin"> & { body: OperationBody<"authLogin"> },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"authLogin">>(
        "post",
        interpolate("/admin/auth/login", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    authLogout(
      input: OperationInput<"authLogout"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"authLogout">>(
        "post",
        interpolate("/admin/auth/logout", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    authRefresh(
      input: OperationInput<"authRefresh"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"authRefresh">>(
        "post",
        interpolate("/admin/auth/refresh", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    authTenantHint(
      input: OperationInput<"authTenantHint"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"authTenantHint">>(
        "get",
        interpolate("/admin/auth/tenant-hint", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsChannelAdd(
      input: OperationInput<"cmsChannelAdd"> & {
        body: OperationBody<"cmsChannelAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsChannelAdd">>(
        "post",
        interpolate("/admin/cms/channel/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsChannelDelete(
      input: OperationInput<"cmsChannelDelete"> & {
        body: OperationBody<"cmsChannelDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsChannelDelete">>(
        "post",
        interpolate("/admin/cms/channel/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsChannelInfo(
      input: OperationInput<"cmsChannelInfo"> & {
        body: OperationBody<"cmsChannelInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsChannelInfo">>(
        "post",
        interpolate("/admin/cms/channel/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsChannelPage(
      input: OperationInput<"cmsChannelPage"> & {
        body: OperationBody<"cmsChannelPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsChannelPage">>(
        "post",
        interpolate("/admin/cms/channel/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsChannelSchema(
      input: OperationInput<"cmsChannelSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsChannelSchema">>(
        "get",
        interpolate("/admin/cms/channel/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsChannelTree(
      input: OperationInput<"cmsChannelTree"> & {
        body: OperationBody<"cmsChannelTree">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsChannelTree">>(
        "post",
        interpolate("/admin/cms/channel/tree", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsChannelUpdate(
      input: OperationInput<"cmsChannelUpdate"> & {
        body: OperationBody<"cmsChannelUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsChannelUpdate">>(
        "post",
        interpolate("/admin/cms/channel/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsContentAction(
      input: OperationInput<"cmsContentAction"> & {
        body: OperationBody<"cmsContentAction">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsContentAction">>(
        "post",
        interpolate("/admin/cms/content/action", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsContentConfig(
      input: OperationInput<"cmsContentConfig"> & {
        body: OperationBody<"cmsContentConfig">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsContentConfig">>(
        "post",
        interpolate("/admin/cms/content/config", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsContentConfigure(
      input: OperationInput<"cmsContentConfigure"> & {
        body: OperationBody<"cmsContentConfigure">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsContentConfigure">>(
        "post",
        interpolate("/admin/cms/content/configure", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsContentDetail(
      input: OperationInput<"cmsContentDetail"> & {
        body: OperationBody<"cmsContentDetail">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsContentDetail">>(
        "post",
        interpolate("/admin/cms/content/detail", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsContentLibrary(
      input: OperationInput<"cmsContentLibrary"> & {
        body: OperationBody<"cmsContentLibrary">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsContentLibrary">>(
        "post",
        interpolate("/admin/cms/content/library", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsContentMedia(
      input: OperationInput<"cmsContentMedia"> & {
        body: OperationBody<"cmsContentMedia">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsContentMedia">>(
        "post",
        interpolate("/admin/cms/content/media", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsMenuRead(
      input: OperationInput<"cmsMenuRead"> & {
        body: OperationBody<"cmsMenuRead">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsMenuRead">>(
        "post",
        interpolate("/admin/cms/content/menu", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsContentPage(
      input: OperationInput<"cmsContentPage"> & {
        body: OperationBody<"cmsContentPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsContentPage">>(
        "post",
        interpolate("/admin/cms/content/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsContentReference(
      input: OperationInput<"cmsContentReference"> & {
        body: OperationBody<"cmsContentReference">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsContentReference">>(
        "post",
        interpolate("/admin/cms/content/reference", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsContentSave(
      input: OperationInput<"cmsContentSave"> & {
        body: OperationBody<"cmsContentSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsContentSave">>(
        "post",
        interpolate("/admin/cms/content/save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsMenuSave(
      input: OperationInput<"cmsMenuSave"> & {
        body: OperationBody<"cmsMenuSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsMenuSave">>(
        "post",
        interpolate("/admin/cms/content/save-menu", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsContentSchema(
      input: OperationInput<"cmsContentSchema"> & {
        body: OperationBody<"cmsContentSchema">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsContentSchema">>(
        "post",
        interpolate("/admin/cms/content/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsContentType(
      input: OperationInput<"cmsContentType"> & {
        body: OperationBody<"cmsContentType">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsContentType">>(
        "post",
        interpolate("/admin/cms/content/type", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsLocaleAdd(
      input: OperationInput<"cmsLocaleAdd"> & {
        body: OperationBody<"cmsLocaleAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsLocaleAdd">>(
        "post",
        interpolate("/admin/cms/locale/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsLocaleDelete(
      input: OperationInput<"cmsLocaleDelete"> & {
        body: OperationBody<"cmsLocaleDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsLocaleDelete">>(
        "post",
        interpolate("/admin/cms/locale/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsLocaleInfo(
      input: OperationInput<"cmsLocaleInfo"> & {
        body: OperationBody<"cmsLocaleInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsLocaleInfo">>(
        "post",
        interpolate("/admin/cms/locale/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsLocalePage(
      input: OperationInput<"cmsLocalePage"> & {
        body: OperationBody<"cmsLocalePage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsLocalePage">>(
        "post",
        interpolate("/admin/cms/locale/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsLocaleSchema(
      input: OperationInput<"cmsLocaleSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsLocaleSchema">>(
        "get",
        interpolate("/admin/cms/locale/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsLocaleUpdate(
      input: OperationInput<"cmsLocaleUpdate"> & {
        body: OperationBody<"cmsLocaleUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsLocaleUpdate">>(
        "post",
        interpolate("/admin/cms/locale/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsSiteAdd(
      input: OperationInput<"cmsSiteAdd"> & {
        body: OperationBody<"cmsSiteAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsSiteAdd">>(
        "post",
        interpolate("/admin/cms/site/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsSiteDelete(
      input: OperationInput<"cmsSiteDelete"> & {
        body: OperationBody<"cmsSiteDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsSiteDelete">>(
        "post",
        interpolate("/admin/cms/site/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsSiteInfo(
      input: OperationInput<"cmsSiteInfo"> & {
        body: OperationBody<"cmsSiteInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsSiteInfo">>(
        "post",
        interpolate("/admin/cms/site/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsSitePage(
      input: OperationInput<"cmsSitePage"> & {
        body: OperationBody<"cmsSitePage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsSitePage">>(
        "post",
        interpolate("/admin/cms/site/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsSiteSchema(
      input: OperationInput<"cmsSiteSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsSiteSchema">>(
        "get",
        interpolate("/admin/cms/site/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsSiteTimeZones(
      input: OperationInput<"cmsSiteTimeZones"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsSiteTimeZones">>(
        "post",
        interpolate("/admin/cms/site/timezones", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    cmsSiteUpdate(
      input: OperationInput<"cmsSiteUpdate"> & {
        body: OperationBody<"cmsSiteUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"cmsSiteUpdate">>(
        "post",
        interpolate("/admin/cms/site/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenDelete(
      input: OperationInput<"devCodegenDelete"> & {
        body: OperationBody<"devCodegenDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenDelete">>(
        "post",
        interpolate("/admin/dev/codegen/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenDelivery(
      input: OperationInput<"devCodegenDelivery"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenDelivery">>(
        "post",
        interpolate("/admin/dev/codegen/delivery", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenDownload(
      input: OperationInput<"devCodegenDownload"> & {
        body: OperationBody<"devCodegenDownload">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenDownload">>(
        "post",
        interpolate("/admin/dev/codegen/download", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    devCodegenExportPlugin(
      input: OperationInput<"devCodegenExportPlugin"> & {
        body: OperationBody<"devCodegenExportPlugin">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenExportPlugin">>(
        "post",
        interpolate("/admin/dev/codegen/export-plugin", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenFieldTypes(
      input: OperationInput<"devCodegenFieldTypes"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenFieldTypes">>(
        "post",
        interpolate("/admin/dev/codegen/field-types", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenImport(
      input: OperationInput<"devCodegenImport"> & {
        body: OperationBody<"devCodegenImport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenImport">>(
        "post",
        interpolate("/admin/dev/codegen/import", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenImportSpec(
      input: OperationInput<"devCodegenImportSpec"> & {
        body: OperationBody<"devCodegenImportSpec">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenImportSpec">>(
        "post",
        interpolate("/admin/dev/codegen/import-spec", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenInfo(
      input: OperationInput<"devCodegenInfo"> & {
        body: OperationBody<"devCodegenInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenInfo">>(
        "post",
        interpolate("/admin/dev/codegen/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenList(
      input: OperationInput<"devCodegenList"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenList">>(
        "post",
        interpolate("/admin/dev/codegen/list", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenImpact(
      input: OperationInput<"devCodegenImpact"> & {
        body: OperationBody<"devCodegenImpact">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenImpact">>(
        "post",
        interpolate("/admin/dev/codegen/module-impact", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenState(
      input: OperationInput<"devCodegenState"> & {
        body: OperationBody<"devCodegenState">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenState">>(
        "post",
        interpolate("/admin/dev/codegen/module-state", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenPlan(
      input: OperationInput<"devCodegenPlan"> & {
        body: OperationBody<"devCodegenPlan">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenPlan">>(
        "post",
        interpolate("/admin/dev/codegen/plan", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenPlugins(
      input: OperationInput<"devCodegenPlugins"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenPlugins">>(
        "post",
        interpolate("/admin/dev/codegen/plugins", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenPreview(
      input: OperationInput<"devCodegenPreview"> & {
        body: OperationBody<"devCodegenPreview">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenPreview">>(
        "post",
        interpolate("/admin/dev/codegen/preview", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenPreviewSpec(
      input: OperationInput<"devCodegenPreviewSpec"> & {
        body: OperationBody<"devCodegenPreviewSpec">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenPreviewSpec">>(
        "post",
        interpolate("/admin/dev/codegen/preview-spec", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenRegister(
      input: OperationInput<"devCodegenRegister"> & {
        body: OperationBody<"devCodegenRegister">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenRegister">>(
        "post",
        interpolate("/admin/dev/codegen/register", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenSave(
      input: OperationInput<"devCodegenSave"> & {
        body: OperationBody<"devCodegenSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenSave">>(
        "post",
        interpolate("/admin/dev/codegen/save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenSaveSpec(
      input: OperationInput<"devCodegenSaveSpec"> & {
        body: OperationBody<"devCodegenSaveSpec">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenSaveSpec">>(
        "post",
        interpolate("/admin/dev/codegen/save-spec", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenSchemaSpec(
      input: OperationInput<"devCodegenSchemaSpec"> & {
        body: OperationBody<"devCodegenSchemaSpec">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenSchemaSpec">>(
        "post",
        interpolate("/admin/dev/codegen/schema-spec", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenSync(
      input: OperationInput<"devCodegenSync"> & {
        body: OperationBody<"devCodegenSync">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenSync">>(
        "post",
        interpolate("/admin/dev/codegen/sync", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenTables(
      input: OperationInput<"devCodegenTables"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenTables">>(
        "post",
        interpolate("/admin/dev/codegen/tables", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenValidateSpec(
      input: OperationInput<"devCodegenValidateSpec"> & {
        body: OperationBody<"devCodegenValidateSpec">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenValidateSpec">>(
        "post",
        interpolate("/admin/dev/codegen/validate-spec", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenWrite(
      input: OperationInput<"devCodegenWrite"> & {
        body: OperationBody<"devCodegenWrite">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenWrite">>(
        "post",
        interpolate("/admin/dev/codegen/write", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    devCodegenWriteSpec(
      input: OperationInput<"devCodegenWriteSpec"> & {
        body: OperationBody<"devCodegenWriteSpec">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"devCodegenWriteSpec">>(
        "post",
        interpolate("/admin/dev/codegen/write-spec", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    fileAssetDownload(
      input: OperationInput<"fileAssetDownload"> & {
        body: OperationBody<"fileAssetDownload">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileAssetDownload">>(
        "post",
        interpolate("/admin/file/asset/download", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    fileAssetFormUpload(
      input: OperationInput<"fileAssetFormUpload"> & {
        body: OperationBody<"fileAssetFormUpload">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileAssetFormUpload">>(
        "post",
        interpolate("/admin/file/asset/form-upload", input.path),
        {
          params: input.query,
          headers: input.headers,
          data: multipart(input.body)
        },
        config
      );
    },
    fileAssetInfo(
      input: OperationInput<"fileAssetInfo"> & {
        body: OperationBody<"fileAssetInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileAssetInfo">>(
        "post",
        interpolate("/admin/file/asset/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    fileAssetPage(
      input: OperationInput<"fileAssetPage"> & {
        body: OperationBody<"fileAssetPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileAssetPage">>(
        "post",
        interpolate("/admin/file/asset/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    fileAssetSchema(
      input: OperationInput<"fileAssetSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileAssetSchema">>(
        "get",
        interpolate("/admin/file/asset/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    fileAssetUpload(
      input: OperationInput<"fileAssetUpload"> & {
        body: OperationBody<"fileAssetUpload">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileAssetUpload">>(
        "post",
        interpolate("/admin/file/asset/upload", input.path),
        {
          params: input.query,
          headers: input.headers,
          data: multipart(input.body)
        },
        config
      );
    },
    fileUploadCancel(
      input: OperationInput<"fileUploadCancel"> & {
        body: OperationBody<"fileUploadCancel">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileUploadCancel">>(
        "post",
        interpolate("/admin/file/asset/upload-cancel", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    fileUploadFinish(
      input: OperationInput<"fileUploadFinish"> & {
        body: OperationBody<"fileUploadFinish">;
        headers: OperationParameter<"fileUploadFinish", "header">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileUploadFinish">>(
        "post",
        interpolate("/admin/file/asset/upload-finish", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    fileUploadPart(
      input: OperationInput<"fileUploadPart"> & {
        body: OperationBody<"fileUploadPart">;
        query: OperationParameter<"fileUploadPart", "query">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileUploadPart">>(
        "post",
        interpolate("/admin/file/asset/upload-part", input.path),
        {
          params: input.query,
          headers: input.headers,
          data: multipart(input.body)
        },
        config
      );
    },
    fileUploadPolicy(
      input: OperationInput<"fileUploadPolicy"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileUploadPolicy">>(
        "get",
        interpolate("/admin/file/asset/upload-policy", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    fileUploadStart(
      input: OperationInput<"fileUploadStart"> & {
        body: OperationBody<"fileUploadStart">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileUploadStart">>(
        "post",
        interpolate("/admin/file/asset/upload-start", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    fileStorageInfo(
      input: OperationInput<"fileStorageInfo"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileStorageInfo">>(
        "get",
        interpolate("/admin/file/storage", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    fileStorageSave(
      input: OperationInput<"fileStorageSave"> & {
        body: OperationBody<"fileStorageSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileStorageSave">>(
        "post",
        interpolate("/admin/file/storage/save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    fileStoragePolicy(
      input: OperationInput<"fileStoragePolicy"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileStoragePolicy">>(
        "get",
        interpolate("/admin/file/storage/upload-policy", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    fileUploadPolicySave(
      input: OperationInput<"fileUploadPolicySave"> & {
        body: OperationBody<"fileUploadPolicySave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"fileUploadPolicySave">>(
        "post",
        interpolate("/admin/file/storage/upload-policy", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formDefinitionAdd(
      input: OperationInput<"formDefinitionAdd"> & {
        body: OperationBody<"formDefinitionAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formDefinitionAdd">>(
        "post",
        interpolate("/admin/form/definition/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formDefinitionCurrentPage(
      input: OperationInput<"formDefinitionCurrentPage"> & {
        body: OperationBody<"formDefinitionCurrentPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formDefinitionCurrentPage">>(
        "post",
        interpolate("/admin/form/definition/current-page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formDefinitionInfo(
      input: OperationInput<"formDefinitionInfo"> & {
        body: OperationBody<"formDefinitionInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formDefinitionInfo">>(
        "post",
        interpolate("/admin/form/definition/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formDefinitionInspect(
      input: OperationInput<"formDefinitionInspect"> & {
        body: OperationBody<"formDefinitionInspect">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formDefinitionInspect">>(
        "post",
        interpolate("/admin/form/definition/inspect", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formDefinitionPage(
      input: OperationInput<"formDefinitionPage"> & {
        body: OperationBody<"formDefinitionPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formDefinitionPage">>(
        "post",
        interpolate("/admin/form/definition/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formDefinitionRevise(
      input: OperationInput<"formDefinitionRevise"> & {
        body: OperationBody<"formDefinitionRevise">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formDefinitionRevise">>(
        "post",
        interpolate("/admin/form/definition/revise", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formDefinitionSchema(
      input: OperationInput<"formDefinitionSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formDefinitionSchema">>(
        "get",
        interpolate("/admin/form/definition/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formDefinitionSetArchived(
      input: OperationInput<"formDefinitionSetArchived"> & {
        body: OperationBody<"formDefinitionSetArchived">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formDefinitionSetArchived">>(
        "post",
        interpolate("/admin/form/definition/set-archived", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formDefinitionValidate(
      input: OperationInput<"formDefinitionValidate"> & {
        body: OperationBody<"formDefinitionValidate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formDefinitionValidate">>(
        "post",
        interpolate("/admin/form/definition/validate", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formReferenceRead(
      input: OperationInput<"formReferenceRead"> & {
        body: OperationBody<"formReferenceRead">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formReferenceRead">>(
        "post",
        interpolate("/admin/form/reference/read", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formReferenceSearch(
      input: OperationInput<"formReferenceSearch"> & {
        body: OperationBody<"formReferenceSearch">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formReferenceSearch">>(
        "post",
        interpolate("/admin/form/reference/search", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formReferenceSources(
      input: OperationInput<"formReferenceSources"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formReferenceSources">>(
        "post",
        interpolate("/admin/form/reference/sources", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formSubmissionAdd(
      input: OperationInput<"formSubmissionAdd"> & {
        body: OperationBody<"formSubmissionAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formSubmissionAdd">>(
        "post",
        interpolate("/admin/form/submission/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formSubmissionInfo(
      input: OperationInput<"formSubmissionInfo"> & {
        body: OperationBody<"formSubmissionInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formSubmissionInfo">>(
        "post",
        interpolate("/admin/form/submission/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formSubmissionMine(
      input: OperationInput<"formSubmissionMine"> & {
        body: OperationBody<"formSubmissionMine">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formSubmissionMine">>(
        "post",
        interpolate("/admin/form/submission/mine", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formSubmissionPage(
      input: OperationInput<"formSubmissionPage"> & {
        body: OperationBody<"formSubmissionPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formSubmissionPage">>(
        "post",
        interpolate("/admin/form/submission/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    formSubmissionSchema(
      input: OperationInput<"formSubmissionSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"formSubmissionSchema">>(
        "get",
        interpolate("/admin/form/submission/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    integrationAppInfo(
      input: OperationInput<"integrationAppInfo"> & {
        body: OperationBody<"integrationAppInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"integrationAppInfo">>(
        "post",
        interpolate("/admin/integration/app/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    integrationAppPage(
      input: OperationInput<"integrationAppPage"> & {
        body: OperationBody<"integrationAppPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"integrationAppPage">>(
        "post",
        interpolate("/admin/integration/app/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    integrationAppSave(
      input: OperationInput<"integrationAppSave"> & {
        body: OperationBody<"integrationAppSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"integrationAppSave">>(
        "post",
        interpolate("/admin/integration/app/save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    integrationAppSchema(
      input: OperationInput<"integrationAppSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"integrationAppSchema">>(
        "get",
        interpolate("/admin/integration/app/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    integrationAppSync(
      input: OperationInput<"integrationAppSync"> & {
        body: OperationBody<"integrationAppSync">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"integrationAppSync">>(
        "post",
        interpolate("/admin/integration/app/sync", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    integrationLoginExchange(
      input: OperationInput<"integrationLoginExchange"> & {
        body: OperationBody<"integrationLoginExchange">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"integrationLoginExchange">>(
        "post",
        interpolate("/admin/integration/login/exchange", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    integrationLoginStart(
      input: OperationInput<"integrationLoginStart"> & {
        body: OperationBody<"integrationLoginStart">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"integrationLoginStart">>(
        "post",
        interpolate("/admin/integration/login/start", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    integrationSyncLogInfo(
      input: OperationInput<"integrationSyncLogInfo"> & {
        body: OperationBody<"integrationSyncLogInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"integrationSyncLogInfo">>(
        "post",
        interpolate("/admin/integration/sync-log/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    integrationSyncLogPage(
      input: OperationInput<"integrationSyncLogPage"> & {
        body: OperationBody<"integrationSyncLogPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"integrationSyncLogPage">>(
        "post",
        interpolate("/admin/integration/sync-log/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    integrationSyncLogSchema(
      input: OperationInput<"integrationSyncLogSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"integrationSyncLogSchema">>(
        "get",
        interpolate("/admin/integration/sync-log/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    mcpConfiguration(
      input: OperationInput<"mcpConfiguration"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"mcpConfiguration">>(
        "get",
        interpolate("/admin/mcp/config", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    mcpAccess(
      input: OperationInput<"mcpAccess"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"mcpAccess">>(
        "get",
        interpolate("/admin/mcp/config/access", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    mcpDelegationSave(
      input: OperationInput<"mcpDelegationSave"> & {
        body: OperationBody<"mcpDelegationSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"mcpDelegationSave">>(
        "post",
        interpolate("/admin/mcp/config/delegation", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    mcpDelegations(
      input: OperationInput<"mcpDelegations"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"mcpDelegations">>(
        "get",
        interpolate("/admin/mcp/config/delegations", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    mcpConfigurationSave(
      input: OperationInput<"mcpConfigurationSave"> & {
        body: OperationBody<"mcpConfigurationSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"mcpConfigurationSave">>(
        "post",
        interpolate("/admin/mcp/config/save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    mcpEventInfo(
      input: OperationInput<"mcpEventInfo"> & {
        body: OperationBody<"mcpEventInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"mcpEventInfo">>(
        "post",
        interpolate("/admin/mcp/event/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    mcpEventPage(
      input: OperationInput<"mcpEventPage"> & {
        body: OperationBody<"mcpEventPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"mcpEventPage">>(
        "post",
        interpolate("/admin/mcp/event/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    mcpEventSchema(
      input: OperationInput<"mcpEventSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"mcpEventSchema">>(
        "get",
        interpolate("/admin/mcp/event/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    mcpOperationListInfo(
      input: OperationInput<"mcpOperationListInfo"> & {
        body: OperationBody<"mcpOperationListInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"mcpOperationListInfo">>(
        "post",
        interpolate("/admin/mcp/operation-list/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    mcpOperationListPage(
      input: OperationInput<"mcpOperationListPage"> & {
        body: OperationBody<"mcpOperationListPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"mcpOperationListPage">>(
        "post",
        interpolate("/admin/mcp/operation-list/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    mcpOperationListSchema(
      input: OperationInput<"mcpOperationListSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"mcpOperationListSchema">>(
        "get",
        interpolate("/admin/mcp/operation-list/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    mcpOperationDecide(
      input: OperationInput<"mcpOperationDecide"> & {
        body: OperationBody<"mcpOperationDecide">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"mcpOperationDecide">>(
        "post",
        interpolate("/admin/mcp/operation/decide", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    mcpOperationDetails(
      input: OperationInput<"mcpOperationDetails"> & {
        query: OperationParameter<"mcpOperationDetails", "query">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"mcpOperationDetails">>(
        "get",
        interpolate("/admin/mcp/operation/details", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    mcpOperations(
      input: OperationInput<"mcpOperations"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"mcpOperations">>(
        "get",
        interpolate("/admin/mcp/operation/mine", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    memberAccountInfo(
      input: OperationInput<"memberAccountInfo"> & {
        body: OperationBody<"memberAccountInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"memberAccountInfo">>(
        "post",
        interpolate("/admin/member/account/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    memberOverview(
      input: OperationInput<"memberOverview"> & {
        body: OperationBody<"memberOverview">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"memberOverview">>(
        "post",
        interpolate("/admin/member/account/overview", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    memberAccountPage(
      input: OperationInput<"memberAccountPage"> & {
        body: OperationBody<"memberAccountPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"memberAccountPage">>(
        "post",
        interpolate("/admin/member/account/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    memberRevoke(
      input: OperationInput<"memberRevoke"> & {
        body: OperationBody<"memberRevoke">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"memberRevoke">>(
        "post",
        interpolate("/admin/member/account/revoke", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    memberAccountSchema(
      input: OperationInput<"memberAccountSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"memberAccountSchema">>(
        "get",
        interpolate("/admin/member/account/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    memberState(
      input: OperationInput<"memberState"> & {
        body: OperationBody<"memberState">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"memberState">>(
        "post",
        interpolate("/admin/member/account/state", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    memberConfigure(
      input: OperationInput<"memberConfigure"> & {
        body: OperationBody<"memberConfigure">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"memberConfigure">>(
        "post",
        interpolate("/admin/member/client/configure", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    memberClientInfo(
      input: OperationInput<"memberClientInfo"> & {
        body: OperationBody<"memberClientInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"memberClientInfo">>(
        "post",
        interpolate("/admin/member/client/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    memberClientPage(
      input: OperationInput<"memberClientPage"> & {
        body: OperationBody<"memberClientPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"memberClientPage">>(
        "post",
        interpolate("/admin/member/client/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    memberClientSchema(
      input: OperationInput<"memberClientSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"memberClientSchema">>(
        "get",
        interpolate("/admin/member/client/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    notifyMessageDeliveries(
      input: OperationInput<"notifyMessageDeliveries"> & {
        body: OperationBody<"notifyMessageDeliveries">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"notifyMessageDeliveries">>(
        "post",
        interpolate("/admin/notify/message/deliveries", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    notifyMessageInfo(
      input: OperationInput<"notifyMessageInfo"> & {
        body: OperationBody<"notifyMessageInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"notifyMessageInfo">>(
        "post",
        interpolate("/admin/notify/message/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    notifyMessagePage(
      input: OperationInput<"notifyMessagePage"> & {
        body: OperationBody<"notifyMessagePage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"notifyMessagePage">>(
        "post",
        interpolate("/admin/notify/message/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    notifyMessageRead(
      input: OperationInput<"notifyMessageRead"> & {
        body: OperationBody<"notifyMessageRead">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"notifyMessageRead">>(
        "post",
        interpolate("/admin/notify/message/read", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    notifyMessageReadAll(
      input: OperationInput<"notifyMessageReadAll"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"notifyMessageReadAll">>(
        "post",
        interpolate("/admin/notify/message/read-all", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    notifyMessageReviewDelivery(
      input: OperationInput<"notifyMessageReviewDelivery"> & {
        body: OperationBody<"notifyMessageReviewDelivery">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<
        OperationResponse<"notifyMessageReviewDelivery">
      >(
        "post",
        interpolate("/admin/notify/message/review-delivery", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    notifyMessageSchema(
      input: OperationInput<"notifyMessageSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"notifyMessageSchema">>(
        "get",
        interpolate("/admin/notify/message/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    notifyMessageUnread(
      input: OperationInput<"notifyMessageUnread"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"notifyMessageUnread">>(
        "get",
        interpolate("/admin/notify/message/unread", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthClientDelete(
      input: OperationInput<"oauthClientDelete"> & {
        body: OperationBody<"oauthClientDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthClientDelete">>(
        "post",
        interpolate("/admin/oauth/client/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthClientInfo(
      input: OperationInput<"oauthClientInfo"> & {
        body: OperationBody<"oauthClientInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthClientInfo">>(
        "post",
        interpolate("/admin/oauth/client/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthIntegrationInfo(
      input: OperationInput<"oauthIntegrationInfo"> & {
        query: OperationParameter<"oauthIntegrationInfo", "query">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthIntegrationInfo">>(
        "get",
        interpolate("/admin/oauth/client/integration", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthIntegrationSave(
      input: OperationInput<"oauthIntegrationSave"> & {
        body: OperationBody<"oauthIntegrationSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthIntegrationSave">>(
        "post",
        interpolate("/admin/oauth/client/integration-save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthClientPage(
      input: OperationInput<"oauthClientPage"> & {
        body: OperationBody<"oauthClientPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthClientPage">>(
        "post",
        interpolate("/admin/oauth/client/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthClientSave(
      input: OperationInput<"oauthClientSave"> & {
        body: OperationBody<"oauthClientSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthClientSave">>(
        "post",
        interpolate("/admin/oauth/client/save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthClientSchema(
      input: OperationInput<"oauthClientSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthClientSchema">>(
        "get",
        interpolate("/admin/oauth/client/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthScopes(
      input: OperationInput<"oauthScopes"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthScopes">>(
        "get",
        interpolate("/admin/oauth/client/scopes", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthStatus(
      input: OperationInput<"oauthStatus"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthStatus">>(
        "get",
        interpolate("/admin/oauth/client/status", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthEventInfo(
      input: OperationInput<"oauthEventInfo"> & {
        body: OperationBody<"oauthEventInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthEventInfo">>(
        "post",
        interpolate("/admin/oauth/event/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthEventPage(
      input: OperationInput<"oauthEventPage"> & {
        body: OperationBody<"oauthEventPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthEventPage">>(
        "post",
        interpolate("/admin/oauth/event/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthEventSchema(
      input: OperationInput<"oauthEventSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthEventSchema">>(
        "get",
        interpolate("/admin/oauth/event/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthGrantInfo(
      input: OperationInput<"oauthGrantInfo"> & {
        body: OperationBody<"oauthGrantInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthGrantInfo">>(
        "post",
        interpolate("/admin/oauth/grant/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthLogoutDeliveries(
      input: OperationInput<"oauthLogoutDeliveries"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthLogoutDeliveries">>(
        "get",
        interpolate("/admin/oauth/grant/logout-deliveries", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthMyGrants(
      input: OperationInput<"oauthMyGrants"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthMyGrants">>(
        "get",
        interpolate("/admin/oauth/grant/mine", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthGrantPage(
      input: OperationInput<"oauthGrantPage"> & {
        body: OperationBody<"oauthGrantPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthGrantPage">>(
        "post",
        interpolate("/admin/oauth/grant/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthGrantRevoke(
      input: OperationInput<"oauthGrantRevoke"> & {
        body: OperationBody<"oauthGrantRevoke">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthGrantRevoke">>(
        "post",
        interpolate("/admin/oauth/grant/revoke", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthMyGrantRevoke(
      input: OperationInput<"oauthMyGrantRevoke"> & {
        body: OperationBody<"oauthMyGrantRevoke">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthMyGrantRevoke">>(
        "post",
        interpolate("/admin/oauth/grant/revoke-mine", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthGrantSchema(
      input: OperationInput<"oauthGrantSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthGrantSchema">>(
        "get",
        interpolate("/admin/oauth/grant/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthSignOutApps(
      input: OperationInput<"oauthSignOutApps"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthSignOutApps">>(
        "post",
        interpolate("/admin/oauth/grant/sign-out-apps", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthInteractionDetails(
      input: OperationInput<"oauthInteractionDetails"> & {
        query: OperationParameter<"oauthInteractionDetails", "query">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthInteractionDetails">>(
        "get",
        interpolate("/admin/oauth/interaction", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthInteractionComplete(
      input: OperationInput<"oauthInteractionComplete"> & {
        body: OperationBody<"oauthInteractionComplete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthInteractionComplete">>(
        "post",
        interpolate("/admin/oauth/interaction/complete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    oauthServiceAccountCreate(
      input: OperationInput<"oauthServiceAccountCreate"> & {
        body: OperationBody<"oauthServiceAccountCreate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"oauthServiceAccountCreate">>(
        "post",
        interpolate("/admin/oauth/service-account/create", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    orderTestAdd(
      input: OperationInput<"orderTestAdd"> & {
        body: OperationBody<"orderTestAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"orderTestAdd">>(
        "post",
        interpolate("/admin/order/test/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    orderTestDelete(
      input: OperationInput<"orderTestDelete"> & {
        body: OperationBody<"orderTestDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"orderTestDelete">>(
        "post",
        interpolate("/admin/order/test/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    orderTestExport(
      input: OperationInput<"orderTestExport"> & {
        body: OperationBody<"orderTestExport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"orderTestExport">>(
        "post",
        interpolate("/admin/order/test/export", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    orderTestInfo(
      input: OperationInput<"orderTestInfo"> & {
        body: OperationBody<"orderTestInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"orderTestInfo">>(
        "post",
        interpolate("/admin/order/test/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    orderTestPage(
      input: OperationInput<"orderTestPage"> & {
        body: OperationBody<"orderTestPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"orderTestPage">>(
        "post",
        interpolate("/admin/order/test/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    orderTestReviewPlan(
      input: OperationInput<"orderTestReviewPlan"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"orderTestReviewPlan">>(
        "post",
        interpolate("/admin/order/test/review-plan", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    orderTestSchema(
      input: OperationInput<"orderTestSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"orderTestSchema">>(
        "get",
        interpolate("/admin/order/test/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    orderTestSubmit(
      input: OperationInput<"orderTestSubmit"> & {
        body: OperationBody<"orderTestSubmit">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"orderTestSubmit">>(
        "post",
        interpolate("/admin/order/test/submit", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    orderTestUpdate(
      input: OperationInput<"orderTestUpdate"> & {
        body: OperationBody<"orderTestUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"orderTestUpdate">>(
        "post",
        interpolate("/admin/order/test/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformMonitorInfo(
      input: OperationInput<"platformMonitorInfo"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformMonitorInfo">>(
        "get",
        interpolate("/admin/platform/monitor/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPackageAdd(
      input: OperationInput<"platformPackageAdd"> & {
        body: OperationBody<"platformPackageAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPackageAdd">>(
        "post",
        interpolate("/admin/platform/package/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPackageDelete(
      input: OperationInput<"platformPackageDelete"> & {
        body: OperationBody<"platformPackageDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPackageDelete">>(
        "post",
        interpolate("/admin/platform/package/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPackageExport(
      input: OperationInput<"platformPackageExport"> & {
        body: OperationBody<"platformPackageExport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPackageExport">>(
        "post",
        interpolate("/admin/platform/package/export", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    platformPackageInfo(
      input: OperationInput<"platformPackageInfo"> & {
        body: OperationBody<"platformPackageInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPackageInfo">>(
        "post",
        interpolate("/admin/platform/package/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPackageMenus(
      input: OperationInput<"platformPackageMenus"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPackageMenus">>(
        "post",
        interpolate("/admin/platform/package/menus", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPackagePage(
      input: OperationInput<"platformPackagePage"> & {
        body: OperationBody<"platformPackagePage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPackagePage">>(
        "post",
        interpolate("/admin/platform/package/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPackageSchema(
      input: OperationInput<"platformPackageSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPackageSchema">>(
        "get",
        interpolate("/admin/platform/package/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPackageUpdate(
      input: OperationInput<"platformPackageUpdate"> & {
        body: OperationBody<"platformPackageUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPackageUpdate">>(
        "post",
        interpolate("/admin/platform/package/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPluginsDisable(
      input: OperationInput<"platformPluginsDisable"> & {
        body: OperationBody<"platformPluginsDisable">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPluginsDisable">>(
        "post",
        interpolate("/admin/platform/plugins/disable", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPluginsEnable(
      input: OperationInput<"platformPluginsEnable"> & {
        body: OperationBody<"platformPluginsEnable">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPluginsEnable">>(
        "post",
        interpolate("/admin/platform/plugins/enable", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPluginsInstall(
      input: OperationInput<"platformPluginsInstall"> & {
        body: OperationBody<"platformPluginsInstall">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPluginsInstall">>(
        "post",
        interpolate("/admin/platform/plugins/install", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPluginsList(
      input: OperationInput<"platformPluginsList"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPluginsList">>(
        "get",
        interpolate("/admin/platform/plugins/list", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPluginsRollback(
      input: OperationInput<"platformPluginsRollback"> & {
        body: OperationBody<"platformPluginsRollback">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPluginsRollback">>(
        "post",
        interpolate("/admin/platform/plugins/rollback", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPluginsUninstall(
      input: OperationInput<"platformPluginsUninstall"> & {
        body: OperationBody<"platformPluginsUninstall">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPluginsUninstall">>(
        "post",
        interpolate("/admin/platform/plugins/uninstall", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPluginsUpgrade(
      input: OperationInput<"platformPluginsUpgrade"> & {
        body: OperationBody<"platformPluginsUpgrade">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPluginsUpgrade">>(
        "post",
        interpolate("/admin/platform/plugins/upgrade", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformPluginsUpload(
      input: OperationInput<"platformPluginsUpload"> & {
        body: OperationBody<"platformPluginsUpload">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformPluginsUpload">>(
        "post",
        interpolate("/admin/platform/plugins/upload", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformRealtimeInfo(
      input: OperationInput<"platformRealtimeInfo"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformRealtimeInfo">>(
        "get",
        interpolate("/admin/platform/realtime/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformRealtimeSave(
      input: OperationInput<"platformRealtimeSave"> & {
        body: OperationBody<"platformRealtimeSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformRealtimeSave">>(
        "post",
        interpolate("/admin/platform/realtime/save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformRealtimeStatus(
      input: OperationInput<"platformRealtimeStatus"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformRealtimeStatus">>(
        "get",
        interpolate("/admin/platform/realtime/status", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformRealtimeTest(
      input: OperationInput<"platformRealtimeTest"> & {
        body: OperationBody<"platformRealtimeTest">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformRealtimeTest">>(
        "post",
        interpolate("/admin/platform/realtime/test", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformTenantAdd(
      input: OperationInput<"platformTenantAdd"> & {
        body: OperationBody<"platformTenantAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformTenantAdd">>(
        "post",
        interpolate("/admin/platform/tenant/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformTenantDelete(
      input: OperationInput<"platformTenantDelete"> & {
        body: OperationBody<"platformTenantDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformTenantDelete">>(
        "post",
        interpolate("/admin/platform/tenant/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformTenantExport(
      input: OperationInput<"platformTenantExport"> & {
        body: OperationBody<"platformTenantExport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformTenantExport">>(
        "post",
        interpolate("/admin/platform/tenant/export", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    platformTenantInfo(
      input: OperationInput<"platformTenantInfo"> & {
        body: OperationBody<"platformTenantInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformTenantInfo">>(
        "post",
        interpolate("/admin/platform/tenant/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformTenantPage(
      input: OperationInput<"platformTenantPage"> & {
        body: OperationBody<"platformTenantPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformTenantPage">>(
        "post",
        interpolate("/admin/platform/tenant/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformTenantSchema(
      input: OperationInput<"platformTenantSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformTenantSchema">>(
        "get",
        interpolate("/admin/platform/tenant/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformTenantUpdate(
      input: OperationInput<"platformTenantUpdate"> & {
        body: OperationBody<"platformTenantUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformTenantUpdate">>(
        "post",
        interpolate("/admin/platform/tenant/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    platformTenantUsage(
      input: OperationInput<"platformTenantUsage"> & {
        body: OperationBody<"platformTenantUsage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"platformTenantUsage">>(
        "post",
        interpolate("/admin/platform/tenant/usage", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    pluginResourceExecute(
      input: OperationInput<"pluginResourceExecute"> & {
        body: OperationBody<"pluginResourceExecute">;
        path: OperationParameter<"pluginResourceExecute", "path">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"pluginResourceExecute">>(
        "post",
        interpolate("/admin/plugin/{id}/{resource}/{action}", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    purchasingSupplierAdd(
      input: OperationInput<"purchasingSupplierAdd"> & {
        body: OperationBody<"purchasingSupplierAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"purchasingSupplierAdd">>(
        "post",
        interpolate("/admin/purchasing/supplier/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    purchasingSupplierDelete(
      input: OperationInput<"purchasingSupplierDelete"> & {
        body: OperationBody<"purchasingSupplierDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"purchasingSupplierDelete">>(
        "post",
        interpolate("/admin/purchasing/supplier/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    purchasingSupplierInfo(
      input: OperationInput<"purchasingSupplierInfo"> & {
        body: OperationBody<"purchasingSupplierInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"purchasingSupplierInfo">>(
        "post",
        interpolate("/admin/purchasing/supplier/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    purchasingSupplierPage(
      input: OperationInput<"purchasingSupplierPage"> & {
        body: OperationBody<"purchasingSupplierPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"purchasingSupplierPage">>(
        "post",
        interpolate("/admin/purchasing/supplier/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    purchasingSupplierPurge(
      input: OperationInput<"purchasingSupplierPurge"> & {
        body: OperationBody<"purchasingSupplierPurge">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"purchasingSupplierPurge">>(
        "post",
        interpolate("/admin/purchasing/supplier/purge", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    purchasingSupplierRecyclePage(
      input: OperationInput<"purchasingSupplierRecyclePage"> & {
        body: OperationBody<"purchasingSupplierRecyclePage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<
        OperationResponse<"purchasingSupplierRecyclePage">
      >(
        "post",
        interpolate("/admin/purchasing/supplier/recycle/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    purchasingSupplierRestore(
      input: OperationInput<"purchasingSupplierRestore"> & {
        body: OperationBody<"purchasingSupplierRestore">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"purchasingSupplierRestore">>(
        "post",
        interpolate("/admin/purchasing/supplier/restore", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    purchasingSupplierReviewPlan(
      input: OperationInput<"purchasingSupplierReviewPlan"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<
        OperationResponse<"purchasingSupplierReviewPlan">
      >(
        "post",
        interpolate("/admin/purchasing/supplier/review-plan", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    purchasingSupplierSchema(
      input: OperationInput<"purchasingSupplierSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"purchasingSupplierSchema">>(
        "get",
        interpolate("/admin/purchasing/supplier/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    purchasingSupplierSubmit(
      input: OperationInput<"purchasingSupplierSubmit"> & {
        body: OperationBody<"purchasingSupplierSubmit">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"purchasingSupplierSubmit">>(
        "post",
        interpolate("/admin/purchasing/supplier/submit", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    purchasingSupplierUpdate(
      input: OperationInput<"purchasingSupplierUpdate"> & {
        body: OperationBody<"purchasingSupplierUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"purchasingSupplierUpdate">>(
        "post",
        interpolate("/admin/purchasing/supplier/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    realtimeTicket(
      input: OperationInput<"realtimeTicket"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"realtimeTicket">>(
        "post",
        interpolate("/admin/realtime/ticket", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    sessionAuthenticatorBegin(
      input: OperationInput<"sessionAuthenticatorBegin"> & {
        body: OperationBody<"sessionAuthenticatorBegin">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"sessionAuthenticatorBegin">>(
        "post",
        interpolate("/admin/session/authenticator/begin", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    sessionAuthenticatorConfirm(
      input: OperationInput<"sessionAuthenticatorConfirm"> & {
        body: OperationBody<"sessionAuthenticatorConfirm">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<
        OperationResponse<"sessionAuthenticatorConfirm">
      >(
        "post",
        interpolate("/admin/session/authenticator/confirm", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    sessionAuthenticatorDisable(
      input: OperationInput<"sessionAuthenticatorDisable"> & {
        body: OperationBody<"sessionAuthenticatorDisable">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<
        OperationResponse<"sessionAuthenticatorDisable">
      >(
        "post",
        interpolate("/admin/session/authenticator/disable", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    sessionAuthenticatorRecoveryCodes(
      input: OperationInput<"sessionAuthenticatorRecoveryCodes"> & {
        body: OperationBody<"sessionAuthenticatorRecoveryCodes">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<
        OperationResponse<"sessionAuthenticatorRecoveryCodes">
      >(
        "post",
        interpolate("/admin/session/authenticator/recovery-codes", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    sessionAuthenticatorStatus(
      input: OperationInput<"sessionAuthenticatorStatus"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"sessionAuthenticatorStatus">>(
        "get",
        interpolate("/admin/session/authenticator/status", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    sessionMenu(
      input: OperationInput<"sessionMenu"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"sessionMenu">>(
        "get",
        interpolate("/admin/session/menu", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    sessionPreferenceGet(
      input: OperationInput<"sessionPreferenceGet"> & {
        query: OperationParameter<"sessionPreferenceGet", "query">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"sessionPreferenceGet">>(
        "get",
        interpolate("/admin/session/preference", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    sessionPreferenceDelete(
      input: OperationInput<"sessionPreferenceDelete"> & {
        body: OperationBody<"sessionPreferenceDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"sessionPreferenceDelete">>(
        "post",
        interpolate("/admin/session/preference/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    sessionPreferenceSave(
      input: OperationInput<"sessionPreferenceSave"> & {
        body: OperationBody<"sessionPreferenceSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"sessionPreferenceSave">>(
        "post",
        interpolate("/admin/session/preference/save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    sessionProfile(
      input: OperationInput<"sessionProfile"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"sessionProfile">>(
        "get",
        interpolate("/admin/session/profile", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    sessionSwitchOrg(
      input: OperationInput<"sessionSwitchOrg"> & {
        body: OperationBody<"sessionSwitchOrg">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"sessionSwitchOrg">>(
        "post",
        interpolate("/admin/session/switch-org", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    socialBindingList(
      input: OperationInput<"socialBindingList"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"socialBindingList">>(
        "get",
        interpolate("/admin/social/binding", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    socialBindingExchange(
      input: OperationInput<"socialBindingExchange"> & {
        body: OperationBody<"socialBindingExchange">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"socialBindingExchange">>(
        "post",
        interpolate("/admin/social/binding/exchange", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    socialBindingStart(
      input: OperationInput<"socialBindingStart"> & {
        body: OperationBody<"socialBindingStart">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"socialBindingStart">>(
        "post",
        interpolate("/admin/social/binding/start", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    socialBindingUnlink(
      input: OperationInput<"socialBindingUnlink"> & {
        body: OperationBody<"socialBindingUnlink">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"socialBindingUnlink">>(
        "post",
        interpolate("/admin/social/binding/unlink", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    socialConfigList(
      input: OperationInput<"socialConfigList"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"socialConfigList">>(
        "get",
        interpolate("/admin/social/config", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    socialConfigSave(
      input: OperationInput<"socialConfigSave"> & {
        body: OperationBody<"socialConfigSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"socialConfigSave">>(
        "post",
        interpolate("/admin/social/config/save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    socialLoginExchange(
      input: OperationInput<"socialLoginExchange"> & {
        body: OperationBody<"socialLoginExchange">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"socialLoginExchange">>(
        "post",
        interpolate("/admin/social/login/exchange", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    socialLoginOptions(
      input: OperationInput<"socialLoginOptions"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"socialLoginOptions">>(
        "get",
        interpolate("/admin/social/login/options", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    socialLoginStart(
      input: OperationInput<"socialLoginStart"> & {
        body: OperationBody<"socialLoginStart">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"socialLoginStart">>(
        "post",
        interpolate("/admin/social/login/start", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemCodeRuleAdd(
      input: OperationInput<"systemCodeRuleAdd"> & {
        body: OperationBody<"systemCodeRuleAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemCodeRuleAdd">>(
        "post",
        interpolate("/admin/system/code-rule/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    codeRuleBindingSet(
      input: OperationInput<"codeRuleBindingSet"> & {
        body: OperationBody<"codeRuleBindingSet">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"codeRuleBindingSet">>(
        "post",
        interpolate("/admin/system/code-rule/binding/set", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemCodeRuleDelete(
      input: OperationInput<"systemCodeRuleDelete"> & {
        body: OperationBody<"systemCodeRuleDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemCodeRuleDelete">>(
        "post",
        interpolate("/admin/system/code-rule/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    codeRuleHistory(
      input: OperationInput<"codeRuleHistory"> & {
        body: OperationBody<"codeRuleHistory">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"codeRuleHistory">>(
        "post",
        interpolate("/admin/system/code-rule/history", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemCodeRuleInfo(
      input: OperationInput<"systemCodeRuleInfo"> & {
        body: OperationBody<"systemCodeRuleInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemCodeRuleInfo">>(
        "post",
        interpolate("/admin/system/code-rule/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemCodeRulePage(
      input: OperationInput<"systemCodeRulePage"> & {
        body: OperationBody<"systemCodeRulePage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemCodeRulePage">>(
        "post",
        interpolate("/admin/system/code-rule/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    codeRulePreview(
      input: OperationInput<"codeRulePreview"> & {
        body: OperationBody<"codeRulePreview">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"codeRulePreview">>(
        "post",
        interpolate("/admin/system/code-rule/preview", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemCodeRuleSchema(
      input: OperationInput<"systemCodeRuleSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemCodeRuleSchema">>(
        "get",
        interpolate("/admin/system/code-rule/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    codeRuleTimeZones(
      input: OperationInput<"codeRuleTimeZones"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"codeRuleTimeZones">>(
        "post",
        interpolate("/admin/system/code-rule/timezones", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemCodeRuleUpdate(
      input: OperationInput<"systemCodeRuleUpdate"> & {
        body: OperationBody<"systemCodeRuleUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemCodeRuleUpdate">>(
        "post",
        interpolate("/admin/system/code-rule/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    codeRuleUsageList(
      input: OperationInput<"codeRuleUsageList"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"codeRuleUsageList">>(
        "post",
        interpolate("/admin/system/code-rule/usage/list", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    codeRuleValidate(
      input: OperationInput<"codeRuleValidate"> & {
        body: OperationBody<"codeRuleValidate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"codeRuleValidate">>(
        "post",
        interpolate("/admin/system/code-rule/validate", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemCodeSequenceInfo(
      input: OperationInput<"systemCodeSequenceInfo"> & {
        body: OperationBody<"systemCodeSequenceInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemCodeSequenceInfo">>(
        "post",
        interpolate("/admin/system/code-sequence/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemCodeSequencePage(
      input: OperationInput<"systemCodeSequencePage"> & {
        body: OperationBody<"systemCodeSequencePage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemCodeSequencePage">>(
        "post",
        interpolate("/admin/system/code-sequence/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemCodeSequenceSchema(
      input: OperationInput<"systemCodeSequenceSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemCodeSequenceSchema">>(
        "get",
        interpolate("/admin/system/code-sequence/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemDictItemAdd(
      input: OperationInput<"systemDictItemAdd"> & {
        body: OperationBody<"systemDictItemAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictItemAdd">>(
        "post",
        interpolate("/admin/system/dict-item/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemDictItemDelete(
      input: OperationInput<"systemDictItemDelete"> & {
        body: OperationBody<"systemDictItemDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictItemDelete">>(
        "post",
        interpolate("/admin/system/dict-item/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemDictItemExport(
      input: OperationInput<"systemDictItemExport"> & {
        body: OperationBody<"systemDictItemExport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictItemExport">>(
        "post",
        interpolate("/admin/system/dict-item/export", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    systemDictItemInfo(
      input: OperationInput<"systemDictItemInfo"> & {
        body: OperationBody<"systemDictItemInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictItemInfo">>(
        "post",
        interpolate("/admin/system/dict-item/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemDictItemPage(
      input: OperationInput<"systemDictItemPage"> & {
        body: OperationBody<"systemDictItemPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictItemPage">>(
        "post",
        interpolate("/admin/system/dict-item/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemDictItemSchema(
      input: OperationInput<"systemDictItemSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictItemSchema">>(
        "get",
        interpolate("/admin/system/dict-item/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemDictItemUpdate(
      input: OperationInput<"systemDictItemUpdate"> & {
        body: OperationBody<"systemDictItemUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictItemUpdate">>(
        "post",
        interpolate("/admin/system/dict-item/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemDictTypeAdd(
      input: OperationInput<"systemDictTypeAdd"> & {
        body: OperationBody<"systemDictTypeAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictTypeAdd">>(
        "post",
        interpolate("/admin/system/dict-type/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemDictionaryOptions(
      input: OperationInput<"systemDictionaryOptions"> & {
        query: OperationParameter<"systemDictionaryOptions", "query">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictionaryOptions">>(
        "get",
        interpolate("/admin/system/dict-type/data", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemDictTypeDelete(
      input: OperationInput<"systemDictTypeDelete"> & {
        body: OperationBody<"systemDictTypeDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictTypeDelete">>(
        "post",
        interpolate("/admin/system/dict-type/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemDictTypeExport(
      input: OperationInput<"systemDictTypeExport"> & {
        body: OperationBody<"systemDictTypeExport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictTypeExport">>(
        "post",
        interpolate("/admin/system/dict-type/export", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    systemDictTypeInfo(
      input: OperationInput<"systemDictTypeInfo"> & {
        body: OperationBody<"systemDictTypeInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictTypeInfo">>(
        "post",
        interpolate("/admin/system/dict-type/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemDictTypePage(
      input: OperationInput<"systemDictTypePage"> & {
        body: OperationBody<"systemDictTypePage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictTypePage">>(
        "post",
        interpolate("/admin/system/dict-type/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemDictTypeSchema(
      input: OperationInput<"systemDictTypeSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictTypeSchema">>(
        "get",
        interpolate("/admin/system/dict-type/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemDictTypeUpdate(
      input: OperationInput<"systemDictTypeUpdate"> & {
        body: OperationBody<"systemDictTypeUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemDictTypeUpdate">>(
        "post",
        interpolate("/admin/system/dict-type/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemFieldPermRegistry(
      input: OperationInput<"systemFieldPermRegistry"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemFieldPermRegistry">>(
        "get",
        interpolate("/admin/system/field-perm/registry", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemFieldAdd(
      input: OperationInput<"systemFieldAdd"> & {
        body: OperationBody<"systemFieldAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemFieldAdd">>(
        "post",
        interpolate("/admin/system/field/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemFieldDelete(
      input: OperationInput<"systemFieldDelete"> & {
        body: OperationBody<"systemFieldDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemFieldDelete">>(
        "post",
        interpolate("/admin/system/field/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemFieldInfo(
      input: OperationInput<"systemFieldInfo"> & {
        body: OperationBody<"systemFieldInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemFieldInfo">>(
        "post",
        interpolate("/admin/system/field/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemFieldOverview(
      input: OperationInput<"systemFieldOverview"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemFieldOverview">>(
        "get",
        interpolate("/admin/system/field/overview", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemFieldPage(
      input: OperationInput<"systemFieldPage"> & {
        body: OperationBody<"systemFieldPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemFieldPage">>(
        "post",
        interpolate("/admin/system/field/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemFieldSave(
      input: OperationInput<"systemFieldSave"> & {
        body: OperationBody<"systemFieldSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemFieldSave">>(
        "post",
        interpolate("/admin/system/field/save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemFieldSchema(
      input: OperationInput<"systemFieldSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemFieldSchema">>(
        "get",
        interpolate("/admin/system/field/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemFieldUpdate(
      input: OperationInput<"systemFieldUpdate"> & {
        body: OperationBody<"systemFieldUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemFieldUpdate">>(
        "post",
        interpolate("/admin/system/field/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemLoginDashboard(
      input: OperationInput<"systemLoginDashboard"> & {
        body: OperationBody<"systemLoginDashboard">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemLoginDashboard">>(
        "post",
        interpolate("/admin/system/login-log/dashboard", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemLoginLogExport(
      input: OperationInput<"systemLoginLogExport"> & {
        body: OperationBody<"systemLoginLogExport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemLoginLogExport">>(
        "post",
        interpolate("/admin/system/login-log/export", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    systemLoginLogInfo(
      input: OperationInput<"systemLoginLogInfo"> & {
        body: OperationBody<"systemLoginLogInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemLoginLogInfo">>(
        "post",
        interpolate("/admin/system/login-log/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemLoginLogPage(
      input: OperationInput<"systemLoginLogPage"> & {
        body: OperationBody<"systemLoginLogPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemLoginLogPage">>(
        "post",
        interpolate("/admin/system/login-log/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemLoginLogSchema(
      input: OperationInput<"systemLoginLogSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemLoginLogSchema">>(
        "get",
        interpolate("/admin/system/login-log/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemMenuAdd(
      input: OperationInput<"systemMenuAdd"> & {
        body: OperationBody<"systemMenuAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemMenuAdd">>(
        "post",
        interpolate("/admin/system/menu/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemMenuDelete(
      input: OperationInput<"systemMenuDelete"> & {
        body: OperationBody<"systemMenuDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemMenuDelete">>(
        "post",
        interpolate("/admin/system/menu/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemMenuExport(
      input: OperationInput<"systemMenuExport"> & {
        body: OperationBody<"systemMenuExport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemMenuExport">>(
        "post",
        interpolate("/admin/system/menu/export", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    systemMenuInfo(
      input: OperationInput<"systemMenuInfo"> & {
        body: OperationBody<"systemMenuInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemMenuInfo">>(
        "post",
        interpolate("/admin/system/menu/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemMenuPage(
      input: OperationInput<"systemMenuPage"> & {
        body: OperationBody<"systemMenuPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemMenuPage">>(
        "post",
        interpolate("/admin/system/menu/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemMenuSchema(
      input: OperationInput<"systemMenuSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemMenuSchema">>(
        "get",
        interpolate("/admin/system/menu/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemMenuTree(
      input: OperationInput<"systemMenuTree"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemMenuTree">>(
        "post",
        interpolate("/admin/system/menu/tree", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemMenuUpdate(
      input: OperationInput<"systemMenuUpdate"> & {
        body: OperationBody<"systemMenuUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemMenuUpdate">>(
        "post",
        interpolate("/admin/system/menu/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemOperationDashboard(
      input: OperationInput<"systemOperationDashboard"> & {
        body: OperationBody<"systemOperationDashboard">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemOperationDashboard">>(
        "post",
        interpolate("/admin/system/operation-log/dashboard", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemOperationLogExport(
      input: OperationInput<"systemOperationLogExport"> & {
        body: OperationBody<"systemOperationLogExport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemOperationLogExport">>(
        "post",
        interpolate("/admin/system/operation-log/export", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    systemOperationLogInfo(
      input: OperationInput<"systemOperationLogInfo"> & {
        body: OperationBody<"systemOperationLogInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemOperationLogInfo">>(
        "post",
        interpolate("/admin/system/operation-log/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemOperationLogPage(
      input: OperationInput<"systemOperationLogPage"> & {
        body: OperationBody<"systemOperationLogPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemOperationLogPage">>(
        "post",
        interpolate("/admin/system/operation-log/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemOperationLogSchema(
      input: OperationInput<"systemOperationLogSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemOperationLogSchema">>(
        "get",
        interpolate("/admin/system/operation-log/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemOrgAdd(
      input: OperationInput<"systemOrgAdd"> & {
        body: OperationBody<"systemOrgAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemOrgAdd">>(
        "post",
        interpolate("/admin/system/org/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemOrgDelete(
      input: OperationInput<"systemOrgDelete"> & {
        body: OperationBody<"systemOrgDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemOrgDelete">>(
        "post",
        interpolate("/admin/system/org/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemOrgExport(
      input: OperationInput<"systemOrgExport"> & {
        body: OperationBody<"systemOrgExport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemOrgExport">>(
        "post",
        interpolate("/admin/system/org/export", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    systemOrgInfo(
      input: OperationInput<"systemOrgInfo"> & {
        body: OperationBody<"systemOrgInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemOrgInfo">>(
        "post",
        interpolate("/admin/system/org/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemOrgPage(
      input: OperationInput<"systemOrgPage"> & {
        body: OperationBody<"systemOrgPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemOrgPage">>(
        "post",
        interpolate("/admin/system/org/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemOrgSchema(
      input: OperationInput<"systemOrgSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemOrgSchema">>(
        "get",
        interpolate("/admin/system/org/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemOrgTree(
      input: OperationInput<"systemOrgTree"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemOrgTree">>(
        "post",
        interpolate("/admin/system/org/tree", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemOrgUpdate(
      input: OperationInput<"systemOrgUpdate"> & {
        body: OperationBody<"systemOrgUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemOrgUpdate">>(
        "post",
        interpolate("/admin/system/org/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemPageConfigInfo(
      input: OperationInput<"systemPageConfigInfo"> & {
        query: OperationParameter<"systemPageConfigInfo", "query">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemPageConfigInfo">>(
        "get",
        interpolate("/admin/system/page-config", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemPageConfigCatalog(
      input: OperationInput<"systemPageConfigCatalog"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemPageConfigCatalog">>(
        "get",
        interpolate("/admin/system/page-config/catalog", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemPageConfigHistory(
      input: OperationInput<"systemPageConfigHistory"> & {
        body: OperationBody<"systemPageConfigHistory">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemPageConfigHistory">>(
        "post",
        interpolate("/admin/system/page-config/history", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemPageConfigHistoryInfo(
      input: OperationInput<"systemPageConfigHistoryInfo"> & {
        body: OperationBody<"systemPageConfigHistoryInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<
        OperationResponse<"systemPageConfigHistoryInfo">
      >(
        "post",
        interpolate("/admin/system/page-config/history-info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemPageConfigReset(
      input: OperationInput<"systemPageConfigReset"> & {
        body: OperationBody<"systemPageConfigReset">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemPageConfigReset">>(
        "post",
        interpolate("/admin/system/page-config/reset", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemPageConfigRestore(
      input: OperationInput<"systemPageConfigRestore"> & {
        body: OperationBody<"systemPageConfigRestore">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemPageConfigRestore">>(
        "post",
        interpolate("/admin/system/page-config/restore", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemPageConfigSave(
      input: OperationInput<"systemPageConfigSave"> & {
        body: OperationBody<"systemPageConfigSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemPageConfigSave">>(
        "post",
        interpolate("/admin/system/page-config/save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemParameterAdd(
      input: OperationInput<"systemParameterAdd"> & {
        body: OperationBody<"systemParameterAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemParameterAdd">>(
        "post",
        interpolate("/admin/system/parameter/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemParameterDelete(
      input: OperationInput<"systemParameterDelete"> & {
        body: OperationBody<"systemParameterDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemParameterDelete">>(
        "post",
        interpolate("/admin/system/parameter/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemParameterExport(
      input: OperationInput<"systemParameterExport"> & {
        body: OperationBody<"systemParameterExport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemParameterExport">>(
        "post",
        interpolate("/admin/system/parameter/export", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    systemParameterInfo(
      input: OperationInput<"systemParameterInfo"> & {
        body: OperationBody<"systemParameterInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemParameterInfo">>(
        "post",
        interpolate("/admin/system/parameter/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemParameterPage(
      input: OperationInput<"systemParameterPage"> & {
        body: OperationBody<"systemParameterPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemParameterPage">>(
        "post",
        interpolate("/admin/system/parameter/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemParameterSchema(
      input: OperationInput<"systemParameterSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemParameterSchema">>(
        "get",
        interpolate("/admin/system/parameter/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemParameterUpdate(
      input: OperationInput<"systemParameterUpdate"> & {
        body: OperationBody<"systemParameterUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemParameterUpdate">>(
        "post",
        interpolate("/admin/system/parameter/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRoleGrantablePermissions(
      input: OperationInput<"systemRoleGrantablePermissions"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<
        OperationResponse<"systemRoleGrantablePermissions">
      >(
        "get",
        interpolate("/admin/system/permission/grantable", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemPermissionList(
      input: OperationInput<"systemPermissionList"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemPermissionList">>(
        "get",
        interpolate("/admin/system/permission/list", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRoleFieldAdd(
      input: OperationInput<"systemRoleFieldAdd"> & {
        body: OperationBody<"systemRoleFieldAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRoleFieldAdd">>(
        "post",
        interpolate("/admin/system/role-field/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRoleFieldDelete(
      input: OperationInput<"systemRoleFieldDelete"> & {
        body: OperationBody<"systemRoleFieldDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRoleFieldDelete">>(
        "post",
        interpolate("/admin/system/role-field/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRoleFieldInfo(
      input: OperationInput<"systemRoleFieldInfo"> & {
        body: OperationBody<"systemRoleFieldInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRoleFieldInfo">>(
        "post",
        interpolate("/admin/system/role-field/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRoleFieldOverview(
      input: OperationInput<"systemRoleFieldOverview"> & {
        query: OperationParameter<"systemRoleFieldOverview", "query">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRoleFieldOverview">>(
        "get",
        interpolate("/admin/system/role-field/overview", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRoleFieldPage(
      input: OperationInput<"systemRoleFieldPage"> & {
        body: OperationBody<"systemRoleFieldPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRoleFieldPage">>(
        "post",
        interpolate("/admin/system/role-field/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRoleFieldSave(
      input: OperationInput<"systemRoleFieldSave"> & {
        body: OperationBody<"systemRoleFieldSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRoleFieldSave">>(
        "post",
        interpolate("/admin/system/role-field/save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRoleFieldSchema(
      input: OperationInput<"systemRoleFieldSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRoleFieldSchema">>(
        "get",
        interpolate("/admin/system/role-field/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRoleFieldUpdate(
      input: OperationInput<"systemRoleFieldUpdate"> & {
        body: OperationBody<"systemRoleFieldUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRoleFieldUpdate">>(
        "post",
        interpolate("/admin/system/role-field/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRoleAdd(
      input: OperationInput<"systemRoleAdd"> & {
        body: OperationBody<"systemRoleAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRoleAdd">>(
        "post",
        interpolate("/admin/system/role/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRoleDelete(
      input: OperationInput<"systemRoleDelete"> & {
        body: OperationBody<"systemRoleDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRoleDelete">>(
        "post",
        interpolate("/admin/system/role/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRoleExport(
      input: OperationInput<"systemRoleExport"> & {
        body: OperationBody<"systemRoleExport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRoleExport">>(
        "post",
        interpolate("/admin/system/role/export", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    systemRoleInfo(
      input: OperationInput<"systemRoleInfo"> & {
        body: OperationBody<"systemRoleInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRoleInfo">>(
        "post",
        interpolate("/admin/system/role/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRolePage(
      input: OperationInput<"systemRolePage"> & {
        body: OperationBody<"systemRolePage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRolePage">>(
        "post",
        interpolate("/admin/system/role/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRoleSchema(
      input: OperationInput<"systemRoleSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRoleSchema">>(
        "get",
        interpolate("/admin/system/role/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemRoleUpdate(
      input: OperationInput<"systemRoleUpdate"> & {
        body: OperationBody<"systemRoleUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemRoleUpdate">>(
        "post",
        interpolate("/admin/system/role/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserRoleAdd(
      input: OperationInput<"systemUserRoleAdd"> & {
        body: OperationBody<"systemUserRoleAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserRoleAdd">>(
        "post",
        interpolate("/admin/system/user-role/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserRoleDelete(
      input: OperationInput<"systemUserRoleDelete"> & {
        body: OperationBody<"systemUserRoleDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserRoleDelete">>(
        "post",
        interpolate("/admin/system/user-role/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserRoleExport(
      input: OperationInput<"systemUserRoleExport"> & {
        body: OperationBody<"systemUserRoleExport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserRoleExport">>(
        "post",
        interpolate("/admin/system/user-role/export", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    systemUserRoleInfo(
      input: OperationInput<"systemUserRoleInfo"> & {
        body: OperationBody<"systemUserRoleInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserRoleInfo">>(
        "post",
        interpolate("/admin/system/user-role/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserRolePage(
      input: OperationInput<"systemUserRolePage"> & {
        body: OperationBody<"systemUserRolePage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserRolePage">>(
        "post",
        interpolate("/admin/system/user-role/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserRoleSchema(
      input: OperationInput<"systemUserRoleSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserRoleSchema">>(
        "get",
        interpolate("/admin/system/user-role/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserRoleUpdate(
      input: OperationInput<"systemUserRoleUpdate"> & {
        body: OperationBody<"systemUserRoleUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserRoleUpdate">>(
        "post",
        interpolate("/admin/system/user-role/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserSupervisorAdd(
      input: OperationInput<"systemUserSupervisorAdd"> & {
        body: OperationBody<"systemUserSupervisorAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserSupervisorAdd">>(
        "post",
        interpolate("/admin/system/user-supervisor/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserSupervisorDelete(
      input: OperationInput<"systemUserSupervisorDelete"> & {
        body: OperationBody<"systemUserSupervisorDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserSupervisorDelete">>(
        "post",
        interpolate("/admin/system/user-supervisor/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserSupervisorExport(
      input: OperationInput<"systemUserSupervisorExport"> & {
        body: OperationBody<"systemUserSupervisorExport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserSupervisorExport">>(
        "post",
        interpolate("/admin/system/user-supervisor/export", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    systemUserSupervisorInfo(
      input: OperationInput<"systemUserSupervisorInfo"> & {
        body: OperationBody<"systemUserSupervisorInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserSupervisorInfo">>(
        "post",
        interpolate("/admin/system/user-supervisor/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserSupervisorPage(
      input: OperationInput<"systemUserSupervisorPage"> & {
        body: OperationBody<"systemUserSupervisorPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserSupervisorPage">>(
        "post",
        interpolate("/admin/system/user-supervisor/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserSupervisorSchema(
      input: OperationInput<"systemUserSupervisorSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserSupervisorSchema">>(
        "get",
        interpolate("/admin/system/user-supervisor/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserSupervisorUpdate(
      input: OperationInput<"systemUserSupervisorUpdate"> & {
        body: OperationBody<"systemUserSupervisorUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserSupervisorUpdate">>(
        "post",
        interpolate("/admin/system/user-supervisor/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserAvatar(
      input: OperationInput<"systemUserAvatar"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserAvatar">>(
        "get",
        interpolate("/admin/system/user/avatar", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    systemUserChangeAvatar(
      input: OperationInput<"systemUserChangeAvatar"> & {
        body: OperationBody<"systemUserChangeAvatar">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserChangeAvatar">>(
        "post",
        interpolate("/admin/system/user/change-avatar", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserChangePassword(
      input: OperationInput<"systemUserChangePassword"> & {
        body: OperationBody<"systemUserChangePassword">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserChangePassword">>(
        "post",
        interpolate("/admin/system/user/change-password", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserCreate(
      input: OperationInput<"systemUserCreate"> & {
        body: OperationBody<"systemUserCreate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserCreate">>(
        "post",
        interpolate("/admin/system/user/create", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserDelete(
      input: OperationInput<"systemUserDelete"> & {
        body: OperationBody<"systemUserDelete">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserDelete">>(
        "post",
        interpolate("/admin/system/user/delete", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserExport(
      input: OperationInput<"systemUserExport"> & {
        body: OperationBody<"systemUserExport">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserExport">>(
        "post",
        interpolate("/admin/system/user/export", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    systemUserInfo(
      input: OperationInput<"systemUserInfo"> & {
        body: OperationBody<"systemUserInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserInfo">>(
        "post",
        interpolate("/admin/system/user/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserMe(
      input: OperationInput<"systemUserMe"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserMe">>(
        "get",
        interpolate("/admin/system/user/me", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserPage(
      input: OperationInput<"systemUserPage"> & {
        body: OperationBody<"systemUserPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserPage">>(
        "post",
        interpolate("/admin/system/user/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserResetPassword(
      input: OperationInput<"systemUserResetPassword"> & {
        body: OperationBody<"systemUserResetPassword">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserResetPassword">>(
        "post",
        interpolate("/admin/system/user/reset-password", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserSchema(
      input: OperationInput<"systemUserSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserSchema">>(
        "get",
        interpolate("/admin/system/user/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserUpdate(
      input: OperationInput<"systemUserUpdate"> & {
        body: OperationBody<"systemUserUpdate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserUpdate">>(
        "post",
        interpolate("/admin/system/user/update", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserUpdateProfile(
      input: OperationInput<"systemUserUpdateProfile"> & {
        body: OperationBody<"systemUserUpdateProfile">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserUpdateProfile">>(
        "post",
        interpolate("/admin/system/user/update-profile", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    systemUserUploadAvatar(
      input: OperationInput<"systemUserUploadAvatar"> & {
        body: OperationBody<"systemUserUploadAvatar">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"systemUserUploadAvatar">>(
        "post",
        interpolate("/admin/system/user/upload-avatar", input.path),
        {
          params: input.query,
          headers: input.headers,
          data: multipart(input.body)
        },
        config
      );
    },
    taskCompositionHistory(
      input: OperationInput<"taskCompositionHistory"> & {
        body: OperationBody<"taskCompositionHistory">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskCompositionHistory">>(
        "post",
        interpolate("/admin/task/composition/history", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskCompositionOperations(
      input: OperationInput<"taskCompositionOperations"> & {
        body: OperationBody<"taskCompositionOperations">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskCompositionOperations">>(
        "post",
        interpolate("/admin/task/composition/operations", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskCompositionOperationsHistory(
      input: OperationInput<"taskCompositionOperationsHistory"> & {
        body: OperationBody<"taskCompositionOperationsHistory">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<
        OperationResponse<"taskCompositionOperationsHistory">
      >(
        "post",
        interpolate("/admin/task/composition/operations-history", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskCompositionPage(
      input: OperationInput<"taskCompositionPage"> & {
        body: OperationBody<"taskCompositionPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskCompositionPage">>(
        "post",
        interpolate("/admin/task/composition/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskCompositionRequest(
      input: OperationInput<"taskCompositionRequest"> & {
        body: OperationBody<"taskCompositionRequest">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskCompositionRequest">>(
        "post",
        interpolate("/admin/task/composition/request-recovery", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskCompositionResume(
      input: OperationInput<"taskCompositionResume"> & {
        body: OperationBody<"taskCompositionResume">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskCompositionResume">>(
        "post",
        interpolate("/admin/task/composition/resume", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    crudImportDownload(
      input: OperationInput<"crudImportDownload"> & {
        body: OperationBody<"crudImportDownload">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"crudImportDownload">>(
        "post",
        interpolate("/admin/task/import/download", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    crudImportHistory(
      input: OperationInput<"crudImportHistory"> & {
        body: OperationBody<"crudImportHistory">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"crudImportHistory">>(
        "post",
        interpolate("/admin/task/import/history", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    crudImportPreview(
      input: OperationInput<"crudImportPreview"> & {
        body: OperationBody<"crudImportPreview">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"crudImportPreview">>(
        "post",
        interpolate("/admin/task/import/preview", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    crudImportRetry(
      input: OperationInput<"crudImportRetry"> & {
        body: OperationBody<"crudImportRetry">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"crudImportRetry">>(
        "post",
        interpolate("/admin/task/import/retry", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    crudImportStatus(
      input: OperationInput<"crudImportStatus"> & {
        body: OperationBody<"crudImportStatus">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"crudImportStatus">>(
        "post",
        interpolate("/admin/task/import/status", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    crudImportSubmit(
      input: OperationInput<"crudImportSubmit"> & {
        body: OperationBody<"crudImportSubmit">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"crudImportSubmit">>(
        "post",
        interpolate("/admin/task/import/submit", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    crudImportTemplate(
      input: OperationInput<"crudImportTemplate"> & {
        body: OperationBody<"crudImportTemplate">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"crudImportTemplate">>(
        "post",
        interpolate("/admin/task/import/template", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskPlanDetail(
      input: OperationInput<"taskPlanDetail"> & {
        body: OperationBody<"taskPlanDetail">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskPlanDetail">>(
        "post",
        interpolate("/admin/task/plan/detail", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskPlanOptions(
      input: OperationInput<"taskPlanOptions"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskPlanOptions">>(
        "get",
        interpolate("/admin/task/plan/options", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskPlanPage(
      input: OperationInput<"taskPlanPage"> & {
        body: OperationBody<"taskPlanPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskPlanPage">>(
        "post",
        interpolate("/admin/task/plan/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskPlanPreview(
      input: OperationInput<"taskPlanPreview"> & {
        body: OperationBody<"taskPlanPreview">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskPlanPreview">>(
        "post",
        interpolate("/admin/task/plan/preview", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskPlanRun(
      input: OperationInput<"taskPlanRun"> & {
        body: OperationBody<"taskPlanRun">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskPlanRun">>(
        "post",
        interpolate("/admin/task/plan/run", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskPlanSave(
      input: OperationInput<"taskPlanSave"> & {
        body: OperationBody<"taskPlanSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskPlanSave">>(
        "post",
        interpolate("/admin/task/plan/save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskPlanSchema(
      input: OperationInput<"taskPlanSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskPlanSchema">>(
        "get",
        interpolate("/admin/task/plan/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskPlanToggle(
      input: OperationInput<"taskPlanToggle"> & {
        body: OperationBody<"taskPlanToggle">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskPlanToggle">>(
        "post",
        interpolate("/admin/task/plan/toggle", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskRunPage(
      input: OperationInput<"taskRunPage"> & {
        body: OperationBody<"taskRunPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskRunPage">>(
        "post",
        interpolate("/admin/task/run/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskRunSchema(
      input: OperationInput<"taskRunSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskRunSchema">>(
        "get",
        interpolate("/admin/task/run/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    taskRunStats(
      input: OperationInput<"taskRunStats"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"taskRunStats">>(
        "get",
        interpolate("/admin/task/run/stats", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowDefinitionAdd(
      input: OperationInput<"workflowDefinitionAdd"> & {
        body: OperationBody<"workflowDefinitionAdd">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowDefinitionAdd">>(
        "post",
        interpolate("/admin/workflow/definition/add", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowDefinitionAvailable(
      input: OperationInput<"workflowDefinitionAvailable"> & {
        body: OperationBody<"workflowDefinitionAvailable">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<
        OperationResponse<"workflowDefinitionAvailable">
      >(
        "post",
        interpolate("/admin/workflow/definition/available", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowDefinitionHooks(
      input: OperationInput<"workflowDefinitionHooks"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowDefinitionHooks">>(
        "post",
        interpolate("/admin/workflow/definition/hooks", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowDefinitionInfo(
      input: OperationInput<"workflowDefinitionInfo"> & {
        body: OperationBody<"workflowDefinitionInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowDefinitionInfo">>(
        "post",
        interpolate("/admin/workflow/definition/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowDefinitionInspect(
      input: OperationInput<"workflowDefinitionInspect"> & {
        body: OperationBody<"workflowDefinitionInspect">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowDefinitionInspect">>(
        "post",
        interpolate("/admin/workflow/definition/inspect", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowDefinitionPage(
      input: OperationInput<"workflowDefinitionPage"> & {
        body: OperationBody<"workflowDefinitionPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowDefinitionPage">>(
        "post",
        interpolate("/admin/workflow/definition/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowDefinitionPublish(
      input: OperationInput<"workflowDefinitionPublish"> & {
        body: OperationBody<"workflowDefinitionPublish">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowDefinitionPublish">>(
        "post",
        interpolate("/admin/workflow/definition/publish", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowDefinitionRevise(
      input: OperationInput<"workflowDefinitionRevise"> & {
        body: OperationBody<"workflowDefinitionRevise">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowDefinitionRevise">>(
        "post",
        interpolate("/admin/workflow/definition/revise", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowDefinitionSchema(
      input: OperationInput<"workflowDefinitionSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowDefinitionSchema">>(
        "get",
        interpolate("/admin/workflow/definition/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowDefinitionSources(
      input: OperationInput<"workflowDefinitionSources"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowDefinitionSources">>(
        "post",
        interpolate("/admin/workflow/definition/sources", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowDirectoryOrganizations(
      input: OperationInput<"workflowDirectoryOrganizations"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<
        OperationResponse<"workflowDirectoryOrganizations">
      >(
        "post",
        interpolate("/admin/workflow/directory/organizations", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowDirectoryPage(
      input: OperationInput<"workflowDirectoryPage"> & {
        body: OperationBody<"workflowDirectoryPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowDirectoryPage">>(
        "post",
        interpolate("/admin/workflow/directory/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowInstanceAttachment(
      input: OperationInput<"workflowInstanceAttachment"> & {
        body: OperationBody<"workflowInstanceAttachment">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowInstanceAttachment">>(
        "post",
        interpolate("/admin/workflow/instance/attachment", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    workflowInstanceDocument(
      input: OperationInput<"workflowInstanceDocument"> & {
        body: OperationBody<"workflowInstanceDocument">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowInstanceDocument">>(
        "post",
        interpolate("/admin/workflow/instance/document", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowInstanceDraftInfo(
      input: OperationInput<"workflowInstanceDraftInfo"> & {
        body: OperationBody<"workflowInstanceDraftInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowInstanceDraftInfo">>(
        "post",
        interpolate("/admin/workflow/instance/draft-info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowInstanceDraftPage(
      input: OperationInput<"workflowInstanceDraftPage"> & {
        body: OperationBody<"workflowInstanceDraftPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowInstanceDraftPage">>(
        "post",
        interpolate("/admin/workflow/instance/draft-page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowInstanceDraftSave(
      input: OperationInput<"workflowInstanceDraftSave"> & {
        body: OperationBody<"workflowInstanceDraftSave">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowInstanceDraftSave">>(
        "post",
        interpolate("/admin/workflow/instance/draft-save", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowInstanceFormAttachment(
      input: OperationInput<"workflowInstanceFormAttachment"> & {
        body: OperationBody<"workflowInstanceFormAttachment">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<
        OperationResponse<"workflowInstanceFormAttachment">
      >(
        "post",
        interpolate("/admin/workflow/instance/form-attachment", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        { ...config, responseType: "blob", responseMode: "raw" }
      );
    },
    workflowInstanceInfo(
      input: OperationInput<"workflowInstanceInfo"> & {
        body: OperationBody<"workflowInstanceInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowInstanceInfo">>(
        "post",
        interpolate("/admin/workflow/instance/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowInstancePage(
      input: OperationInput<"workflowInstancePage"> & {
        body: OperationBody<"workflowInstancePage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowInstancePage">>(
        "post",
        interpolate("/admin/workflow/instance/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowInstancePreview(
      input: OperationInput<"workflowInstancePreview"> & {
        body: OperationBody<"workflowInstancePreview">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowInstancePreview">>(
        "post",
        interpolate("/admin/workflow/instance/preview", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowInstanceResubmit(
      input: OperationInput<"workflowInstanceResubmit"> & {
        body: OperationBody<"workflowInstanceResubmit">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowInstanceResubmit">>(
        "post",
        interpolate("/admin/workflow/instance/resubmit", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowInstanceSchema(
      input: OperationInput<"workflowInstanceSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowInstanceSchema">>(
        "get",
        interpolate("/admin/workflow/instance/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowInstanceStart(
      input: OperationInput<"workflowInstanceStart"> & {
        body: OperationBody<"workflowInstanceStart">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowInstanceStart">>(
        "post",
        interpolate("/admin/workflow/instance/start", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowInstanceStartApplication(
      input: OperationInput<"workflowInstanceStartApplication"> & {
        body: OperationBody<"workflowInstanceStartApplication">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<
        OperationResponse<"workflowInstanceStartApplication">
      >(
        "post",
        interpolate("/admin/workflow/instance/start-application", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowInstanceSubmissionHistory(
      input: OperationInput<"workflowInstanceSubmissionHistory"> & {
        body: OperationBody<"workflowInstanceSubmissionHistory">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<
        OperationResponse<"workflowInstanceSubmissionHistory">
      >(
        "post",
        interpolate("/admin/workflow/instance/submission-history", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowInstanceUrge(
      input: OperationInput<"workflowInstanceUrge"> & {
        body: OperationBody<"workflowInstanceUrge">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowInstanceUrge">>(
        "post",
        interpolate("/admin/workflow/instance/urge", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowInstanceWithdraw(
      input: OperationInput<"workflowInstanceWithdraw"> & {
        body: OperationBody<"workflowInstanceWithdraw">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowInstanceWithdraw">>(
        "post",
        interpolate("/admin/workflow/instance/withdraw", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowRecordInfo(
      input: OperationInput<"workflowRecordInfo"> & {
        body: OperationBody<"workflowRecordInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowRecordInfo">>(
        "post",
        interpolate("/admin/workflow/record/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowRecordPage(
      input: OperationInput<"workflowRecordPage"> & {
        body: OperationBody<"workflowRecordPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowRecordPage">>(
        "post",
        interpolate("/admin/workflow/record/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowRecordSchema(
      input: OperationInput<"workflowRecordSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowRecordSchema">>(
        "get",
        interpolate("/admin/workflow/record/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowTaskApprove(
      input: OperationInput<"workflowTaskApprove"> & {
        body: OperationBody<"workflowTaskApprove">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowTaskApprove">>(
        "post",
        interpolate("/admin/workflow/task/approve", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowTaskClaim(
      input: OperationInput<"workflowTaskClaim"> & {
        body: OperationBody<"workflowTaskClaim">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowTaskClaim">>(
        "post",
        interpolate("/admin/workflow/task/claim", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowTaskDelegation(
      input: OperationInput<"workflowTaskDelegation"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowTaskDelegation">>(
        "post",
        interpolate("/admin/workflow/task/delegation", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowTaskHandover(
      input: OperationInput<"workflowTaskHandover"> & {
        body: OperationBody<"workflowTaskHandover">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowTaskHandover">>(
        "post",
        interpolate("/admin/workflow/task/handover", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowTaskInfo(
      input: OperationInput<"workflowTaskInfo"> & {
        body: OperationBody<"workflowTaskInfo">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowTaskInfo">>(
        "post",
        interpolate("/admin/workflow/task/info", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowTaskPage(
      input: OperationInput<"workflowTaskPage"> & {
        body: OperationBody<"workflowTaskPage">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowTaskPage">>(
        "post",
        interpolate("/admin/workflow/task/page", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowTaskQueue(
      input: OperationInput<"workflowTaskQueue"> & {
        body: OperationBody<"workflowTaskQueue">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowTaskQueue">>(
        "post",
        interpolate("/admin/workflow/task/queue", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowTaskRecall(
      input: OperationInput<"workflowTaskRecall"> & {
        body: OperationBody<"workflowTaskRecall">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowTaskRecall">>(
        "post",
        interpolate("/admin/workflow/task/recall", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowTaskReject(
      input: OperationInput<"workflowTaskReject"> & {
        body: OperationBody<"workflowTaskReject">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowTaskReject">>(
        "post",
        interpolate("/admin/workflow/task/reject", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowTaskRework(
      input: OperationInput<"workflowTaskRework"> & {
        body: OperationBody<"workflowTaskRework">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowTaskRework">>(
        "post",
        interpolate("/admin/workflow/task/rework", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowTaskSaveDelegation(
      input: OperationInput<"workflowTaskSaveDelegation"> & {
        body: OperationBody<"workflowTaskSaveDelegation">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowTaskSaveDelegation">>(
        "post",
        interpolate("/admin/workflow/task/save-delegation", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowTaskSchema(
      input: OperationInput<"workflowTaskSchema"> = {},
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowTaskSchema">>(
        "get",
        interpolate("/admin/workflow/task/schema", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    },
    workflowTaskTransfer(
      input: OperationInput<"workflowTaskTransfer"> & {
        body: OperationBody<"workflowTaskTransfer">;
      },
      config: PureHttpRequestConfig = {}
    ) {
      return transport.request<OperationResponse<"workflowTaskTransfer">>(
        "post",
        interpolate("/admin/workflow/task/transfer", input.path),
        { params: input.query, headers: input.headers, data: input.body },
        config
      );
    }
  };
}
export const api = createApiClient();
