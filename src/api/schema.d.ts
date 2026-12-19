// 此文件由 pnpm gen:api 生成，禁止手改。
export type paths = {
  "/admin/ai/config": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 读取AI配置状态（无密钥） */
    get: operations["aiConfigRead"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/config/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 保存AI配置与加密密钥 */
    post: operations["aiConfigSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/reconciliation/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** AI账单核对记录详情 */
    post: operations["aiReconciliationInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/reconciliation/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** AI账单核对记录分页列表 */
    post: operations["aiReconciliationPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/reconciliation/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** AI账单核对记录页面描述 */
    get: operations["aiReconciliationSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/reconciliation/settle": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 依据提供方账单结算或释放不确定预占 */
    post: operations["aiReconcile"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/reconciliation/uncertain": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 待核对任务（不含正文） */
    get: operations["aiUncertainTasks"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/task/batch": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 批量创建AI草稿任务（最多20项，同事务预占） */
    post: operations["aiTaskBatch"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/task/events": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 鉴权SSE草稿快照，断开不取消已入队任务 */
    get: operations["aiTaskEvents"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/task/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 我的AI任务详情 */
    post: operations["aiTaskInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/task/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 我的AI任务分页列表 */
    post: operations["aiTaskPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/task/result": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 读取本人当前组织的AI草稿 */
    post: operations["aiTaskResult"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/task/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 我的AI任务页面描述 */
    get: operations["aiTaskSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/task/submit": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 生成AI草稿任务（只返回编号） */
    post: operations["aiTaskSubmit"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/task/usage": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 租户本月UTC Token用量与预占 */
    get: operations["aiUsage"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/template/available": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 平台默认模板与本租户覆盖 */
    get: operations["aiTemplatesAvailable"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/template/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** AI模板历史详情 */
    post: operations["aiTemplateInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/template/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** AI模板历史分页列表 */
    post: operations["aiTemplatePage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/template/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增不可变模板修订 */
    post: operations["aiTemplateSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/ai/template/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** AI模板历史页面描述 */
    get: operations["aiTemplateSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/auth/captcha": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * 获取图形验证码
     * @description 字母数字验证码，2 分钟有效，只能用一次（答错也作废，要重新获取）；account 传用户输入的账号
     */
    get: operations["authCaptcha"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/auth/login": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 账号密码登录 */
    post: operations["authLogin"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/auth/logout": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * 退出
     * @description 有访问令牌就带上；吊销本会话并清 Cookie，会话本来就没了也返回成功
     */
    post: operations["authLogout"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/auth/refresh": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * 刷新访问令牌
     * @description 靠 Cookie 里的刷新令牌，同时换新的刷新令牌。失败一律 401 并清 Cookie，不要重试
     */
    post: operations["authRefresh"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/auth/tenant-hint": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * 登录页要不要填租户编码
     * @description 按访问的域名判断：已绑定租户返回 domain 和租户名称；否则返回 code，登录页显示「租户编码」，出题、登录、刷新、退出请求带 X-Tenant-Code 头（不带等同默认租户）
     */
    get: operations["authTenantHint"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/channel/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增栏目管理 */
    post: operations["cmsChannelAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/channel/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除栏目管理（整批成败） */
    post: operations["cmsChannelDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/channel/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 栏目管理详情 */
    post: operations["cmsChannelInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/channel/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 栏目管理分页列表 */
    post: operations["cmsChannelPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/channel/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 栏目管理页面描述 */
    get: operations["cmsChannelSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/channel/tree": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 栏目管理树形列表（全部可见节点，平铺） */
    post: operations["cmsChannelTree"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/channel/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改栏目管理 */
    post: operations["cmsChannelUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/content/action": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 发布、下线与还原 */
    post: operations["cmsContentAction"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/content/config": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 站点分发设置 */
    post: operations["cmsContentConfig"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/content/configure": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 更新站点分发设置 */
    post: operations["cmsContentConfigure"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/content/detail": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 内容版本详情 */
    post: operations["cmsContentDetail"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/content/library": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 媒体与内容类型 */
    post: operations["cmsContentLibrary"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/content/media": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 管理站点媒体 */
    post: operations["cmsContentMedia"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/content/menu": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 查看站点菜单 */
    post: operations["cmsMenuRead"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/content/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 查询内容 */
    post: operations["cmsContentPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/content/reference": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 查看关联的内容版本 */
    post: operations["cmsContentReference"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/content/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 保存内容版本 */
    post: operations["cmsContentSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/content/save-menu": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 保存站点菜单草稿 */
    post: operations["cmsMenuSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/content/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 内容字段定义 */
    post: operations["cmsContentSchema"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/content/type": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 配置内容类型 */
    post: operations["cmsContentType"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/locale/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增语言管理 */
    post: operations["cmsLocaleAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/locale/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除语言管理（整批成败） */
    post: operations["cmsLocaleDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/locale/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 语言管理详情 */
    post: operations["cmsLocaleInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/locale/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 语言管理分页列表 */
    post: operations["cmsLocalePage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/locale/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 语言管理页面描述 */
    get: operations["cmsLocaleSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/locale/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改语言管理 */
    post: operations["cmsLocaleUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/site/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增站点管理 */
    post: operations["cmsSiteAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/site/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除站点管理（整批成败） */
    post: operations["cmsSiteDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/site/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 站点管理详情 */
    post: operations["cmsSiteInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/site/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 站点管理分页列表 */
    post: operations["cmsSitePage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/site/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 站点管理页面描述 */
    get: operations["cmsSiteSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/site/timezones": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 站点可选时区目录 */
    post: operations["cmsSiteTimeZones"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/cms/site/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改站点管理 */
    post: operations["cmsSiteUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除生成配置（不删已生成的代码） */
    post: operations["devCodegenDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/delivery": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 模块安装预检 */
    post: operations["devCodegenDelivery"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/download": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 下载生成的代码压缩包 */
    post: operations["devCodegenDownload"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/field-types": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 支持的字段类型与默认设置 */
    post: operations["devCodegenFieldTypes"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/import": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 按表结构生成初始配置（不保存） */
    post: operations["devCodegenImport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/import-spec": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 从一张或多张表推断规格草稿 */
    post: operations["devCodegenImportSpec"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 生成配置详情 */
    post: operations["devCodegenInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/list": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 生成配置列表 */
    post: operations["devCodegenList"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/module-impact": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 预览声明与整批登记影响 */
    post: operations["devCodegenImpact"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/module-state": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 按预览摘要只保存模块目标状态 */
    post: operations["devCodegenState"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/plan": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 只读校验编排及必经步骤 */
    post: operations["devCodegenPlan"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/plugins": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 只读核对业务模块和依赖 */
    post: operations["devCodegenPlugins"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/preview": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 预览要生成的文件和每个文件的处理方式 */
    post: operations["devCodegenPreview"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/preview-spec": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 预览规格的 SQL、文件、差异和指纹 */
    post: operations["devCodegenPreviewSpec"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/register": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 按预览指纹登记本地模块 */
    post: operations["devCodegenRegister"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 保存生成配置（新建或修改） */
    post: operations["devCodegenSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/save-spec": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 保存规格草稿 */
    post: operations["devCodegenSaveSpec"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/schema-spec": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 按规格计算正式 CRUD 页面描述 */
    post: operations["devCodegenSchemaSpec"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/sync": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 表结构和配置的差异 */
    post: operations["devCodegenSync"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/tables": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 数据库里还没导入的表 */
    post: operations["devCodegenTables"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/validate-spec": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 逐字段校验模块规格 */
    post: operations["devCodegenValidateSpec"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/write": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 确认写入本机项目（只写文件，不执行命令） */
    post: operations["devCodegenWrite"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/dev/codegen/write-spec": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 核对预览指纹后写入规格代码 */
    post: operations["devCodegenWriteSpec"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/file/asset/download": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 鉴权下载文件 */
    post: operations["fileAssetDownload"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/file/asset/form-upload": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 上传受保护的表单附件 */
    post: operations["fileAssetFormUpload"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/file/asset/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 文件详情 */
    post: operations["fileAssetInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/file/asset/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 文件分页列表 */
    post: operations["fileAssetPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/file/asset/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 文件页面描述 */
    get: operations["fileAssetSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/file/asset/upload": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 上传文件 */
    post: operations["fileAssetUpload"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/file/storage": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 查询当前租户上传存储设置（无密钥） */
    get: operations["fileStorageInfo"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/file/storage/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 切换当前租户新文件的存储位置 */
    post: operations["fileStorageSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/definition/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 创建表单第一版快照 */
    post: operations["formDefinitionAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/definition/current-page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 每个表单编码最新有效版本的分页列表 */
    post: operations["formDefinitionCurrentPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/definition/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 表单定义详情 */
    post: operations["formDefinitionInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/definition/inspect": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 校验设计并解析字段清单，不保存 */
    post: operations["formDefinitionInspect"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/definition/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 表单定义分页列表 */
    post: operations["formDefinitionPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/definition/revise": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 追加表单修订，旧版本不可变 */
    post: operations["formDefinitionRevise"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/definition/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 表单定义页面描述 */
    get: operations["formDefinitionSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/definition/set-archived": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 归档未使用的表单版本或恢复已归档版本 */
    post: operations["formDefinitionSetArchived"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/definition/validate": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 按固定表单版本校验提交值，不保存业务数据 */
    post: operations["formDefinitionValidate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/reference/read": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 按当前权限读取业务引用快照和实时字段 */
    post: operations["formReferenceRead"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/reference/search": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 按来源权限分页选择业务数据 */
    post: operations["formReferenceSearch"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/reference/sources": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 列出有列表权限的业务引用来源与字段 */
    post: operations["formReferenceSources"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/submission/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增表单提交记录 */
    post: operations["formSubmissionAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/submission/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 表单提交记录详情 */
    post: operations["formSubmissionInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/submission/mine": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 分页选择本人固定表单版本的提交，沿用数据和字段权限 */
    post: operations["formSubmissionMine"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/submission/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 表单提交记录分页列表 */
    post: operations["formSubmissionPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/form/submission/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 表单提交记录页面描述 */
    get: operations["formSubmissionSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/integration/app/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 企业微信配置详情 */
    post: operations["integrationAppInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/integration/app/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 企业微信配置分页列表 */
    post: operations["integrationAppPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/integration/app/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 保存企业微信配置，凭据只写入加密存储 */
    post: operations["integrationAppSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/integration/app/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 企业微信配置页面描述 */
    get: operations["integrationAppSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/integration/app/sync": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 同步企业微信可见范围部门和成员 */
    post: operations["integrationAppSync"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/integration/login/exchange": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 一次性授权码登录已同步的企业成员 */
    post: operations["integrationLoginExchange"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/integration/login/start": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 生成一次性扫码或免登授权地址 */
    post: operations["integrationLoginStart"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/integration/sync-log/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 企业微信同步记录详情 */
    post: operations["integrationSyncLogInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/integration/sync-log/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 企业微信同步记录分页列表 */
    post: operations["integrationSyncLogPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/integration/sync-log/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 企业微信同步记录页面描述 */
    get: operations["integrationSyncLogSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/mcp/config": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 租户MCP启停、资源关闭和追加确认策略 */
    get: operations["mcpConfiguration"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/mcp/config/access": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 角色MCP准入权限登记 */
    get: operations["mcpAccess"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/mcp/config/delegation": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 管理员设置审批人或授予/撤销精确免确认 */
    post: operations["mcpDelegationSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/mcp/config/delegations": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 服务账号指定审批人和精确免确认授权 */
    get: operations["mcpDelegations"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/mcp/config/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 租户管理员保存MCP设置，不能降低内置风险 */
    post: operations["mcpConfigurationSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/mcp/event/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** MCP调用审计详情 */
    post: operations["mcpEventInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/mcp/event/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** MCP调用审计分页列表 */
    post: operations["mcpEventPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/mcp/event/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** MCP调用审计页面描述 */
    get: operations["mcpEventSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/mcp/operation-list/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** MCP待确认操作详情 */
    post: operations["mcpOperationListInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/mcp/operation-list/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** MCP待确认操作分页列表 */
    post: operations["mcpOperationListPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/mcp/operation-list/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** MCP待确认操作页面描述 */
    get: operations["mcpOperationListSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/mcp/operation/decide": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 本人或指定真人确认/拒绝，服务端直接执行 */
    post: operations["mcpOperationDecide"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/mcp/operation/details": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 操作参数预览，按原组织及当前字段权限裁剪 */
    get: operations["mcpOperationDetails"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/mcp/operation/mine": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 本人发起或待本人确认的操作 */
    get: operations["mcpOperations"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/member/account/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 会员列表详情 */
    post: operations["memberAccountInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/member/account/overview": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 会员绑定与会话 */
    post: operations["memberOverview"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/member/account/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 会员列表分页列表 */
    post: operations["memberAccountPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/member/account/revoke": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 终止会员会话 */
    post: operations["memberRevoke"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/member/account/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 会员列表页面描述 */
    get: operations["memberAccountSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/member/account/state": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 启停会员 */
    post: operations["memberState"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/member/client/configure": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 保存会员登录入口 */
    post: operations["memberConfigure"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/member/client/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 登录设置详情 */
    post: operations["memberClientInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/member/client/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 登录设置分页列表 */
    post: operations["memberClientPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/member/client/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 登录设置页面描述 */
    get: operations["memberClientSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/notify/message/deliveries": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 本人消息的投递渠道和重试状态 */
    post: operations["notifyMessageDeliveries"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/notify/message/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 我的消息详情 */
    post: operations["notifyMessageInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/notify/message/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 我的消息分页列表 */
    post: operations["notifyMessagePage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/notify/message/read": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 将本人消息标为已读 */
    post: operations["notifyMessageRead"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/notify/message/read-all": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 将本人当前可查看的未读消息全部标为已读 */
    post: operations["notifyMessageReadAll"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/notify/message/review-delivery": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 核对本人消息的外部投递结果 */
    post: operations["notifyMessageReviewDelivery"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/notify/message/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 我的消息页面描述 */
    get: operations["notifyMessageSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/notify/message/unread": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 本人未读消息数量 */
    get: operations["notifyMessageUnread"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/client/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除OAuth应用（整批成败） */
    post: operations["oauthClientDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/client/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** OAuth应用详情 */
    post: operations["oauthClientInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/client/integration": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 系统对接应用及所选业务角色，不返回密钥 */
    get: operations["oauthIntegrationInfo"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/client/integration-save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 创建或修改系统接入凭据，自动绑定服务身份和组织角色 */
    post: operations["oauthIntegrationSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/client/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** OAuth应用分页列表 */
    post: operations["oauthClientPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/client/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 登记或更新应用与允许scope（密钥仅哈希） */
    post: operations["oauthClientSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/client/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** OAuth应用页面描述 */
    get: operations["oauthClientSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/client/scopes": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 后端定义的scope与权限码映射 */
    get: operations["oauthScopes"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/client/status": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 部署启用状态，不返回密钥 */
    get: operations["oauthStatus"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/event/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** OAuth授权审计详情 */
    post: operations["oauthEventInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/event/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** OAuth授权审计分页列表 */
    post: operations["oauthEventPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/event/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** OAuth授权审计页面描述 */
    get: operations["oauthEventSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/grant/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 我的授权详情 */
    post: operations["oauthGrantInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/grant/logout-deliveries": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 本人最近50条单点退出投递记录 */
    get: operations["oauthLogoutDeliveries"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/grant/mine": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 本人最近200项授权，无额外管理权限 */
    get: operations["oauthMyGrants"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/grant/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 我的授权分页列表 */
    post: operations["oauthGrantPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/grant/revoke": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 撤销本人授权及令牌族 */
    post: operations["oauthGrantRevoke"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/grant/revoke-mine": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 本人撤销授权，无额外管理权限 */
    post: operations["oauthMyGrantRevoke"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/grant/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 我的授权页面描述 */
    get: operations["oauthGrantSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/grant/sign-out-apps": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 退出本人全部设备的单点登录应用，保留后台和业务授权 */
    post: operations["oauthSignOutApps"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/interaction": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 读取绑定浏览器的授权申请及当前可授予scope */
    get: operations["oauthInteractionDetails"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/interaction/complete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 本人确认或拒绝固定组织授权 */
    post: operations["oauthInteractionComplete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/oauth/service-account/create": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 创建无密码、禁止交互登录的服务账号；角色另行分配 */
    post: operations["oauthServiceAccountCreate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/order/test/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增订单测试 */
    post: operations["orderTestAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/order/test/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除订单测试（整批成败） */
    post: operations["orderTestDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/order/test/export": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 导出订单测试（Excel / CSV，按列表的查询条件，最多 1 万行） */
    post: operations["orderTestExport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/order/test/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 订单测试详情 */
    post: operations["orderTestInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/order/test/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 订单测试分页列表 */
    post: operations["orderTestPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/order/test/review-plan": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 查询当前租户生效的订单审批流程 */
    post: operations["orderTestReviewPlan"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/order/test/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 订单测试页面描述 */
    get: operations["orderTestSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/order/test/submit": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 按当前订单和流程版本提交审批 */
    post: operations["orderTestSubmit"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/order/test/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改订单测试 */
    post: operations["orderTestUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/monitor/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 查看当前服务进程与依赖健康状态 */
    get: operations["platformMonitorInfo"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/package/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增套餐 */
    post: operations["platformPackageAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/package/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除套餐（整批成败） */
    post: operations["platformPackageDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/package/export": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 导出套餐（Excel / CSV，按列表的查询条件，最多 1 万行） */
    post: operations["platformPackageExport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/package/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 套餐详情 */
    post: operations["platformPackageInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/package/menus": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 可选租户菜单树（含按钮） */
    post: operations["platformPackageMenus"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/package/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 套餐分页列表 */
    post: operations["platformPackagePage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/package/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 套餐页面描述 */
    get: operations["platformPackageSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/package/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改套餐 */
    post: operations["platformPackageUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/realtime/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 读取实时通信设置 */
    get: operations["platformRealtimeInfo"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/realtime/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 调整实时通信设置 */
    post: operations["platformRealtimeSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/realtime/status": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 查看当前实例实时通信状态 */
    get: operations["platformRealtimeStatus"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/realtime/test": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 向本人的当前连接发送测试信号 */
    post: operations["platformRealtimeTest"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/tenant/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 创建租户并在同一事务初始化管理员 */
    post: operations["platformTenantAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/tenant/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除租户（整批成败） */
    post: operations["platformTenantDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/tenant/export": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 导出租户（Excel / CSV，按列表的查询条件，最多 1 万行） */
    post: operations["platformTenantExport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/tenant/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 租户详情 */
    post: operations["platformTenantInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/tenant/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 租户分页列表 */
    post: operations["platformTenantPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/tenant/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 租户页面描述 */
    get: operations["platformTenantSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/tenant/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改租户 */
    post: operations["platformTenantUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/platform/tenant/usage": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 只读查看租户用户数、存储与配额 */
    post: operations["platformTenantUsage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/purchasing/supplier/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增供应商 */
    post: operations["purchasingSupplierAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/purchasing/supplier/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除供应商（整批成败） */
    post: operations["purchasingSupplierDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/purchasing/supplier/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 供应商详情 */
    post: operations["purchasingSupplierInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/purchasing/supplier/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 供应商分页列表 */
    post: operations["purchasingSupplierPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/purchasing/supplier/purge": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 彻底删除供应商（整批成败，不能撤销） */
    post: operations["purchasingSupplierPurge"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/purchasing/supplier/recycle/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 供应商回收站列表 */
    post: operations["purchasingSupplierRecyclePage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/purchasing/supplier/restore": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 从回收站恢复供应商（整批成败） */
    post: operations["purchasingSupplierRestore"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/purchasing/supplier/review-plan": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 查询当前租户生效的供应商审批流程 */
    post: operations["purchasingSupplierReviewPlan"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/purchasing/supplier/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 供应商页面描述 */
    get: operations["purchasingSupplierSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/purchasing/supplier/submit": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 按当前供应商和流程版本提交审批 */
    post: operations["purchasingSupplierSubmit"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/purchasing/supplier/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改供应商 */
    post: operations["purchasingSupplierUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/realtime/ticket": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 申请一次性实时通信票据 */
    post: operations["realtimeTicket"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/session/authenticator/begin": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 生成五分钟有效的绑定二维码 */
    post: operations["sessionAuthenticatorBegin"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/session/authenticator/confirm": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 验证并绑定认证器 */
    post: operations["sessionAuthenticatorConfirm"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/session/authenticator/disable": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 解除认证器绑定 */
    post: operations["sessionAuthenticatorDisable"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/session/authenticator/recovery-codes": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 验证密码和动态码，替换整批一次性恢复码 */
    post: operations["sessionAuthenticatorRecoveryCodes"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/session/authenticator/status": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 查询本人动态码绑定状态 */
    get: operations["sessionAuthenticatorStatus"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/session/menu": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 菜单树和权限码 */
    get: operations["sessionMenu"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/session/preference": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 读一项个人偏好 */
    get: operations["sessionPreferenceGet"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/session/preference/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除一项个人偏好 */
    post: operations["sessionPreferenceDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/session/preference/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 保存一项个人偏好（覆盖） */
    post: operations["sessionPreferenceSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/session/profile": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 当前用户、当前组织、可切换的组织 */
    get: operations["sessionProfile"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/session/switch-org": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * 切换当前组织
     * @description 返回带新组织的访问令牌，同时换刷新令牌 Cookie；旧访问令牌立即失效
     */
    post: operations["sessionSwitchOrg"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/social/binding": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 查看本人第三方账号绑定 */
    get: operations["socialBindingList"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/social/binding/exchange": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 确认本人第三方账号绑定 */
    post: operations["socialBindingExchange"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/social/binding/start": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 发起本人第三方账号绑定 */
    post: operations["socialBindingStart"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/social/binding/unlink": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 解除本人第三方账号绑定 */
    post: operations["socialBindingUnlink"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/social/config": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 查看该租户的第三方登录配置 */
    get: operations["socialConfigList"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/social/config/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 验证并保存第三方登录配置 */
    post: operations["socialConfigSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/social/login/exchange": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 完成平台登录 */
    post: operations["socialLoginExchange"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/social/login/options": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 列出当前租户已启用的登录方式 */
    get: operations["socialLoginOptions"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/social/login/start": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 发起平台登录 */
    post: operations["socialLoginStart"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-rule/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增编码规则 */
    post: operations["systemCodeRuleAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-rule/binding/set": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 建立或切换编码规则绑定 */
    post: operations["codeRuleBindingSet"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-rule/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除编码规则（整批成败） */
    post: operations["systemCodeRuleDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-rule/history": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 编码规则审计快照 */
    post: operations["codeRuleHistory"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-rule/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 编码规则详情 */
    post: operations["systemCodeRuleInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-rule/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 编码规则分页列表 */
    post: operations["systemCodeRulePage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-rule/preview": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 预览后续编码，不占用号码 */
    post: operations["codeRulePreview"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-rule/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 编码规则页面描述 */
    get: operations["systemCodeRuleSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-rule/timezones": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 系统维护的IANA时区目录，含中文城市名 */
    post: operations["codeRuleTimeZones"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-rule/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改编码规则 */
    post: operations["systemCodeRuleUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-rule/usage/list": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 已注册编码用途与绑定 */
    post: operations["codeRuleUsageList"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-rule/validate": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 校验规则与用途兼容性，不写入 */
    post: operations["codeRuleValidate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-sequence/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 编码序号详情 */
    post: operations["systemCodeSequenceInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-sequence/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 编码序号分页列表 */
    post: operations["systemCodeSequencePage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/code-sequence/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 编码序号页面描述 */
    get: operations["systemCodeSequenceSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-item/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增字典项 */
    post: operations["systemDictItemAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-item/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除字典项（整批成败） */
    post: operations["systemDictItemDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-item/export": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 导出字典项（Excel / CSV，按列表的查询条件，最多 1 万行） */
    post: operations["systemDictItemExport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-item/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 字典项详情 */
    post: operations["systemDictItemInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-item/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 字典项分页列表 */
    post: operations["systemDictItemPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-item/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 字典项页面描述 */
    get: operations["systemDictItemSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-item/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改字典项 */
    post: operations["systemDictItemUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-type/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增字典类型 */
    post: operations["systemDictTypeAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-type/data": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 当前租户启用字典的下拉选项 */
    get: operations["systemDictionaryOptions"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-type/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除字典类型（整批成败） */
    post: operations["systemDictTypeDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-type/export": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 导出字典类型（Excel / CSV，按列表的查询条件，最多 1 万行） */
    post: operations["systemDictTypeExport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-type/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 字典类型详情 */
    post: operations["systemDictTypeInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-type/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 字典类型分页列表 */
    post: operations["systemDictTypePage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-type/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 字典类型页面描述 */
    get: operations["systemDictTypeSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/dict-type/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改字典类型 */
    post: operations["systemDictTypeUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/field-perm/registry": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 字段权限清单（代码默认值） */
    get: operations["systemFieldPermRegistry"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/field/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增模块字段默认权限 */
    post: operations["systemFieldAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/field/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除模块字段默认权限（整批成败） */
    post: operations["systemFieldDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/field/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 模块字段默认权限详情 */
    post: operations["systemFieldInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/field/overview": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 合并代码与当前租户模块字段默认配置 */
    get: operations["systemFieldOverview"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/field/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 模块字段默认权限分页列表 */
    post: operations["systemFieldPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/field/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 同事务保存模块字段默认权限 */
    post: operations["systemFieldSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/field/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 模块字段默认权限页面描述 */
    get: operations["systemFieldSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/field/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改模块字段默认权限 */
    post: operations["systemFieldUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/login-log/export": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 导出登录日志（Excel / CSV，按列表的查询条件，最多 1 万行） */
    post: operations["systemLoginLogExport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/login-log/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 登录日志详情 */
    post: operations["systemLoginLogInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/login-log/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 登录日志分页列表 */
    post: operations["systemLoginLogPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/login-log/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 登录日志页面描述 */
    get: operations["systemLoginLogSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/menu/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增菜单 */
    post: operations["systemMenuAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/menu/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除菜单（整批成败） */
    post: operations["systemMenuDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/menu/export": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 导出菜单（Excel / CSV，按列表的查询条件，最多 1 万行） */
    post: operations["systemMenuExport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/menu/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 菜单详情 */
    post: operations["systemMenuInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/menu/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 菜单分页列表 */
    post: operations["systemMenuPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/menu/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 菜单页面描述 */
    get: operations["systemMenuSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/menu/tree": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 菜单树形列表（全部可见节点，平铺） */
    post: operations["systemMenuTree"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/menu/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改菜单 */
    post: operations["systemMenuUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/operation-log/export": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 导出操作日志（Excel / CSV，按列表的查询条件，最多 1 万行） */
    post: operations["systemOperationLogExport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/operation-log/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 操作日志详情 */
    post: operations["systemOperationLogInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/operation-log/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 操作日志分页列表 */
    post: operations["systemOperationLogPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/operation-log/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 操作日志页面描述 */
    get: operations["systemOperationLogSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/org/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增组织 */
    post: operations["systemOrgAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/org/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除组织（整批成败） */
    post: operations["systemOrgDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/org/export": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 导出组织（Excel / CSV，按列表的查询条件，最多 1 万行） */
    post: operations["systemOrgExport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/org/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 组织详情 */
    post: operations["systemOrgInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/org/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 组织分页列表 */
    post: operations["systemOrgPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/org/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 组织页面描述 */
    get: operations["systemOrgSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/org/tree": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 组织树形列表（全部可见节点，平铺） */
    post: operations["systemOrgTree"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/org/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改组织 */
    post: operations["systemOrgUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/page-config": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 模块显示配置 */
    get: operations["systemPageConfigInfo"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/page-config/catalog": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 当前租户的模块配置目录 */
    get: operations["systemPageConfigCatalog"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/page-config/history": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改历史 */
    post: operations["systemPageConfigHistory"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/page-config/history-info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 历史版本内容 */
    post: operations["systemPageConfigHistoryInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/page-config/reset": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 恢复代码默认 */
    post: operations["systemPageConfigReset"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/page-config/restore": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 恢复历史版本 */
    post: operations["systemPageConfigRestore"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/page-config/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 保存模块显示配置 */
    post: operations["systemPageConfigSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/parameter/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增系统参数 */
    post: operations["systemParameterAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/parameter/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除系统参数（整批成败） */
    post: operations["systemParameterDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/parameter/export": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 导出系统参数（Excel / CSV，按列表的查询条件，最多 1 万行） */
    post: operations["systemParameterExport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/parameter/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 系统参数详情 */
    post: operations["systemParameterInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/parameter/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 系统参数分页列表 */
    post: operations["systemParameterPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/parameter/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 系统参数页面描述 */
    get: operations["systemParameterSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/parameter/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改系统参数 */
    post: operations["systemParameterUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/permission/grantable": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 当前组织下可授予角色的权限及菜单分组 */
    get: operations["systemRoleGrantablePermissions"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/permission/list": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 后端已声明权限码及风险级别 */
    get: operations["systemPermissionList"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role-field/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增角色字段权限 */
    post: operations["systemRoleFieldAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role-field/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除角色字段权限（整批成败） */
    post: operations["systemRoleFieldDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role-field/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 角色字段权限详情 */
    post: operations["systemRoleFieldInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role-field/overview": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 角色字段权限与模块默认的配置读模型 */
    get: operations["systemRoleFieldOverview"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role-field/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 角色字段权限分页列表 */
    post: operations["systemRoleFieldPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role-field/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 同事务保存角色字段权限，支持整模块和复制后的变更 */
    post: operations["systemRoleFieldSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role-field/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 角色字段权限页面描述 */
    get: operations["systemRoleFieldSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role-field/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改角色字段权限 */
    post: operations["systemRoleFieldUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增角色 */
    post: operations["systemRoleAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除角色（整批成败） */
    post: operations["systemRoleDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role/export": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 导出角色（Excel / CSV，按列表的查询条件，最多 1 万行） */
    post: operations["systemRoleExport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 角色详情 */
    post: operations["systemRoleInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 角色分页列表 */
    post: operations["systemRolePage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 角色页面描述 */
    get: operations["systemRoleSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/role/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改角色 */
    post: operations["systemRoleUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user-role/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增用户组织角色分配 */
    post: operations["systemUserRoleAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user-role/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除用户组织角色分配（整批成败） */
    post: operations["systemUserRoleDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user-role/export": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 导出用户组织角色分配（Excel / CSV，按列表的查询条件，最多 1 万行） */
    post: operations["systemUserRoleExport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user-role/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 用户组织角色分配详情 */
    post: operations["systemUserRoleInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user-role/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 用户组织角色分配分页列表 */
    post: operations["systemUserRolePage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user-role/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 用户组织角色分配页面描述 */
    get: operations["systemUserRoleSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user-role/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改用户组织角色分配 */
    post: operations["systemUserRoleUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user-supervisor/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 新增用户多上级 */
    post: operations["systemUserSupervisorAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user-supervisor/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除用户多上级（整批成败） */
    post: operations["systemUserSupervisorDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user-supervisor/export": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 导出用户多上级（Excel / CSV，按列表的查询条件，最多 1 万行） */
    post: operations["systemUserSupervisorExport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user-supervisor/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 用户多上级详情 */
    post: operations["systemUserSupervisorInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user-supervisor/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 用户多上级分页列表 */
    post: operations["systemUserSupervisorPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user-supervisor/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 用户多上级页面描述 */
    get: operations["systemUserSupervisorSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user-supervisor/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改用户多上级 */
    post: operations["systemUserSupervisorUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user/avatar": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 读取本人上传的头像 */
    get: operations["systemUserAvatar"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user/change-avatar": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 通过 HTTPS 图片地址更新本人头像 */
    post: operations["systemUserChangeAvatar"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user/change-password": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改本人密码，核对原密码并吊销旧会话 */
    post: operations["systemUserChangePassword"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user/create": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 创建用户并设置初始密码 */
    post: operations["systemUserCreate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user/delete": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 删除用户（整批成败） */
    post: operations["systemUserDelete"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user/export": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 导出用户（Excel / CSV，按列表的查询条件，最多 1 万行） */
    post: operations["systemUserExport"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 用户详情 */
    post: operations["systemUserInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user/me": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 本人账号与当前版本，不依赖用户管理权限 */
    get: operations["systemUserMe"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 用户分页列表 */
    post: operations["systemUserPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user/reset-password": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 管理员重置密码并吊销用户会话 */
    post: operations["systemUserResetPassword"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 用户页面描述 */
    get: operations["systemUserSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user/update": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 修改用户 */
    post: operations["systemUserUpdate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user/update-profile": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 更新本人个人资料 */
    post: operations["systemUserUpdateProfile"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/system/user/upload-avatar": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 上传本人头像 */
    post: operations["systemUserUploadAvatar"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/composition/history": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 本人编排的步骤与恢复历史 */
    post: operations["taskCompositionHistory"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/composition/operations": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 按授权数据范围查看编排与告警 */
    post: operations["taskCompositionOperations"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/composition/operations-history": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 按授权数据范围查看编排历史 */
    post: operations["taskCompositionOperationsHistory"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/composition/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 本人在当前组织的编排进度 */
    post: operations["taskCompositionPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/composition/request-recovery": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 请原执行人检查并恢复，不代替执行 */
    post: operations["taskCompositionRequest"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/composition/resume": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 从已提交的检查点恢复本人编排 */
    post: operations["taskCompositionResume"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/import/download": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 下载错误报告 */
    post: operations["crudImportDownload"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/import/history": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 查询本人导入任务 */
    post: operations["crudImportHistory"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/import/preview": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 预览导入 */
    post: operations["crudImportPreview"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/import/retry": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 继续失败任务 */
    post: operations["crudImportRetry"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/import/status": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 查看进度 */
    post: operations["crudImportStatus"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/import/submit": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 确认导入 */
    post: operations["crudImportSubmit"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/import/template": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 下载新增模板 */
    post: operations["crudImportTemplate"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/plan/detail": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 读取计划配置 */
    post: operations["taskPlanDetail"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/plan/options": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 可选任务 */
    get: operations["taskPlanOptions"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/plan/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 定时任务分页列表 */
    post: operations["taskPlanPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/plan/preview": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 预览未来五次执行时间 */
    post: operations["taskPlanPreview"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/plan/run": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 立即执行一次 */
    post: operations["taskPlanRun"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/plan/save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 保存定时任务 */
    post: operations["taskPlanSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/plan/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 定时任务页面描述 */
    get: operations["taskPlanSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/plan/toggle": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 暂停或恢复定时任务 */
    post: operations["taskPlanToggle"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/run/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 执行记录分页列表 */
    post: operations["taskRunPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/run/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 执行记录页面描述 */
    get: operations["taskRunSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/task/run/stats": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 当前租户的队列状态 */
    get: operations["taskRunStats"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/definition/add": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 创建流程第一版不可变草稿 */
    post: operations["workflowDefinitionAdd"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/definition/available": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 发起人分页选择已发布流程；指定id时返回固定表单和自选节点，不授予流程管理权限 */
    post: operations["workflowDefinitionAvailable"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/definition/hooks": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 审批节点可选钩子 */
    post: operations["workflowDefinitionHooks"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/definition/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 流程定义详情 */
    post: operations["workflowDefinitionInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/definition/inspect": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 校验安全流程树及依赖并编译BPMN，不保存或分配编码 */
    post: operations["workflowDefinitionInspect"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/definition/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 流程定义分页列表 */
    post: operations["workflowDefinitionPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/definition/publish": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 复核依赖并发布固定流程修订，不发起审批 */
    post: operations["workflowDefinitionPublish"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/definition/revise": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 追加流程新版本，不修改旧修订或进行中实例 */
    post: operations["workflowDefinitionRevise"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/definition/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 流程定义页面描述 */
    get: operations["workflowDefinitionSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/definition/sources": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 列出有读取权限的审批单据和条件字段 */
    post: operations["workflowDefinitionSources"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/directory/organizations": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 成员选择器的同租户启用组织树，只返回编号、名称和父级 */
    post: operations["workflowDirectoryOrganizations"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/directory/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 按租户搜索审批成员、角色及组织的编号和显示名 */
    post: operations["workflowDirectoryPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/attachment": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 仅下载本实例可见审批记录内的附件 */
    post: operations["workflowInstanceAttachment"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/document": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 按当前待办或已办只读授权查看单据，记录访问审计 */
    post: operations["workflowInstanceDocument"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/draft-info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 继续填写本人申请草稿 */
    post: operations["workflowInstanceDraftInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/draft-page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 列出本人申请草稿 */
    post: operations["workflowInstanceDraftPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/draft-save": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 保存本人申请草稿 */
    post: operations["workflowInstanceDraftSave"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/form-attachment": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 按实例和字段权限下载主单或办理表单附件 */
    post: operations["workflowInstanceFormAttachment"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 审批申请详情 */
    post: operations["workflowInstanceInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 审批申请分页列表 */
    post: operations["workflowInstancePage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/preview": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 预览节点可编辑字段联动，重新裁剪权限，不保存填写内容 */
    post: operations["workflowInstancePreview"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/resubmit": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 退回申请人修改后重新提交，保留原记录和固定定义 */
    post: operations["workflowInstanceResubmit"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 审批申请页面描述 */
    get: operations["workflowInstanceSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/start": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 由本人正式表单提交发起审批，固定已发布版本 */
    post: operations["workflowInstanceStart"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/start-application": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 一次提交表单并发起审批 */
    post: operations["workflowInstanceStartApplication"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/submission-history": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 分页查看同一业务单据中本人参与的历次送审 */
    post: operations["workflowInstanceSubmissionHistory"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/urge": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 申请人催办，同一待办每小时最多一次 */
    post: operations["workflowInstanceUrge"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/instance/withdraw": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 申请人撤回未结束的流程并收回待办授权 */
    post: operations["workflowInstanceWithdraw"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/record/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 审批记录详情 */
    post: operations["workflowRecordInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/record/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 审批记录分页列表 */
    post: operations["workflowRecordPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/record/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 审批记录页面描述 */
    get: operations["workflowRecordSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/task/approve": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 本人待办同意，原子推进流程和记录结果 */
    post: operations["workflowTaskApprove"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/task/claim": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 独占认领待办 */
    post: operations["workflowTaskClaim"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/task/delegation": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 我的当前组织休假委托 */
    post: operations["workflowTaskDelegation"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/task/handover": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 管理员交接在途任务并记录原因 */
    post: operations["workflowTaskHandover"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/task/info": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 我的审批任务详情 */
    post: operations["workflowTaskInfo"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/task/page": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 我的审批任务分页列表 */
    post: operations["workflowTaskPage"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/task/queue": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 当前候选人的认领池或管理员交接清单 */
    post: operations["workflowTaskQueue"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/task/recall": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 本人收回尚未被下游办理的同意操作 */
    post: operations["workflowTaskRecall"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/task/reject": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 本人待办驳回申请人，取消所有并行待办 */
    post: operations["workflowTaskReject"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/task/rework": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 跨并行退回，取消旧轮待办并重新派单 */
    post: operations["workflowTaskRework"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/task/save-delegation": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 设置或停止本人当前组织休假委托 */
    post: operations["workflowTaskSaveDelegation"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/task/schema": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /** 我的审批任务页面描述 */
    get: operations["workflowTaskSchema"];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  "/admin/workflow/task/transfer": {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /** 本人待办转交同租户有效成员，原授权立即收回 */
    post: operations["workflowTaskTransfer"];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
};
export type webhooks = Record<string, never>;
export type components = {
  schemas: {
    AccountRef: {
      id: string;
    };
    AiBatchBody: {
      items: components["schemas"]["AiSubmitBody"][];
    };
    AiBatchResult: {
      ids: string[];
    };
    AiConfigResult: {
      enabled: boolean;
      encryptionReady: boolean;
      hasPlatformKey: boolean;
      hasTenantKey: boolean;
      maxOutputTokens: number;
      model: string;
      version: number;
    };
    AiConfigSaveBody: {
      apiKey?: string;
      enabled: boolean;
      maxOutputTokens: number;
      model: string;
      usePlatformKey?: boolean;
      version?: number;
    };
    AiReceipt: {
      id: string;
    };
    AiReconcileBody: {
      charged: boolean;
      /** @description 提供方账单或请求核对依据，不填写密钥/正文 */
      evidence: string;
      id: string;
      inputTokens: number;
      outputTokens: number;
      version: number;
    };
    AiReconciliationInfoBody: {
      /** @example 1 */
      id: string;
    };
    AiReconciliationPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["AiReconciliationPageEq"];
      /** @description 搜索框，模糊匹配：evidence */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["AiReconciliationPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    AiReconciliationPageEq: {
      /** @description 确认已计费 */
      charged?: boolean;
      /** @description 任务编号 */
      taskId?: string;
    };
    AiReconciliationPageResult: {
      list: components["schemas"]["AiReconciliationRow"][];
      page: number;
      size: number;
      total: number;
    };
    AiReconciliationPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    AiReconciliationRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 确认已计费 */
      charged?: boolean;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 核对依据 */
      evidence?: string;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 输入Token */
      inputTokens?: number;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 输出Token */
      outputTokens?: number;
      /** @description 任务编号 */
      taskId?: string;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    AiSubmitBody: {
      /** @enum {string} */
      feature: "generate" | "rewrite" | "translate";
      instruction?: string;
      language?: string;
      text: string;
    };
    AiTaskIdBody: {
      id: string;
    };
    AiTaskInfoBody: {
      /** @example 1 */
      id: string;
    };
    AiTaskPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["AiTaskPageEq"];
      /** @description 搜索框，模糊匹配：model、error */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["AiTaskPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    AiTaskPageEq: {
      /** @description 功能 */
      feature?: string;
      /** @description 模型 */
      model?: string;
      /** @description 状态 */
      status?: string;
    };
    AiTaskPageResult: {
      list: components["schemas"]["AiTaskRow"][];
      page: number;
      size: number;
      total: number;
    };
    AiTaskPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    AiTaskResult: {
      error: string;
      id: string;
      /** @enum {string} */
      status: "queued" | "running" | "succeeded" | "failed" | "uncertain";
      text: string;
    };
    AiTaskRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 耗时毫秒 */
      durationMs?: number;
      /** @description 错误说明 */
      error?: string;
      /** @description 功能 */
      feature?: string;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 输入Token */
      inputTokens?: number;
      /** @description 模型 */
      model?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 输出Token */
      outputTokens?: number;
      /** @description 预占Token */
      reservedTokens?: string;
      /** @description 状态 */
      status?: string;
      /** @description 模板修订 */
      templateRevision?: number;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    AiTemplateChoice: {
      code: string;
      content: string;
      revision: number;
      tenantRevision: number;
    };
    AiTemplateInfoBody: {
      /** @example 1 */
      id: string;
    };
    AiTemplatePageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["AiTemplatePageEq"];
      /** @description 搜索框，模糊匹配：code、content */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["AiTemplatePageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    AiTemplatePageEq: {
      /** @description 功能 */
      code?: string;
      /** @description 修订 */
      revision?: number;
    };
    AiTemplatePageResult: {
      list: components["schemas"]["AiTemplateRow"][];
      page: number;
      size: number;
      total: number;
    };
    AiTemplatePageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    AiTemplateRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 功能 */
      code?: string;
      /** @description 提示词 */
      content?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 修订 */
      revision?: number;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    AiTemplateSaveBody: {
      /** @enum {string} */
      code: "generate" | "rewrite" | "translate";
      content: string;
      /** @description 本租户最新修订号；无覆盖时为0 */
      revision: number;
    };
    AiTemplatesResult: {
      list: components["schemas"]["AiTemplateChoice"][];
    };
    AiUncertainItem: {
      createdAt: string;
      id: string;
      model: string;
      reservedTokens: string;
      version: number;
    };
    AiUncertainResult: {
      list: components["schemas"]["AiUncertainItem"][];
    };
    AiUsageResult: {
      limit: number | null;
      month: string;
      reservedTokens: string;
      usedTokens: string;
    };
    ApiErrorBody: {
      /**
       * @description 业务码，非 1000 都是失败
       * @example 4000
       */
      code: number;
      data: components["schemas"]["ApiErrorData"] | null;
      /** @example 请求参数有误 */
      message: string;
    };
    ApiErrorData: {
      errors?: components["schemas"]["ApiFieldError"][];
    };
    ApiFieldError: {
      /** @description 新增子行的客户端标识 */
      clientId?: string;
      /** @example username */
      field: string;
      /** @description 已有子行的编号 */
      id?: string;
      /** @description 新增子行没有可用的 clientId 时，它在 added 里的位置（从 0 开始） */
      index?: number;
      messages: string[];
      /** @description 子表资源名（主子表保存时） */
      resource?: string;
    };
    ApplicationDraftChoice: {
      id: string;
      name: string;
      /** Format: date-time */
      updatedAt: string;
    };
    ApplicationDraftPage: {
      list: components["schemas"]["ApplicationDraftChoice"][];
      total: number;
    };
    ApplicationDraftPageBody: {
      /** @default 1 */
      page: number;
    };
    ApplicationDraftRow: {
      definitionId: string;
      id: string;
      name: string;
      selections: {
        [key: string]: string[];
      };
      values: {
        [key: string]: unknown;
      };
      version: number;
    };
    ApplicationInput: {
      definitionId: string;
      draftId?: string;
      selections?: {
        [key: string]: string[];
      };
      values: {
        [key: string]: unknown;
      };
      version?: number;
    };
    ApproveWorkflowBody: {
      attachmentIds?: string[];
      /** @description 审批意见（纯文本） */
      comment?: string;
      id: string;
      /** @description 当前待办的独立办理表单，同意时提交 */
      taskValues?: {
        [key: string]: unknown;
      };
      /** @description 仅当前节点可编辑的表单字段 */
      values?: {
        [key: string]: unknown;
      };
      /** @description 待办的乐观锁版本号 */
      version: number;
    };
    AuthenticatorPassword: {
      /** Format: password */
      password: string;
    };
    AuthenticatorProof: {
      /** Format: password */
      oneTimePassword: string;
      /** Format: password */
      password: string;
    };
    AuthenticatorSetup: {
      uri: string;
    };
    AuthenticatorStatus: {
      available: boolean;
      bound: boolean;
      canReplace: boolean;
      supportsRecovery: boolean;
    };
    CaptchaResultDto: {
      /** @description 验证码编号，登录时原样带上 */
      captchaId: string;
      /** @description 验证码图片（data:image/svg+xml;base64,...），直接放进 img 的 src */
      image: string;
    };
    ChangeSystemAvatar: {
      avatar: string | null;
      version: number;
    };
    ChangeSystemPassword: {
      oldPassword: string;
      password: string;
      version: number;
    };
    ClaimBody: {
      id: string;
      version: number;
    };
    ClientInput: {
      appId: string;
      appSecret?: string;
      /** @enum {string} */
      channel: "web" | "app" | "mini";
      code: string;
      enabled: boolean;
      id?: string;
      name: string;
      origin: string;
      sender?: string;
      sid?: string;
      signup: boolean;
      siteId?: string;
      token?: string;
      version?: number;
    };
    CmsAction: {
      /** @enum {string} */
      action: "publish" | "offline" | "restore";
      contentId: string;
      locale: string;
      publishAt?: string;
      siteId: string;
      version: number;
      versionId?: string;
    };
    CmsChannelAddBody: {
      data: components["schemas"]["CmsChannelAddData"];
    };
    CmsChannelAddData: {
      /** @description 外链地址 */
      linkUrl?: string | null;
      /** @description 栏目名称 */
      name: string;
      /** @description 上级栏目 */
      parentId?: string | null;
      /** @description 所属站点 */
      siteId: string;
      /** @description 路径标识 */
      slug: string;
      /** @description 排序 */
      sort?: number;
      /**
       * @description 栏目类型
       * @enum {string}
       */
      type: "list" | "page" | "external";
    };
    CmsChannelDeleteBody: {
      ids: string[];
    };
    CmsChannelDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    CmsChannelInfoBody: {
      /** @example 1 */
      id: string;
    };
    CmsChannelPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["CmsChannelPageEq"];
      /** @description 搜索框，模糊匹配：name、slug */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["CmsChannelPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    CmsChannelPageEq: {
      /** @description 所属站点 */
      siteId?: string;
      /**
       * @description 栏目类型
       * @enum {string}
       */
      type?: "list" | "page" | "external";
    };
    CmsChannelPageResult: {
      list: components["schemas"]["CmsChannelRow"][];
      page: number;
      size: number;
      total: number;
    };
    CmsChannelPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt" | "sort";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    CmsChannelRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 外链地址 */
      linkUrl?: string | null;
      /** @description 栏目名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 上级栏目 */
      parentId?: string | null;
      /** @description 所属站点 */
      siteId?: string;
      /** @description 路径标识 */
      slug?: string;
      /** @description 排序 */
      sort?: number;
      /**
       * @description 栏目类型
       * @enum {string}
       */
      type?: "list" | "page" | "external";
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    CmsChannelTreeResult: {
      /** @description 全部可见节点（平铺），前端按页面描述 tree.parentField 组树；父节点不在列表里的当作根节点 */
      list: components["schemas"]["CmsChannelRow"][];
    };
    CmsChannelUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["CmsChannelUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    CmsChannelUpdateData: {
      /** @description 外链地址 */
      linkUrl?: string | null;
      /** @description 栏目名称 */
      name?: string;
      /** @description 上级栏目 */
      parentId?: string | null;
      /** @description 路径标识 */
      slug?: string;
      /** @description 排序 */
      sort?: number;
      /**
       * @description 栏目类型
       * @enum {string}
       */
      type?: "list" | "page" | "external";
    };
    CmsConfig: {
      hasKey: boolean;
      tenantId: string;
      version: number;
      webhook: string;
      workflowId?: string;
    };
    CmsContentQuery: {
      channelId?: string;
      /** @enum {string} */
      filter?: "missing" | "stale" | "published";
      keyword?: string;
      locale?: string;
      page?: number;
      siteId: string;
      size?: number;
      typeId?: string;
    };
    CmsDeliverySave: {
      keyHash?: string;
      siteId: string;
      version: number;
      webhook: string;
      workflowId?: string;
    };
    CmsDetail: {
      body: string;
      draftId?: string;
      extra: {
        [key: string]: unknown;
      };
      history: components["schemas"]["CmsRevision"][];
      media: components["schemas"]["CmsMediaItem"][];
      mediaIds: string[];
      seo: {
        [key: string]: string;
      };
      summary: string;
      title: string;
      translateStatus: string;
      version: number;
    };
    CmsDraftSave: {
      body: string;
      channelId?: string;
      contentId?: string;
      extra: {
        [key: string]: unknown;
      };
      locale: string;
      mediaIds: string[];
      seo: {
        [key: string]: string;
      };
      siteId: string;
      slug: string;
      sort: number;
      summary: string;
      title: string;
      /** @enum {string} */
      translateStatus: "pending" | "reviewed";
      typeId: string;
      version: number;
    };
    CmsEditionQuery: {
      contentId: string;
      locale: string;
      siteId: string;
      versionId?: string;
    };
    CmsEntry: {
      channelId?: string;
      editions: components["schemas"]["CmsTranslation"][];
      id: string;
      slug: string;
      sort: number;
      typeId: string;
    };
    CmsLibrary: {
      media: components["schemas"]["CmsMediaItem"][];
      mediaTotal: number;
      types: components["schemas"]["CmsTypeItem"][];
    };
    CmsLocaleAddBody: {
      data: components["schemas"]["CmsLocaleAddData"];
    };
    CmsLocaleAddData: {
      /** @description 语言代码 */
      code: string;
      /** @description 回退语言 */
      fallback?: string | null;
      /** @description 语言名称 */
      name: string;
    };
    CmsLocaleDeleteBody: {
      ids: string[];
    };
    CmsLocaleDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    CmsLocaleInfoBody: {
      /** @example 1 */
      id: string;
    };
    CmsLocalePageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["CmsLocalePageEq"];
      /** @description 搜索框，模糊匹配：code、name、fallback */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["CmsLocalePageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    CmsLocalePageEq: Record<string, never>;
    CmsLocalePageResult: {
      list: components["schemas"]["CmsLocaleRow"][];
      page: number;
      size: number;
      total: number;
    };
    CmsLocalePageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    CmsLocaleRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 语言代码 */
      code?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 回退语言 */
      fallback?: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 语言名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    CmsLocaleUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["CmsLocaleUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    CmsLocaleUpdateData: {
      /** @description 回退语言 */
      fallback?: string | null;
      /** @description 语言名称 */
      name?: string;
    };
    CmsMediaItem: {
      alt: {
        [key: string]: string;
      };
      bytes: number;
      fileId: string;
      folder: string;
      id: string;
      mime: string;
      name: string;
      version: number;
    };
    CmsMediaSave: {
      alt: {
        [key: string]: string;
      };
      fileId: string;
      folder: string;
      id?: string;
      name: string;
      siteId: string;
      version?: number;
    };
    CmsMenuNode: {
      hidden: string[];
      id: string;
      /** @enum {string} */
      kind: "group" | "path" | "external" | "content";
      labels: {
        [key: string]: string;
      };
      links: {
        [key: string]: string;
      };
      parent: string;
      target: string;
    };
    CmsMenuQuery: {
      siteId: string;
      /** @enum {string} */
      slot: "header" | "footer";
    };
    CmsMenuSave: {
      items: components["schemas"]["CmsMenuNode"][];
      siteId: string;
      /** @enum {string} */
      slot: "header" | "footer";
      version: number;
    };
    CmsMenuView: {
      contentId?: string;
      items: components["schemas"]["CmsMenuNode"][];
      locale: string;
      siteId: string;
      /** @enum {string} */
      slot: "header" | "footer";
      translation?: components["schemas"]["CmsTranslation"];
      version: number;
    };
    CmsPage: {
      list: components["schemas"]["CmsEntry"][];
      total: number;
    };
    CmsReference: {
      body: string;
      contentId: string;
      createdAt: string;
      current: boolean;
      extra: {
        [key: string]: unknown;
      };
      extraLabels: {
        [key: string]: string;
      };
      locale: string;
      media: components["schemas"]["CmsMediaItem"][];
      mediaIds: string[];
      seo: {
        [key: string]: string;
      };
      siteId: string;
      siteName: string;
      slug: string;
      summary: string;
      title: string;
      translateStatus: string;
      versionId: string;
    };
    CmsResult: {
      id: string;
    };
    CmsRevision: {
      createdAt: string;
      createdBy?: string;
      id: string;
    };
    CmsSchema: {
      designer?: components["schemas"]["FormDesignerDto"];
      fields: components["schemas"]["FormFieldDto"][];
    };
    CmsSiteAddBody: {
      data: components["schemas"]["CmsSiteAddData"];
    };
    CmsSiteAddData: {
      /** @description 站点编码 */
      code: string;
      /** @description 默认语言 */
      defaultLocale: string;
      /** @description 绑定域名 */
      domains: string[];
      /** @description 缺译时显示默认语言 */
      fallbackToDefault?: boolean;
      /** @description 支持语言 */
      locales: string[];
      /** @description 站点名称 */
      name: string;
      /** @description 站点时区 */
      timezone: string;
    };
    CmsSiteDeleteBody: {
      ids: string[];
    };
    CmsSiteDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    CmsSiteInfoBody: {
      /** @example 1 */
      id: string;
    };
    CmsSitePageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["CmsSitePageEq"];
      /** @description 搜索框，模糊匹配：code、name、timezone、defaultLocale */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["CmsSitePageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    CmsSitePageEq: Record<string, never>;
    CmsSitePageResult: {
      list: components["schemas"]["CmsSiteRow"][];
      page: number;
      size: number;
      total: number;
    };
    CmsSitePageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    CmsSiteQuery: {
      siteId: string;
    };
    CmsSiteRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 站点编码 */
      code?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 默认语言 */
      defaultLocale?: string;
      /** @description 绑定域名 */
      domains?: string[];
      /** @description 缺译时显示默认语言 */
      fallbackToDefault?: boolean;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 支持语言 */
      locales?: string[];
      /** @description 站点名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 站点时区 */
      timezone?: string;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    CmsSiteUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["CmsSiteUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    CmsSiteUpdateData: {
      /** @description 默认语言 */
      defaultLocale?: string;
      /** @description 绑定域名 */
      domains?: string[];
      /** @description 缺译时显示默认语言 */
      fallbackToDefault?: boolean;
      /** @description 支持语言 */
      locales?: string[];
      /** @description 站点名称 */
      name?: string;
      /** @description 站点时区 */
      timezone?: string;
    };
    CmsTranslation: {
      draftId?: string;
      locale: string;
      online: boolean;
      publishAt?: string;
      reviewId?: string;
      status: string;
      title: string;
      translateStatus: string;
      version: number;
    };
    CmsTypeItem: {
      code: string;
      enabled: boolean;
      formId?: string;
      id: string;
      /** @enum {string} */
      mode: "collection" | "single";
      name: string;
      version: number;
    };
    CmsTypeSave: {
      code: string;
      enabled: boolean;
      formId?: string;
      id?: string;
      /** @enum {string} */
      mode?: "collection" | "single";
      name: string;
      version?: number;
    };
    CmsVersionQuery: {
      versionId: string;
    };
    CodeBindingBody: {
      ruleId: string;
      usageKey: string;
    };
    CodeHistoryItem: {
      /** Format: date-time */
      createdAt: string;
      revision: number;
      snapshot: {
        [key: string]: unknown;
      };
    };
    CodeHistoryResult: {
      list: components["schemas"]["CodeHistoryItem"][];
    };
    CodePreviewBody: {
      ruleId: string;
      usageKey?: string;
    };
    CodePreviewResult: {
      codes: string[];
      consumes: boolean;
      periodKey: string;
    };
    CodeRuleValidateBody: {
      data: components["schemas"]["CodeRuleValidateInput"];
      usageKey?: string;
    };
    CodeRuleValidateInput: {
      resetPeriod: string;
      segments: {
        [key: string]: unknown;
      }[];
      start: string;
      timezone: string;
    };
    CodeTimeZoneItem: {
      common: boolean;
      labelEn: string;
      labelZh: string;
      value: string;
    };
    CodeTimeZoneResult: {
      list: components["schemas"]["CodeTimeZoneItem"][];
    };
    CodeUsageItem: {
      allowRuleSwitch: boolean;
      /** @enum {string} */
      charset: "upper_alnum" | "lower_slug" | "digits" | "unrestricted";
      field: string;
      issue: string;
      key: string;
      maxLength: number;
      minLength?: number;
      name: string;
      resource: string;
      ruleId: string | null;
      ruleName: string | null;
      uniqueScope: string;
    };
    CodeUsageResult: {
      list: components["schemas"]["CodeUsageItem"][];
    };
    CompositionFilter: {
      alertsOnly?: boolean;
      page: number;
      /** @enum {string} */
      phase?:
        | "running"
        | "paused"
        | "compensating"
        | "compensated"
        | "completed"
        | "failed";
    };
    CompositionHistory: {
      list: components["schemas"]["CompositionLog"][];
      more: boolean;
    };
    CompositionItem: {
      alert: boolean;
      canRequest: boolean;
      canResume: boolean;
      completed: string[];
      failedAction: string | null;
      failureCode: string | null;
      id: string;
      name: string;
      phase: string;
      recoveryRequested: boolean;
      /** Format: date-time */
      updatedAt: string;
      version: number;
    };
    CompositionLog: {
      action: string | null;
      /** Format: date-time */
      createdAt: string;
      failureCode: string | null;
      id: string;
      kind: string;
    };
    CompositionPage: {
      alerts: number;
      list: components["schemas"]["CompositionItem"][];
      total: number;
    };
    CompositionRef: {
      id: string;
      version: number;
    };
    CompositionStatus: {
      phase: string;
    };
    ConfigHistoryEntry: {
      configVersion: number;
      /** Format: date-time */
      createdAt: string;
      createdBy: string | null;
      id: string;
    };
    ConfigHistoryPage: {
      list: components["schemas"]["ConfigHistoryEntry"][];
      page: number;
      size: number;
      total: number;
    };
    CreateFormBody: {
      data: components["schemas"]["FormDefinitionInput"];
    };
    CreateSystemUser: {
      defaultOrgId?: string | null;
      enabled?: boolean;
      nickname: string;
      /** @description 初始密码，按普通用户密码规则检查 */
      password: string;
      username: string;
    };
    CreateTenantBody: {
      /** @description 初始管理员密码，仅用于创建，不返回 */
      adminPassword: string;
      /** @description 初始管理员账号 */
      adminUsername: string;
      data: components["schemas"]["CreateTenantData"];
    };
    CreateTenantData: {
      /** @description 租户编码 */
      code: string;
      /** @description 联系人 */
      contactName?: Record<string, never> | null;
      /** @description 联系电话 */
      contactPhone?: Record<string, never> | null;
      /** @description 绑定域名 */
      domains?: string[];
      /** @description 启用 */
      enabled?: boolean;
      /**
       * Format: date-time
       * @description 到期时间
       */
      expiresAt?: string | null;
      /** @description 租户名称 */
      name: string;
      /** @description 套餐 */
      packageId: string;
      /** @description 备注 */
      remark?: Record<string, never> | null;
    };
    CreateWorkflowBody: {
      data: components["schemas"]["WorkflowDefinitionInput"];
    };
    CrudSchema: {
      actions: components["schemas"]["CrudSchemaActions"];
      api: (
        | "page"
        | "info"
        | "add"
        | "update"
        | "delete"
        | "recycle"
        | "restore"
        | "purge"
        | "export"
        | "tree"
      )[];
      /** @description 子表；没有子表时为空数组 */
      children: components["schemas"]["CrudSchemaChild"][];
      columns: components["schemas"]["CrudSchemaColumn"][];
      defaultSort: components["schemas"]["CrudSchemaSort"][];
      /**
       * @description 代码默认的表格模式，生效值在 view.list.tableMode
       * @default normal
       * @enum {string}
       */
      defaultTableMode: "normal" | "virtual";
      /** @enum {string} */
      deleteMode: "soft" | "hard";
      dictionaries: {
        [key: string]: components["schemas"]["CrudSchemaDictItem"][];
      };
      /** @description 每个业务字段在本页面（列表权限的本次有效角色）下的最宽字段权限状态；逐行以 _fieldState 为准 */
      fieldPerms?: {
        [key: string]: components["schemas"]["FieldPermStateDto"];
      };
      form: components["schemas"]["CrudSchemaFormItem"][];
      importable?: boolean;
      label: string;
      maxSize: number;
      /** @description 不含用户列设置的显示配置（代码默认 → 模块配置，按字段权限裁剪后）；结构同 view，前端列设置以它为基准只保存用户改过的部分 */
      moduleView?: Record<string, never>;
      /**
       * @description 权限码前缀
       * @example system:user
       */
      permPrefix: string;
      query: components["schemas"]["CrudSchemaQueryItem"][];
      /** @example system/user */
      resource: string;
      /** @description 树形资源配置；不是树时为 null */
      tree: components["schemas"]["CrudSchemaTree"] | null;
      /** @description 生效的显示配置（代码默认 → 模块配置 → 用户列设置，按字段权限裁剪后），结构见契约 page-config.md 第 2、4 节 */
      view?: Record<string, never>;
    };
    CrudSchemaActions: {
      add?: components["schemas"]["CrudSchemaWriteAction"];
      page?: components["schemas"]["CrudSchemaPageAction"];
      update?: components["schemas"]["CrudSchemaWriteAction"];
    };
    CrudSchemaChild: {
      add: components["schemas"]["CrudSchemaWriteAction"];
      columns: components["schemas"]["CrudSchemaColumn"][];
      form: components["schemas"]["CrudSchemaFormItem"][];
      label: string;
      max: number;
      min: number;
      /** @example items */
      resource: string;
      sortField?: string;
      /** @description 同一张单据里不能重复的字段组 */
      unique: string[][];
      update: components["schemas"]["CrudSchemaWriteAction"];
    };
    CrudSchemaColumn: {
      /** @description 字典名，对应 dictionaries 里的键 */
      dict?: string;
      field: string;
      /** @description 默认不显示（用户可以在列设置里打开）：编号、版本号等系统字段 */
      hidden?: boolean;
      label: string;
      sortable: boolean;
      /**
       * @description 显示方式：datetime / date 按本地时间格式化，boolean 显示是 / 否，reference 显示行里 _display 的名称
       * @enum {string}
       */
      type:
        | "text"
        | "number"
        | "boolean"
        | "date"
        | "datetime"
        | "json"
        | "reference";
      width?: number;
    };
    CrudSchemaDictItem: {
      label: string;
      /** @enum {string} */
      tagType?: "primary" | "success" | "info" | "warning" | "danger";
      value: string | number | boolean;
    };
    CrudSchemaFormItem: {
      codeUsageKey?: string;
      /** @enum {string} */
      component:
        | "input"
        | "textarea"
        | "number"
        | "select"
        | "switch"
        | "date"
        | "datetime"
        | "schedule"
        | "tree-select";
      dict?: string;
      /**
       * @description both：新增和修改都能写；add：只在新增时写；none：只读
       * @enum {string}
       */
      edit: "both" | "add" | "none";
      field: string;
      generated?: boolean;
      generatedHint?: string;
      label: string;
      placeholder?: string;
      required: boolean;
    };
    CrudSchemaPageAction: {
      filterable: string[];
      /** @description 搜索框匹配的字段 */
      keyWords: string[];
      /** @description 最多能看哪些列；每一行实际状态以接口逐行返回为准 */
      readable: string[];
      sortable: string[];
    };
    CrudSchemaQueryItem: {
      field: string;
      label: string;
      /** @description 这个字段可用的运算符 */
      operators: (
        | "eq"
        | "ne"
        | "gt"
        | "gte"
        | "lt"
        | "lte"
        | "in"
        | "notIn"
        | "contains"
        | "startsWith"
        | "between"
        | "isNull"
        | "notNull"
      )[];
      /**
       * @description 值的类型，前端据此选输入控件
       * @enum {string}
       */
      type: "string" | "number" | "boolean" | "date";
    };
    CrudSchemaSort: {
      field: string;
      /** @enum {string} */
      order: "asc" | "desc";
    };
    CrudSchemaTree: {
      /**
       * @description 节点显示名称字段
       * @example name
       */
      nameField: string;
      /**
       * @description 指向父节点编号的字段
       * @example parentId
       */
      parentField: string;
      /**
       * @description 同级排序字段
       * @example sort
       */
      sortField?: string;
    };
    CrudSchemaWriteAction: {
      writable: string[];
    };
    CurrentFormPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["FormDefinitionCurrentPageEq"];
      /** @description 搜索框，模糊匹配：code、name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["FormDefinitionCurrentPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    DelegationBody: {
      delegateId?: string;
      enabled: boolean;
      endsAt?: number;
      startsAt?: number;
      version: number;
    };
    DelegationView: {
      delegateId?: string;
      endsAt?: number;
      startsAt?: number;
      version: number;
    };
    DeliveryCheck: {
      name: string;
      status: string;
    };
    DeliveryItem: {
      attempts: number;
      clientId: string;
      createdAt: string;
      nextAttemptAt: string;
      state: string;
    };
    DeliveryPage: {
      rows: components["schemas"]["DeliveryState"][];
    };
    DeliveryReport: {
      affected: string[];
      applied: boolean;
      blocked: string[];
      changes: string[];
      checks: components["schemas"]["DeliveryCheck"][];
      databaseChanged: boolean;
      digest: string;
      files: string[];
      nextSteps: string[];
      problems: string[];
      runtimeVerified: boolean;
      valid: boolean;
    };
    DeliveryReviewBody: {
      deliveryId: string;
      /** @description 本人消息编号 */
      id: string;
      /**
       * @description 已收到、确认未收到并请求重试、停止投递
       * @enum {string}
       */
      resolution: "received" | "missing" | "stop";
      version: number;
    };
    DeliveryState: {
      attempts: number;
      channel: string;
      deliveryId: string | null;
      retryAt: string | null;
      status: string;
      version: number;
    };
    DetailColumnDto: {
      field: string;
      /** @enum {string} */
      kind: "text" | "number" | "quantity" | "price";
      required: boolean;
      title: string;
    };
    DictionaryOption: {
      label: string;
      /** @enum {string} */
      tagType?: "primary" | "success" | "info" | "warning" | "danger";
      value: string;
    };
    DictionaryOptions: {
      items: components["schemas"]["DictionaryOption"][];
    };
    DurationRule: {
      adjustable: boolean;
      /** @enum {string} */
      mode: "calendar" | "weekdays" | "hours";
    };
    FieldConfigurationChange: {
      /** @enum {string|null} */
      delegable?: "editable" | "readonly" | "masked" | "hidden" | null;
      field: string;
      /** @enum {string|null} */
      mask?: "phone" | "email" | "idcard" | "last4" | "all" | null;
      resource: string;
      /**
       * @description null表示跟随默认；新增配置version传0
       * @enum {string|null}
       */
      state: "editable" | "readonly" | "masked" | "hidden" | null;
      version: number;
    };
    FieldConfigurationEntry: {
      /** @enum {string} */
      codeDefault: "editable" | "readonly" | "masked" | "hidden";
      /** @enum {string|null} */
      codeDelegable: "editable" | "readonly" | "masked" | "hidden" | null;
      /** @enum {string|null} */
      codeMask: "phone" | "email" | "idcard" | "last4" | "all" | null;
      /** @enum {string|null} */
      defaultDelegable: "editable" | "readonly" | "masked" | "hidden" | null;
      /** @enum {string|null} */
      defaultMask: "phone" | "email" | "idcard" | "last4" | "all" | null;
      /** @enum {string} */
      defaultState: "editable" | "readonly" | "masked" | "hidden";
      /** @enum {string|null} */
      delegable: "editable" | "readonly" | "masked" | "hidden" | null;
      field: string;
      label: string;
      /** @enum {string|null} */
      mask: "phone" | "email" | "idcard" | "last4" | "all" | null;
      resource: string;
      resourceLabel: string;
      /**
       * @description null表示跟随默认
       * @enum {string|null}
       */
      state: "editable" | "readonly" | "masked" | "hidden" | null;
      /** @description 当前目标覆盖版本；没有覆盖为0 */
      version: number;
    };
    FieldConfigurationOverview: {
      fields: components["schemas"]["FieldConfigurationEntry"][];
    };
    FieldConfigurationResult: {
      count: number;
    };
    FieldPermFieldDto: {
      configurable: boolean;
      /**
       * @description 代码默认状态
       * @enum {string}
       */
      default: "editable" | "readonly" | "masked" | "hidden";
      /**
       * @description 可委派上限
       * @enum {string|null}
       */
      delegable: "editable" | "readonly" | "masked" | "hidden" | null;
      /** @description 实体属性名 */
      field: string;
      label: string;
      /** @enum {string|null} */
      mask: "phone" | "email" | "idcard" | "last4" | "all" | null;
    };
    FieldPermRegistryDto: {
      masks: components["schemas"]["MaskRuleDto"][];
      resources: components["schemas"]["FieldPermResourceDto"][];
    };
    FieldPermResourceDto: {
      fields: components["schemas"]["FieldPermFieldDto"][];
      label: string;
      /** @description 资源（权限码前缀），如 system:user */
      resource: string;
    };
    FieldPermStateDto: {
      /** @enum {string|null} */
      mask: "phone" | "email" | "idcard" | "last4" | "all" | null;
      /** @enum {string} */
      state: "editable" | "readonly" | "masked" | "hidden";
    };
    FileAssetInfoBody: {
      /** @example 1 */
      id: string;
    };
    FileAssetPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["FileAssetPageEq"];
      /** @description 搜索框，模糊匹配：name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["FileAssetPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    FileAssetPageEq: {
      /** @description 类型 */
      mime?: string;
    };
    FileAssetPageResult: {
      list: components["schemas"]["FileAssetRow"][];
      page: number;
      size: number;
      total: number;
    };
    FileAssetPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt" | "bytes";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    FileAssetRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 大小（字节） */
      bytes?: number;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 类型 */
      mime?: string;
      /** @description 文件名 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    FileIdBody: {
      /** @example 1 */
      id: string;
    };
    FileReceipt: {
      bytes: number;
      id: string;
      mime: string;
      /** @description 系统生成的文件名，不使用客户端提供的名称 */
      name: string;
    };
    FormAttachmentBody: {
      /** @description 办理表单记录编号，省略时查看主单 */
      entryId?: string;
      field: string;
      fileId: string;
      id: string;
      /** @description 从本人待办打开时指定，编辑权限只按此待办计算；不传则只读查看 */
      taskId?: string;
    };
    FormDefinition: {
      /** @description 已归档 */
      archived?: boolean;
      /** @description 表单编码 */
      code?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 表单设计 */
      designer?: components["schemas"]["FormDesignerDto"];
      /** @description 字段清单 */
      fields?: components["schemas"]["FormFieldDto"][];
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 表单名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 表单版本 */
      revision?: number;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    FormDefinitionCurrentPageEq: {
      /** @description 已归档 */
      archived?: boolean;
      /** @description 表单编码 */
      code?: string;
      /** @description 表单版本 */
      revision?: number;
    };
    FormDefinitionCurrentPageResult: {
      list: components["schemas"]["FormDefinitionCurrentRow"][];
      page: number;
      size: number;
      total: number;
    };
    FormDefinitionCurrentPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt" | "code" | "revision";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    FormDefinitionCurrentRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 已归档 */
      archived?: boolean;
      /** @description 表单编码 */
      code?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 表单设计 */
      designer?: components["schemas"]["FormDesignerDto"];
      /** @description 字段清单 */
      fields?: components["schemas"]["FormFieldDto"][];
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 表单名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 表单版本 */
      revision?: number;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    FormDefinitionInfoBody: {
      /** @example 1 */
      id: string;
    };
    FormDefinitionInput: {
      designer: components["schemas"]["FormDesignerDto"];
      name: string;
    };
    FormDefinitionPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["FormDefinitionPageEq"];
      /** @description 搜索框，模糊匹配：code、name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["FormDefinitionPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    FormDefinitionPageEq: {
      /** @description 已归档 */
      archived?: boolean;
      /** @description 表单编码 */
      code?: string;
      /** @description 表单版本 */
      revision?: number;
    };
    FormDefinitionPageResult: {
      list: components["schemas"]["FormDefinitionRow"][];
      page: number;
      size: number;
      total: number;
    };
    FormDefinitionPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt" | "code" | "revision";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    FormDefinitionRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 已归档 */
      archived?: boolean;
      /** @description 表单编码 */
      code?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 表单设计 */
      designer?: components["schemas"]["FormDesignerDto"];
      /** @description 字段清单 */
      fields?: components["schemas"]["FormFieldDto"][];
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 表单名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 表单版本 */
      revision?: number;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    FormDesignerDto: {
      linkages?: components["schemas"]["FormLinkageDto"][];
      option?: {
        [key: string]: unknown;
      };
      /** @description FormCreate 规则安全子集，详见 docs/contracts/form.md */
      rule: {
        [key: string]: unknown;
      }[];
      /**
       * @description 安全表单契约版本
       * @enum {number}
       */
      schemaVersion: 1;
    };
    FormFieldDto: {
      business?: components["schemas"]["ReferenceConfig"];
      /** @enum {string} */
      codeCharset?: "upper_alnum" | "lower_slug" | "digits" | "unrestricted";
      columns?: components["schemas"]["DetailColumnDto"][];
      /** @enum {string} */
      component:
        | "input"
        | "inputNumber"
        | "switch"
        | "select"
        | "radio"
        | "checkbox"
        | "datePicker"
        | "attachments"
        | "detailTable"
        | "duration";
      duration?: components["schemas"]["DurationRule"];
      field: string;
      /** @description 保存时由编码规则生成，不接受用户填写 */
      generated?: boolean;
      multilingual: boolean;
      multiple: boolean;
      options: components["schemas"]["FormOptionDto"][];
      queryable: boolean;
      /**
       * @description 关联的业务资源
       * @enum {string}
       */
      reference?: "cms/content";
      required: boolean;
      title: string;
      /** @enum {string} */
      type: "string" | "number" | "boolean" | "array" | "date" | "duration";
      validation: components["schemas"]["FormValidationDto"];
      visible: boolean;
    };
    FormLinkageDto: {
      /** @enum {string} */
      action: "visible" | "required" | "options";
      /** @enum {string} */
      operator: "eq" | "ne" | "in";
      source: string;
      target: string;
      /** @description 与来源字段比较的标量，in 使用标量数组 */
      value: string | number | boolean | (string | number | boolean)[];
      /** @description 不匹配时应用的布尔值或静态选项数组 */
      whenFalse:
        | boolean
        | {
            label: string;
            value: string | number | boolean;
          }[];
      /** @description 匹配时应用的布尔值或静态选项数组 */
      whenTrue:
        | boolean
        | {
            label: string;
            value: string | number | boolean;
          }[];
    };
    FormOptionDto: {
      label: string;
      value: string | number | boolean;
    };
    FormSubmission: {
      /** @description 表单编码 */
      code?: string;
      /** @description 自动编号 */
      codes?: {
        [key: string]: string;
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 表单版本编号 */
      definitionId?: string;
      /** @description 字段名称 */
      fieldTitles?: {
        [key: string]: string;
      };
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 表单名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 表单版本 */
      revision?: number;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 填写内容 */
      values?: {
        [key: string]: unknown;
      };
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    FormSubmissionAddBody: {
      data: components["schemas"]["FormSubmissionAddData"];
    };
    FormSubmissionAddData: {
      /** @description 表单版本编号 */
      definitionId?: string;
      /** @description 填写内容 */
      values?: {
        [key: string]: unknown;
      };
    };
    FormSubmissionInfoBody: {
      /** @example 1 */
      id: string;
    };
    FormSubmissionPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["FormSubmissionPageEq"];
      /** @description 搜索框，模糊匹配：name、code */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["FormSubmissionPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    FormSubmissionPageEq: {
      /** @description 表单编码 */
      code?: string;
      /** @description 表单版本编号 */
      definitionId?: string;
      /** @description 表单版本 */
      revision?: number;
    };
    FormSubmissionPageResult: {
      list: components["schemas"]["FormSubmissionRow"][];
      page: number;
      size: number;
      total: number;
    };
    FormSubmissionPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    FormSubmissionRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 表单编码 */
      code?: string;
      /** @description 自动编号 */
      codes?: {
        [key: string]: string;
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 表单版本编号 */
      definitionId?: string;
      /** @description 字段名称 */
      fieldTitles?: {
        [key: string]: string;
      };
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 表单名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 表单版本 */
      revision?: number;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 填写内容 */
      values?: {
        [key: string]: unknown;
      };
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    FormValidationDto: {
      /** @enum {string} */
      format?: "email" | "url";
      max?: number;
      min?: number;
      precision?: number;
    };
    FormValidationResult: {
      definitionId: string;
      revision: number;
      /** @enum {boolean} */
      valid: true;
    };
    GrantablePermissionItem: {
      code: string;
      groups: string[];
      label: string;
    };
    GrantablePermissionList: {
      list: components["schemas"]["GrantablePermissionItem"][];
    };
    HandoverBody: {
      comment: string;
      id: string;
      targetId: string;
      version: number;
    };
    HistoryBody: {
      page?: number;
      /**
       * @description 资源（权限码前缀）
       * @example system:user
       */
      resource: string;
      size?: number;
    };
    HistoryInfoBody: {
      historyId: string;
      /**
       * @description 资源（权限码前缀）
       * @example system:user
       */
      resource: string;
    };
    HistoryQuery: {
      before?: string;
      id: string;
    };
    IdBody: {
      id: string;
    };
    ImportDownload: {
      workbookBase64: string;
    };
    ImportFile: {
      resource: string;
      workbookBase64: string;
    };
    ImportHistory: {
      list: components["schemas"]["ImportReceipt"][];
    };
    ImportPreview: {
      digest: string;
      headers: string[];
      invalid: number;
      issues: components["schemas"]["ImportProblem"][];
      report?: string;
      sample: string[][];
      total: number;
    };
    ImportProblem: {
      field: string;
      line: number;
      reason: string;
    };
    ImportReceipt: {
      failed: number;
      id: string;
      issues: components["schemas"]["ImportProblem"][];
      processed: number;
      state: string;
      total: number;
    };
    ImportReference: {
      id: string;
      resource: string;
    };
    ImportResource: {
      resource: string;
    };
    ImportSpecBody: {
      tables: string[];
    };
    ImportSubmit: {
      digest: string;
      resource: string;
      workbookBase64: string;
    };
    InspectFormBody: {
      designer: components["schemas"]["FormDesignerDto"];
    };
    InspectFormResult: {
      designer: components["schemas"]["FormDesignerDto"];
      fields: components["schemas"]["FormFieldDto"][];
    };
    InspectWorkflowBody: {
      businessType?: string;
      designer: components["schemas"]["WorkflowDesignerDto"];
      formDefinitionId?: string;
    };
    IntegrationAppInfoBody: {
      /** @example 1 */
      id: string;
    };
    IntegrationAppPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["IntegrationAppPageEq"];
      /** @description 搜索框，模糊匹配：corpId、agentId */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["IntegrationAppPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    IntegrationAppPageEq: {
      /** @description 启用 */
      enabled?: boolean;
      /** @description 挂载组织 */
      mountOrgId?: string;
      /** @description 平台 */
      platform?: string;
    };
    IntegrationAppPageResult: {
      list: components["schemas"]["IntegrationAppRow"][];
      page: number;
      size: number;
      total: number;
    };
    IntegrationAppPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    IntegrationAppRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 后台地址 */
      adminUrl?: string;
      /** @description 应用ID */
      agentId?: string;
      /** @description 企业ID */
      corpId?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 默认角色 */
      defaultRoleId?: Record<string, never> | null;
      /** @description 启用 */
      enabled?: boolean;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 挂载组织 */
      mountOrgId?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 平台 */
      platform?: string;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    IntegrationIdBody: {
      id: string;
    };
    IntegrationLoginBody: {
      code: string;
      state: string;
    };
    IntegrationLoginStartBody: {
      desktop: boolean;
      returnPath?: string;
    };
    IntegrationLoginStartResult: {
      state: string;
      url: string;
    };
    IntegrationSaveBody: {
      adminUrl: string;
      agentId: string;
      callbackToken?: string;
      corpId: string;
      defaultRoleId?: string | null;
      enabled: boolean;
      encodingAESKey?: string;
      id?: string;
      mountOrgId: string;
      secret?: string;
      version?: number;
    };
    IntegrationSavedResult: {
      id: string;
    };
    IntegrationSyncLogInfoBody: {
      /** @example 1 */
      id: string;
    };
    IntegrationSyncLogPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["IntegrationSyncLogPageEq"];
      /** @description 搜索框，模糊匹配：detail */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["IntegrationSyncLogPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    IntegrationSyncLogPageEq: {
      /** @description 应用编号 */
      appId?: string;
      /** @description 状态 */
      status?: string;
    };
    IntegrationSyncLogPageResult: {
      list: components["schemas"]["IntegrationSyncLogRow"][];
      page: number;
      size: number;
      total: number;
    };
    IntegrationSyncLogPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    IntegrationSyncLogRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 应用编号 */
      appId?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 说明 */
      detail?: string;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 处理部门数 */
      organizations?: number;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 状态 */
      status?: string;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 处理成员数 */
      users?: number;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    JobOption: {
      kind: string;
      minSeconds: number;
      parallel: boolean;
      title: string;
    };
    JobOptions: {
      items: components["schemas"]["JobOption"][];
    };
    LoginDto: {
      /** @description 用户看图输入的验证码，不区分大小写 */
      captchaCode?: string;
      /** @description 验证码编号（出题接口返回的 captchaId） */
      captchaId?: string;
      /** @description 动态码或本人一次性恢复码 */
      oneTimePassword?: string;
      /** Format: password */
      password: string;
      /**
       * @description 保持登录天数，省略时使用会话 Cookie
       * @enum {number}
       */
      rememberDays?: 1 | 7 | 30;
      /**
       * @description 不区分大小写，首尾空格忽略
       * @example admin
       */
      username: string;
    };
    LogoutDeliveriesResult: {
      list: components["schemas"]["DeliveryItem"][];
    };
    MaskRuleDto: {
      /** @enum {string} */
      code: "phone" | "email" | "idcard" | "last4" | "all";
      label: string;
    };
    McpApproverResult: {
      approverId: string;
      clientId: string;
    };
    McpConfigBody: {
      blocked: string[];
      confirmPermissions: string[];
      enabled: boolean;
    };
    McpConfigResult: {
      blocked: string[];
      confirmPermissions: string[];
      /** @description 默认需要确认的写操作权限，不含按请求数量判定的批量操作 */
      defaultConfirmPermissions: string[];
      deployed: boolean;
      enabled: boolean;
      permissions: string[];
      resources: string[];
      /** @description 已注册且进入 MCP 写操作确认流程的权限 */
      writePermissions: string[];
    };
    McpDecisionBody: {
      approve: boolean;
      id: string;
    };
    McpDelegationBody: {
      approverId: string;
      clientId: string;
      enabled?: boolean;
      permission?: string;
    };
    McpDelegationResult: {
      approvers: components["schemas"]["McpApproverResult"][];
      exemptions: components["schemas"]["McpExemptionResult"][];
    };
    McpEventInfoBody: {
      /** @example 1 */
      id: string;
    };
    McpEventPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["McpEventPageEq"];
      /** @description 搜索框，模糊匹配：event、clientId、resource、action */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["McpEventPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    McpEventPageEq: {
      /** @description 动作 */
      action?: string;
      /** @description 应用ID */
      clientId?: string;
      /** @description 事件 */
      event?: string;
      /** @description 操作编号 */
      operationId?: string | null;
      /** @description 资源 */
      resource?: string;
    };
    McpEventPageResult: {
      list: components["schemas"]["McpEventRow"][];
      page: number;
      size: number;
      total: number;
    };
    McpEventPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    McpEventRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 动作 */
      action?: string;
      /** @description 应用ID */
      clientId?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 事件 */
      event?: string;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 操作编号 */
      operationId?: string | null;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 资源 */
      resource?: string;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    McpExemptionResult: {
      clientId: string;
      enabled: boolean;
      orgId: string | null;
      permission: string;
      serviceUserId: string;
    };
    McpOperationList: {
      list: components["schemas"]["McpReceipt"][];
    };
    McpOperationListInfoBody: {
      /** @example 1 */
      id: string;
    };
    McpOperationListPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["McpOperationListPageEq"];
      /** @description 搜索框，模糊匹配：clientId、resource、action */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["McpOperationListPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    McpOperationListPageEq: {
      /** @description 动作 */
      action?: string;
      /** @description 应用ID */
      clientId?: string;
      /** @description 资源 */
      resource?: string;
    };
    McpOperationListPageResult: {
      list: components["schemas"]["McpOperationListRow"][];
      page: number;
      size: number;
      total: number;
    };
    McpOperationListPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt" | "expiresAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    McpOperationListRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 动作 */
      action?: string;
      /** @description 确认人 */
      approverId?: string | null;
      /** @description 应用ID */
      clientId?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /**
       * Format: date-time
       * @description 确认截止时间
       */
      expiresAt?: string;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 发起人 */
      ownerId?: string;
      /** @description 资源 */
      resource?: string;
      /**
       * @description 状态
       * @enum {string}
       */
      status?: "pending" | "succeeded" | "rejected" | "expired" | "invalid";
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    McpOperationResult: {
      action: string;
      applicationName: string;
      approverId: string | null;
      clientId: string;
      confirmUrl?: string;
      expiresAt: string;
      operationId: string;
      orgId: string | null;
      ownerId: string;
      parameters: Record<string, never>;
      permission: string;
      resource: string;
      result?: Record<string, never> | null;
      status: string;
      summary: string;
      targets: Record<string, never>[];
    };
    McpReceipt: {
      confirmUrl?: string;
      operationId: string;
      result?: Record<string, never> | null;
      status: string;
    };
    McpSaved: {
      id: string;
    };
    MemberAccountInfoBody: {
      /** @example 1 */
      id: string;
    };
    MemberAccountPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["MemberAccountPageEq"];
      /** @description 搜索框，模糊匹配：nickname、source */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["MemberAccountPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    MemberAccountPageEq: {
      /** @description 状态 */
      enabled?: boolean;
      /** @description 注册入口 */
      source?: string;
      /** @description 微信绑定 */
      wechat?: boolean;
    };
    MemberAccountPageResult: {
      list: components["schemas"]["MemberAccountRow"][];
      page: number;
      size: number;
      total: number;
    };
    MemberAccountPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    MemberAccountRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 状态 */
      enabled?: boolean;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /**
       * Format: date-time
       * @description 最近登录
       */
      lastLogin?: string;
      /** @description 语言 */
      locale?: string;
      /** @description 昵称 */
      nickname?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 手机号 */
      phoneMask?: string;
      /** @description 注册入口 */
      source?: string;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
      /** @description 微信绑定 */
      wechat?: boolean;
    };
    MemberClientInfoBody: {
      /** @example 1 */
      id: string;
    };
    MemberClientPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["MemberClientPageEq"];
      /** @description 搜索框，模糊匹配：code、name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["MemberClientPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    MemberClientPageEq: {
      /** @description 客户端 */
      channel?: string;
      /** @description 状态 */
      enabled?: boolean;
    };
    MemberClientPageResult: {
      list: components["schemas"]["MemberClientRow"][];
      page: number;
      size: number;
      total: number;
    };
    MemberClientPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    MemberClientRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 微信应用 */
      appId?: string;
      /** @description 客户端 */
      channel?: string;
      /** @description 入口编码 */
      code?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 状态 */
      enabled?: boolean;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 入口名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 网站来源 */
      origin?: string;
      /** @description 允许注册 */
      signup?: boolean;
      /** @description 站点 */
      siteId?: Record<string, never>;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    MemberDevice: {
      channel: string;
      client: string;
      sessionId: string;
      since: string;
    };
    MemberOverview: {
      bindings: string[];
      devices: components["schemas"]["MemberDevice"][];
    };
    MemberState: {
      enabled: boolean;
      id: string;
      version: number;
    };
    MenuItemDto: {
      children?: components["schemas"]["MenuItemDto"][];
      /** @description 前端页面相对路径，只认本地白名单 */
      component?: string | null;
      hidden?: boolean;
      icon: string | null;
      id: string;
      keepAlive?: boolean;
      path: string;
      permission?: string | null;
      rank: number;
      /** @description 后台配置的显示名 */
      title: string;
      /** @enum {string} */
      type: "directory" | "page";
    };
    MenuResult: {
      /** @description 授权版本，只用来判断权限变了没有 */
      authVersion: number;
      /** @description 菜单树，不含按钮 */
      menus: components["schemas"]["MenuItemDto"][];
      /** @description 当前组织下的权限码，明确列表，没有通配符 */
      permissions: string[];
    };
    MineSubmissionBody: {
      definitionId: string;
      /** @default  */
      keyword: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
    };
    MineSubmissionResult: {
      list: components["schemas"]["FormSubmission"][];
      total: number;
    };
    ModuleApply: {
      digest: string;
      source: string;
      /** @enum {string} */
      state: "enabled" | "disabled" | "archived";
    };
    ModuleImpact: {
      affected: string[];
      applied: boolean;
      blockedAdded: string[];
      blockedRemoved: string[];
      changed: boolean;
      dictionaries: string[];
      digest: string;
      permissions: string[];
    };
    ModuleSpec: {
      businessName: string;
      children?: components["schemas"]["SpecChild"][];
      fields: components["schemas"]["SpecField"][];
      moduleName: string;
      options?: components["schemas"]["SpecOptions"];
      permissionPrefix: string;
      tableName: string;
      /** @enum {string} */
      template: "single" | "tree" | "masterDetail";
      title: string;
      tree?: components["schemas"]["SpecTree"];
      /** @enum {number} */
      version: 1;
    };
    ModuleTarget: {
      source: string;
      /** @enum {string} */
      state: "enabled" | "disabled" | "archived";
    };
    NotifyMessageInfoBody: {
      /** @example 1 */
      id: string;
    };
    NotifyMessagePageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["NotifyMessagePageEq"];
      /** @description 搜索框，模糊匹配：title */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["NotifyMessagePageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    NotifyMessagePageEq: {
      /** @description 通知类型 */
      event?: string;
      /** @description 业务编号 */
      instanceId?: string;
      /**
       * Format: date-time
       * @description 阅读时间
       */
      readAt?: string | null;
    };
    NotifyMessagePageResult: {
      list: components["schemas"]["NotifyMessageRow"][];
      page: number;
      size: number;
      total: number;
    };
    NotifyMessagePageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    NotifyMessageRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 通知类型 */
      event?: string;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 业务编号 */
      instanceId?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /**
       * Format: date-time
       * @description 阅读时间
       */
      readAt?: string | null;
      /** @description 关联待办 */
      taskId?: string | null;
      /** @description 消息 */
      title?: string;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    NotifyReadAllResult: {
      /** @description 本次标为已读的消息数 */
      count: number;
    };
    NotifyReadBody: {
      /** @description 本人消息编号 */
      id: string;
    };
    NotifyReadResult: {
      id: string;
    };
    NotifyUnreadResult: {
      count: number;
    };
    OauthClientDeleteBody: {
      ids: string[];
    };
    OauthClientDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    OauthClientInfoBody: {
      /** @example 1 */
      id: string;
    };
    OauthClientPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["OauthClientPageEq"];
      /** @description 搜索框，模糊匹配：name、clientId */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["OauthClientPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    OauthClientPageEq: {
      /** @description 认证方式 */
      authMethod?: string;
      /** @description 应用ID */
      clientId?: string;
      /** @description 启用 */
      enabled?: boolean;
      /** @description 服务组织 */
      serviceOrgId?: string | null;
    };
    OauthClientPageResult: {
      list: components["schemas"]["OauthClientRow"][];
      page: number;
      size: number;
      total: number;
    };
    OauthClientPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    OauthClientRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 认证方式 */
      authMethod?: string;
      /** @description 应用ID */
      clientId?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 启用 */
      enabled?: boolean;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 客户端公钥集 */
      jwks?: Record<string, never> | null;
      /** @description 应用名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 回调地址 */
      redirectUris?: string[];
      /** @description 允许scope */
      scopes?: string[];
      /** @description 服务组织 */
      serviceOrgId?: string | null;
      /** @description 服务账号 */
      serviceUserId?: Record<string, never> | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    OAuthClientSaveBody: {
      /** @enum {string} */
      authMethod: "none" | "client_secret_basic" | "private_key_jwt";
      enabled: boolean;
      id?: string;
      jwks?: Record<string, never>;
      name: string;
      redirectUris: string[];
      scopes: string[];
      secret?: string;
      serviceOrgId?: string | null;
      serviceUserId?: string | null;
      version?: number;
    };
    OAuthConsentBody: {
      approve: boolean;
      scopes: string[];
      uid: string;
    };
    OAuthConsentResult: {
      redirectTo: string;
    };
    OauthEventInfoBody: {
      /** @example 1 */
      id: string;
    };
    OauthEventPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["OauthEventPageEq"];
      /** @description 搜索框，模糊匹配：action、clientId、grantId */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["OauthEventPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    OauthEventPageEq: {
      /** @description 事件 */
      action?: string;
      /** @description 应用ID */
      clientId?: string;
      /** @description 授权ID */
      grantId?: string | null;
    };
    OauthEventPageResult: {
      list: components["schemas"]["OauthEventRow"][];
      page: number;
      size: number;
      total: number;
    };
    OauthEventPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    OauthEventRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 事件 */
      action?: string;
      /** @description 应用ID */
      clientId?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 授权ID */
      grantId?: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    OauthGrantInfoBody: {
      /** @example 1 */
      id: string;
    };
    OauthGrantPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["OauthGrantPageEq"];
      /** @description 搜索框，模糊匹配：clientId、grantId、audience */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["OauthGrantPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    OauthGrantPageEq: {
      /** @description 有效 */
      active?: boolean;
      /** @description 使用对象 */
      audience?: string;
      /** @description 应用ID */
      clientId?: string;
    };
    OauthGrantPageResult: {
      list: components["schemas"]["OauthGrantRow"][];
      page: number;
      size: number;
      total: number;
    };
    OauthGrantPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    OauthGrantRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 有效 */
      active?: boolean;
      /** @description 使用对象 */
      audience?: string;
      /** @description 应用ID */
      clientId?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 授权ID */
      grantId?: string;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 授权scope */
      scopes?: string[];
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    OAuthIdBody: {
      id: string;
    };
    OAuthIntegrationResult: {
      clientId: string;
      enabled: boolean;
      id: string;
      name: string;
      orgId: string;
      roleIds: string[];
      scopes: string[];
      version: number;
    };
    OAuthIntegrationSaveBody: {
      enabled: boolean;
      id?: string;
      name: string;
      orgId: string;
      roleIds: string[];
      secret?: string;
      version?: number;
    };
    OAuthInteractionResult: {
      clientName: string;
      orgId: string;
      scopes: string[];
      sso: boolean;
      tenantName: string;
      uid: string;
    };
    OAuthMyGrant: {
      active: boolean;
      audience: string;
      clientId: string;
      id: string;
      orgId: string;
      scopes: string[];
    };
    OAuthMyGrantsResult: {
      list: components["schemas"]["OAuthMyGrant"][];
    };
    OAuthSavedResult: {
      id: string;
    };
    OAuthScopeItem: {
      code: string;
      permissions: string[];
    };
    OAuthScopesResult: {
      list: components["schemas"]["OAuthScopeItem"][];
    };
    OAuthServiceAccountBody: {
      name: string;
      orgId: string;
    };
    OAuthSignOutResult: {
      revoked: number;
    };
    OAuthStatusResult: {
      cimdEnabled: boolean;
      dcrEnabled: boolean;
      enabled: boolean;
      issuer: string;
    };
    OrderReviewBody: {
      definitionId: string;
      id: string;
      version: number;
    };
    OrderReviewPlan: {
      definitionId: string | null;
      name: string | null;
      revision: number | null;
    };
    OrderReviewReceipt: {
      instanceId: string;
    };
    OrderTestAddBody: {
      data: components["schemas"]["OrderTestAddData"];
    };
    OrderTestAddData: {
      /** @description 数量 */
      qty?: number | null;
      /** @description 当前状态 */
      state?: string | null;
      /** @description 单价最多 12 位整数、2 位小数 */
      unitPrice?: (string | number) | null;
    };
    OrderTestDeleteBody: {
      ids: string[];
    };
    OrderTestDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    OrderTestExportBody: {
      /** @description 当前可见列，按传入顺序导出；仍按服务端字段权限裁剪 */
      columns?: string[];
      /** @description 按等于筛选 */
      eq?: components["schemas"]["OrderTestPageEq"];
      /**
       * @default csv
       * @enum {string}
       */
      format: "csv" | "xlsx";
      /** @description 搜索框，模糊匹配：orderNo */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["OrderTestPageSort"][];
      /**
       * @description 浏览器 IANA 时区；省略时使用服务器本地时区
       * @example Asia/Shanghai
       */
      timeZone?: string;
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    OrderTestInfoBody: {
      /** @example 1 */
      id: string;
    };
    OrderTestPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["OrderTestPageEq"];
      /** @description 搜索框，模糊匹配：orderNo */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["OrderTestPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    OrderTestPageEq: {
      /** @description 数量 */
      qty?: number | null;
      /** @description 当前状态 */
      state?: string | null;
      /** @description 单价最多 12 位整数、2 位小数 */
      unitPrice?: (string | number) | null;
    };
    OrderTestPageResult: {
      list: components["schemas"]["OrderTestRow"][];
      page: number;
      size: number;
      total: number;
    };
    OrderTestPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field:
        | "id"
        | "createdAt"
        | "updatedAt"
        | "orderNo"
        | "unitPrice"
        | "qty"
        | "state";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    OrderTestRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 最近审批 */
      approvalId?: string | null;
      /** @description 审批状态 */
      approvalStatus?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 订单编码 */
      orderNo?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 数量 */
      qty?: number | null;
      /** @description 当前状态 */
      state?: string | null;
      /** @description 单价 */
      unitPrice?: string | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    OrderTestUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["OrderTestUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    OrderTestUpdateData: {
      /** @description 数量 */
      qty?: number | null;
      /** @description 当前状态 */
      state?: string | null;
      /** @description 单价最多 12 位整数、2 位小数 */
      unitPrice?: (string | number) | null;
    };
    OrgOption: {
      id: string;
      name: string;
      /** @description 从根到自己的名称 */
      path: string[];
    };
    PackageMenuItem: {
      children: components["schemas"]["PackageMenuItem"][];
      id: string;
      parentId: string | null;
      permission: string | null;
      title: string;
      /** @enum {string} */
      type: "directory" | "page" | "button";
    };
    PageConfigCatalogDto: {
      menus: components["schemas"]["PageConfigMenuNodeDto"][];
    };
    PageConfigMenuNodeDto: {
      children?: components["schemas"]["PageConfigMenuNodeDto"][];
      id: string;
      /** @description 页面对应的 CRUD 资源 */
      resource?: string;
      /** @description 当前角色能否读取该资源的页面描述 */
      selectable?: boolean;
      title: string;
    };
    PermissionItem: {
      code: string;
      /** @enum {string} */
      risk: "normal" | "high";
    };
    PermissionList: {
      list: components["schemas"]["PermissionItem"][];
    };
    PlanBody: {
      plan: {
        [key: string]: unknown;
      };
      policy?: {
        [key: string]: unknown;
      };
    };
    PlanDetail: {
      enabled: boolean;
      id: string;
      kind: string;
      /** @enum {string} */
      missed: "skip" | "once";
      name: string;
      notify: boolean;
      /** @enum {string} */
      overlap: "skip" | "parallel";
      retries: number;
      retryDelay: number;
      rule: components["schemas"]["ScheduleRule"];
      timeout: number;
      version: number;
    };
    PlanInput: {
      enabled: boolean;
      id?: string;
      kind: string;
      /** @enum {string} */
      missed: "skip" | "once";
      name: string;
      notify: boolean;
      /** @enum {string} */
      overlap: "skip" | "parallel";
      retries: number;
      retryDelay: number;
      rule: components["schemas"]["ScheduleRule"];
      timeout: number;
      version?: number;
    };
    PlanRef: {
      id: string;
      version: number;
    };
    PlanResult: {
      conditional: string[];
      rollback: string[];
      waves: string[];
    };
    PlatformPackageAddBody: {
      data: components["schemas"]["PlatformPackageAddData"];
    };
    PlatformPackageAddData: {
      /** @description 套餐编码 */
      code: string;
      /** @description 启用 */
      enabled?: boolean;
      /** @description 可用菜单 */
      menuIds?: string[];
      /** @description 套餐名称 */
      name: string;
      /** @description 配额 */
      quotas?: components["schemas"]["TenantQuotas"];
      /** @description 备注 */
      remark?: Record<string, never> | null;
    };
    PlatformPackageDeleteBody: {
      ids: string[];
    };
    PlatformPackageDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    PlatformPackageExportBody: {
      /** @description 当前可见列，按传入顺序导出；仍按服务端字段权限裁剪 */
      columns?: string[];
      /** @description 按等于筛选 */
      eq?: components["schemas"]["PlatformPackagePageEq"];
      /**
       * @default csv
       * @enum {string}
       */
      format: "csv" | "xlsx";
      /** @description 搜索框，模糊匹配：code、name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["PlatformPackagePageSort"][];
      /**
       * @description 浏览器 IANA 时区；省略时使用服务器本地时区
       * @example Asia/Shanghai
       */
      timeZone?: string;
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    PlatformPackageInfoBody: {
      /** @example 1 */
      id: string;
    };
    PlatformPackagePageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["PlatformPackagePageEq"];
      /** @description 搜索框，模糊匹配：code、name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["PlatformPackagePageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    PlatformPackagePageEq: {
      /** @description 启用 */
      enabled?: boolean;
    };
    PlatformPackagePageResult: {
      list: components["schemas"]["PlatformPackageRow"][];
      page: number;
      size: number;
      total: number;
    };
    PlatformPackagePageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    PlatformPackageRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 套餐编码 */
      code?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 启用 */
      enabled?: boolean;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 可用菜单 */
      menuIds?: string[];
      /** @description 套餐名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 配额 */
      quotas?: components["schemas"]["TenantQuotas"];
      /** @description 备注 */
      remark?: Record<string, never> | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    PlatformPackageUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["PlatformPackageUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    PlatformPackageUpdateData: {
      /** @description 启用 */
      enabled?: boolean;
      /** @description 可用菜单 */
      menuIds?: string[];
      /** @description 套餐名称 */
      name?: string;
      /** @description 配额 */
      quotas?: components["schemas"]["TenantQuotas"];
      /** @description 备注 */
      remark?: Record<string, never> | null;
    };
    PlatformTenantDeleteBody: {
      ids: string[];
    };
    PlatformTenantDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    PlatformTenantExportBody: {
      /** @description 当前可见列，按传入顺序导出；仍按服务端字段权限裁剪 */
      columns?: string[];
      /** @description 按等于筛选 */
      eq?: components["schemas"]["PlatformTenantPageEq"];
      /**
       * @default csv
       * @enum {string}
       */
      format: "csv" | "xlsx";
      /** @description 搜索框，模糊匹配：code、name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["PlatformTenantPageSort"][];
      /**
       * @description 浏览器 IANA 时区；省略时使用服务器本地时区
       * @example Asia/Shanghai
       */
      timeZone?: string;
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    PlatformTenantInfoBody: {
      /** @example 1 */
      id: string;
    };
    PlatformTenantPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["PlatformTenantPageEq"];
      /** @description 搜索框，模糊匹配：code、name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["PlatformTenantPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    PlatformTenantPageEq: {
      /** @description 租户编码 */
      code?: string;
      /** @description 启用 */
      enabled?: boolean;
      /** @description 套餐 */
      packageId?: string;
    };
    PlatformTenantPageResult: {
      list: components["schemas"]["PlatformTenantRow"][];
      page: number;
      size: number;
      total: number;
    };
    PlatformTenantPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    PlatformTenantRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 租户编码 */
      code?: string;
      /** @description 联系人 */
      contactName?: Record<string, never> | null;
      /** @description 联系电话 */
      contactPhone?: Record<string, never> | null;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 绑定域名 */
      domains?: string[];
      /** @description 启用 */
      enabled?: boolean;
      /**
       * Format: date-time
       * @description 到期时间
       */
      expiresAt?: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 租户名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 套餐 */
      packageId?: string;
      /** @description 备注 */
      remark?: Record<string, never> | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    PlatformTenantUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["PlatformTenantUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    PlatformTenantUpdateData: {
      /** @description 联系人 */
      contactName?: Record<string, never> | null;
      /** @description 联系电话 */
      contactPhone?: Record<string, never> | null;
      /** @description 绑定域名 */
      domains?: string[];
      /** @description 启用 */
      enabled?: boolean;
      /**
       * Format: date-time
       * @description 到期时间
       */
      expiresAt?: string | null;
      /** @description 租户名称 */
      name?: string;
      /** @description 套餐 */
      packageId?: string;
      /** @description 备注 */
      remark?: Record<string, never> | null;
    };
    PluginSummary: {
      blocked: string[];
      declaration?: string;
      dictionaries: string[];
      id: string;
      missing: string[];
      optional: string[];
      path: string;
      permissions: string[];
      requires: string[];
      source?: string;
      /** @enum {string} */
      state:
        | "discovered"
        | "enabled"
        | "disabled"
        | "degraded"
        | "manual"
        | "archived"
        | "incomplete"
        | "stale";
      title: string;
    };
    PreferenceKeyDto: {
      /**
       * @description 小写字母开头，最多 100 字
       * @example query:system:user
       */
      key: string;
    };
    PreferenceResult: {
      key: string;
      /** @description 没有保存过时是 null */
      value?: Record<string, never>;
    };
    ProfileResult: {
      currentOrg: components["schemas"]["OrgOption"] | null;
      /** @example zh-CN */
      locale: string;
      /** @description 有角色的组织，可以切换 */
      orgs: components["schemas"]["OrgOption"][];
      /** @description 当前组织下有效的超级管理员身份 */
      superAdmin: boolean;
      tenant: components["schemas"]["ProfileTenant"];
      user: components["schemas"]["ProfileUser"];
    };
    ProfileTenant: {
      /** @description 租户编码，登录时填写 */
      code: string;
      /** @description 租户编号（平台为 0） */
      id: string;
      name: string;
      /** @description 是不是平台（管理所有租户） */
      platform: boolean;
    };
    ProfileUser: {
      avatar: string | null;
      id: string;
      nickname: string;
      username: string;
    };
    PublishWorkflowBody: {
      id: string;
      version: number;
    };
    PurchasingSupplierAddBody: {
      data: components["schemas"]["PurchasingSupplierAddData"];
    };
    PurchasingSupplierAddData: {
      /** @description 联系电话 */
      contactPhone?: string | null;
      /** @description 启用 */
      enabled?: boolean;
      /** @description 供应商名称 */
      name: string;
    };
    PurchasingSupplierDeleteBody: {
      ids: string[];
    };
    PurchasingSupplierDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    PurchasingSupplierInfoBody: {
      /** @example 1 */
      id: string;
    };
    PurchasingSupplierPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["PurchasingSupplierPageEq"];
      /** @description 搜索框，模糊匹配：name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["PurchasingSupplierPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    PurchasingSupplierPageEq: {
      /** @description 启用 */
      enabled?: boolean;
    };
    PurchasingSupplierPageResult: {
      list: components["schemas"]["PurchasingSupplierRow"][];
      page: number;
      size: number;
      total: number;
    };
    PurchasingSupplierPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt" | "name" | "enabled";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    PurchasingSupplierRecycleActionBody: {
      items: components["schemas"]["PurchasingSupplierRecycleItem"][];
    };
    PurchasingSupplierRecycleItem: {
      /** @example 1 */
      id: string;
      /** @description 回收站列表里读到的版本号，原样带回 */
      version: number;
    };
    PurchasingSupplierRecyclePageBody: {
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
    };
    PurchasingSupplierRecyclePageResult: {
      list: components["schemas"]["PurchasingSupplierRecycleRow"][];
      page: number;
      size: number;
      total: number;
    };
    PurchasingSupplierRecycleRow: {
      /** @description 最近审批 */
      approvalId?: string | null;
      /** @description 审批状态 */
      approvalStatus?: string;
      /** @description 联系电话 */
      contactPhone?: string | null;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /**
       * Format: date-time
       * @description 删除时间
       */
      deletedAt: string;
      /** @description 启用 */
      enabled?: boolean;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 供应商名称 */
      name: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    PurchasingSupplierRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 最近审批 */
      approvalId?: string | null;
      /** @description 审批状态 */
      approvalStatus?: string;
      /** @description 联系电话 */
      contactPhone?: string | null;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 启用 */
      enabled?: boolean;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 供应商名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    PurchasingSupplierUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["PurchasingSupplierUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    PurchasingSupplierUpdateData: {
      /** @description 联系电话 */
      contactPhone?: string | null;
      /** @description 启用 */
      enabled?: boolean;
      /** @description 供应商名称 */
      name?: string;
    };
    PushAccepted: {
      accepted: boolean;
    };
    QueryConditionDto: {
      /** @description 可筛选字段（页面描述 query[].field） */
      field: string;
      /** @enum {string} */
      op:
        | "eq"
        | "ne"
        | "gt"
        | "gte"
        | "lt"
        | "lte"
        | "in"
        | "notIn"
        | "contains"
        | "startsWith"
        | "between"
        | "isNull"
        | "notNull";
      /** @description 值：eq…lte 是简单值；in / notIn 是数组；between 是 [下限, 上限]；isNull / notNull 不要 */
      value?: Record<string, never>;
    };
    QueryGroupDto: {
      items: (
        | components["schemas"]["QueryConditionDto"]
        | components["schemas"]["QueryGroupDto"]
      )[];
      /** @enum {string} */
      op: "and" | "or";
    };
    QueuePage: {
      administrator: boolean;
      after?: string;
      rows: components["schemas"]["QueueTask"][];
    };
    QueueQuery: {
      after?: string;
      /** @enum {string} */
      kind?: "claim" | "exceptions" | "handover";
    };
    QueueResult: {
      taskId: string;
    };
    QueueStats: {
      failed: number;
      queued: number;
      running: number;
      skipped: number;
      succeeded: number;
    };
    QueueTask: {
      assignee?: string;
      createdAt: string;
      id: string;
      name: string;
      /** @enum {string} */
      state: "open" | "vacant" | "inactive" | "assigned" | "moved";
      version: number;
    };
    RealtimeConfig: {
      approvals: boolean;
      enabled: boolean;
      heartbeat: number;
      messages: boolean;
      reconnect: boolean;
      tasks: boolean;
      version: number;
    };
    RealtimeStatus: {
      connections: number;
      running: boolean;
      subscribed: boolean;
    };
    RecoveryBatch: {
      recoveryCodes: string[];
    };
    ReferenceColumn: {
      key: string;
      label: string;
      live: boolean;
    };
    ReferenceConfig: {
      fields: string[];
      source: string;
    };
    ReferenceRead: {
      fields: string[];
      source: string;
      value: string;
    };
    ReferenceResult: {
      list: components["schemas"]["ReferenceRow"][];
      size: number;
      total: number;
    };
    ReferenceRow: {
      cells: {
        [key: string]: string;
      };
      changed: boolean;
      value: string;
    };
    ReferenceSearch: {
      fields: string[];
      keyword?: string;
      page?: number;
      source: string;
    };
    ReferenceSource: {
      columns: components["schemas"]["ReferenceColumn"][];
      label: string;
      source: string;
    };
    ReferenceSources: {
      list: components["schemas"]["ReferenceSource"][];
    };
    RegistryBody: {
      digest: string;
    };
    ResetSystemPassword: {
      id: string;
      password: string;
      version: number;
    };
    RestoreBody: {
      historyId: string;
      /**
       * @description 资源（权限码前缀）
       * @example system:user
       */
      resource: string;
      version: number;
    };
    ResubmitWorkflowBody: {
      comment?: string;
      id: string;
      selections?: {
        [key: string]: string[];
      };
      values?: {
        [key: string]: unknown;
      };
      version: number;
    };
    ReviseFormBody: {
      /** @description 当前最新业务修订号，修订后加1 */
      baseRevision: number;
      data: components["schemas"]["FormDefinitionInput"];
      /** @description 作为修订来源的固定表单版本编号 */
      definitionId: string;
    };
    ReviseWorkflowBody: {
      baseRevision: number;
      data: components["schemas"]["WorkflowDefinitionInput"];
      definitionId: string;
    };
    RevokeDevice: {
      id: string;
      sessionId: string;
    };
    RewindWorkflowBody: {
      attachmentIds?: string[];
      comment?: string;
      id: string;
      /** @description 打开详情时的实例版本，id 和 version 对应本人任务 */
      instanceVersion: number;
      version: number;
    };
    RuntimeSnapshot: {
      database: boolean;
      elapsedMs: number;
      heapTotalBytes: number;
      heapUsedBytes: number;
      redis: boolean;
      rssBytes: number;
      sampledAt: string;
      uptimeSeconds: number;
    };
    SaveBody: {
      /** @description 生成配置（契约 codegen.md 第 2 节） */
      config: Record<string, never>;
      /** @description 不带是新建 */
      id?: string;
      /** @description 修改时带读到的版本 */
      version?: number;
    };
    SaveFieldConfigurations: {
      changes: components["schemas"]["FieldConfigurationChange"][];
    };
    SavePreferenceDto: {
      /**
       * @description 小写字母开头，最多 100 字
       * @example query:system:user
       */
      key: string;
      /** @description 任意 JSON，最多 64KB（常用查询就是 query.md 的 where 加名字） */
      value: Record<string, never>;
    };
    SaveRoleFieldConfigurations: {
      changes: components["schemas"]["FieldConfigurationChange"][];
      roleId: string;
    };
    SaveSpecBody: {
      id?: string;
      spec: components["schemas"]["ModuleSpec"];
      version?: number;
    };
    SchedulePreview: {
      dates: string[];
      summary: string;
    };
    ScheduleRule: {
      afterFinish: boolean;
      clamp: boolean;
      cron: string;
      /** @description 0 表示月末 */
      dates: number[];
      end?: string;
      limit?: number;
      /** @enum {string} */
      mode: "once" | "interval" | "daily" | "weekly" | "monthly" | "cron";
      ordinal: number;
      /** @description 指定时区的本地起点 */
      start: string;
      step: number;
      times: string[];
      /** @enum {string} */
      unit: "second" | "minute" | "hour" | "day";
      weekdays: number[];
      zone: string;
    };
    SetFormVersionArchivedBody: {
      archived: boolean;
      id: string;
      /** @description 明确归档唯一可用的最新版，不回退到旧版本 */
      retireCurrent?: boolean;
      version: number;
    };
    SocialAppsResult: {
      list: components["schemas"]["SocialAppView"][];
    };
    SocialAppView: {
      bindCallback: string;
      callback: string;
      clientId: string;
      companyId: string;
      enabled: boolean;
      origin: string;
      /** @enum {string} */
      platform: "wecom" | "dingtalk" | "feishu";
      version: number;
    };
    SocialBindingsResult: {
      list: components["schemas"]["SocialBindingView"][];
    };
    SocialBindingView: {
      directoryManaged: boolean;
      enabled: boolean;
      linked: boolean;
      /** @enum {string} */
      platform: "wecom" | "dingtalk" | "feishu";
    };
    SocialConfigBody: {
      clientId: string;
      companyId: string;
      enabled: boolean;
      origin: string;
      /** @enum {string} */
      platform: "wecom" | "dingtalk" | "feishu";
      secret?: string;
      version?: number;
    };
    SocialExchangeBody: {
      code: string;
      /** @enum {string} */
      platform: "wecom" | "dingtalk" | "feishu";
      state: string;
    };
    SocialOptionsResult: {
      legacyWecom: boolean;
      platforms: ("wecom" | "dingtalk" | "feishu")[];
    };
    SocialPlatformBody: {
      /** @enum {string} */
      platform: "wecom" | "dingtalk" | "feishu";
    };
    SocialSavedResult: {
      ok: boolean;
    };
    SocialStartBody: {
      embedded?: boolean;
      /** @enum {string} */
      platform: "wecom" | "dingtalk" | "feishu";
    };
    SocialStartResult: {
      url: string;
    };
    SocketTicket: {
      approvals: boolean;
      connectionId: string;
      messages: boolean;
      reconnect: boolean;
      ticket: string;
    };
    SpecBody: {
      spec: components["schemas"]["ModuleSpec"];
    };
    SpecChild: {
      fields: components["schemas"]["SpecField"][];
      /** @description 由框架维护的外键属性，不得同时出现在 fields 中 */
      foreignKey: string;
      tableName: string;
      title: string;
    };
    SpecError: {
      message: string;
      path: string;
    };
    SpecField: {
      /**
       * @description 自动编码字段字符集，保存时生成
       * @enum {string}
       */
      codeCharset?: "upper_alnum" | "lower_slug" | "digits" | "unrestricted";
      column: string;
      comment?: string;
      defaultValue?: (string | number | boolean) | null;
      dictCode?: string;
      fieldPerm?: components["schemas"]["SpecFieldPerm"];
      label: string;
      length?: number;
      nullable?: boolean;
      precision?: number;
      property: string;
      scale?: number;
      /** @enum {string} */
      type:
        | "string"
        | "text"
        | "int"
        | "decimal"
        | "money"
        | "date"
        | "datetime"
        | "boolean"
        | "json"
        | "dictionary"
        | "reference"
        | "image"
        | "file";
      unique?: boolean;
    };
    SpecFieldPerm: {
      /** @enum {string} */
      default: "editable" | "readonly" | "masked" | "hidden";
      /** @enum {string} */
      mask?: "phone" | "email" | "idcard" | "last4" | "all";
    };
    SpecFieldType: {
      component: string;
      databaseType: string;
      defaultLength?: number;
      label: string;
      options: string[];
      precision?: number;
      scale?: number;
      type: string;
    };
    SpecFile: {
      /** @enum {string} */
      action: "create" | "overwrite" | "unchanged" | "skip-modified";
      content: string;
      diff: string;
      key: string;
      path: string;
      previous: string;
      /** @enum {string} */
      project: "server" | "admin";
    };
    SpecImportResult: {
      errors: components["schemas"]["SpecError"][];
      spec: components["schemas"]["ModuleSpec"];
    };
    SpecOptions: {
      /** @enum {string} */
      deleteMode?: "soft" | "hard";
      exportEnabled?: boolean;
      importDetails?: string[];
      importFields?: string[];
      reviewFields?: string[];
      reviewLines?: components["schemas"]["SpecReviewLines"];
      scopeEnabled?: boolean;
    };
    SpecPreviewResult: {
      files: components["schemas"]["SpecFile"][];
      fingerprint: string;
      manualSteps: string[];
      note: string;
      spec: components["schemas"]["ModuleSpec"];
      sql: string[];
      token: string;
    };
    SpecRecord: {
      error?: string;
      id: string;
      label: string;
      name: string;
      spec?: components["schemas"]["ModuleSpec"];
      /** @enum {string} */
      status: "notGenerated" | "generated" | "modified" | "invalid";
      updatedAt: string;
      version: number;
    };
    SpecReviewLines: {
      fields: string[];
      quantity?: string;
      unitPrice?: string;
    };
    SpecSaveResult: {
      id: string;
    };
    SpecTable: {
      comment: string;
      fieldCount: number;
      table: string;
    };
    SpecTree: {
      nameField: string;
      parentField: string;
      sortField?: string;
    };
    SpecValidationResult: {
      errors: components["schemas"]["SpecError"][];
      valid: boolean;
    };
    SpecWriteFailure: {
      message: string;
      path: string;
    };
    SpecWriteResult: {
      failed: components["schemas"]["SpecWriteFailure"][];
      manualSteps: string[];
      recovery: string;
      skipped: string[];
      written: string[];
    };
    StartWorkflowBody: {
      /** @description 已发布的固定流程版本编号 */
      definitionId: string;
      /** @description 自选节点标识到成员编号数组 */
      selections?: {
        [key: string]: string[];
      };
      /** @description 本人已保存的正式表单提交记录，不重复创建填写数据 */
      submissionId: string;
    };
    StorageInfo: {
      bucket: string;
      encryptionReady: boolean;
      /** @enum {string} */
      provider: "local" | "cos" | "oss" | "s3";
      region: string;
      revision: number;
    };
    StorageSaveBody: {
      bucket?: string;
      /** @enum {string} */
      provider: "local" | "cos" | "oss" | "s3";
      region?: string;
      revision: number;
      secretId?: string;
      secretKey?: string;
    };
    SubmissionHistory: {
      list: components["schemas"]["SubmissionSummary"][];
      more: boolean;
    };
    SubmissionHistoryBody: {
      /** @description 上一页末尾的实例编号 */
      before?: string;
      /** @description 已获授权的流程实例编号 */
      id: string;
    };
    SubmissionSummary: {
      /** Format: date-time */
      createdAt: string;
      id: string;
      status: string;
    };
    SwitchOrgDto: {
      /** @description 要切换到的组织编号 */
      orgId: string;
    };
    SystemCodeRuleAddBody: {
      data: components["schemas"]["SystemCodeRuleAddData"];
    };
    SystemCodeRuleAddData: {
      /** @description 规则编码 */
      code: string;
      /** @description 说明 */
      description?: string;
      /** @description 规则名称 */
      name: string;
      /**
       * @description 重置周期
       * @enum {string}
       */
      resetPeriod: "never" | "year" | "month" | "day";
      /** @description 编码段 */
      segments: {
        [key: string]: unknown;
      }[];
      /** @description 起始值 */
      start: string;
      /** @description 状态 */
      status: string;
      /** @description 时区 */
      timezone: string;
    };
    SystemCodeRuleDeleteBody: {
      ids: string[];
    };
    SystemCodeRuleDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    SystemCodeRuleInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemCodeRulePageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemCodeRulePageEq"];
      /** @description 搜索框，模糊匹配：code、name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemCodeRulePageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemCodeRulePageEq: {
      /**
       * @description 重置周期
       * @enum {string}
       */
      resetPeriod?: "never" | "year" | "month" | "day";
      /** @description 状态 */
      status?: string;
    };
    SystemCodeRulePageResult: {
      list: components["schemas"]["SystemCodeRuleRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemCodeRulePageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemCodeRuleRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 规则编码 */
      code?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 说明 */
      description?: string;
      /** @description 首次绑定时间 */
      firstBoundAt?: Record<string, never>;
      /** @description 首次绑定用途 */
      firstBoundUsageKey?: Record<string, never>;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 规则名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /**
       * @description 重置周期
       * @enum {string}
       */
      resetPeriod?: "never" | "year" | "month" | "day";
      /** @description 修订号 */
      revision?: number;
      /** @description 编码段 */
      segments?: {
        [key: string]: unknown;
      }[];
      /** @description 起始值 */
      start?: string;
      /** @description 状态 */
      status?: string;
      /** @description 时区 */
      timezone?: string;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemCodeRuleUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["SystemCodeRuleUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    SystemCodeRuleUpdateData: {
      /** @description 说明 */
      description?: string;
      /** @description 规则名称 */
      name?: string;
      /**
       * @description 重置周期
       * @enum {string}
       */
      resetPeriod?: "never" | "year" | "month" | "day";
      /** @description 编码段 */
      segments?: {
        [key: string]: unknown;
      }[];
      /** @description 起始值 */
      start?: string;
      /** @description 状态 */
      status?: string;
      /** @description 时区 */
      timezone?: string;
    };
    SystemCodeSequenceInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemCodeSequencePageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemCodeSequencePageEq"];
      /** @description 搜索框，模糊匹配：periodKey、lastCode */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemCodeSequencePageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemCodeSequencePageEq: {
      /** @description 周期 */
      periodKey?: string;
      /** @description 规则编号 */
      ruleId?: string;
    };
    SystemCodeSequencePageResult: {
      list: components["schemas"]["SystemCodeSequenceRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemCodeSequencePageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemCodeSequenceRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 当前序号 */
      current?: string;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 最近编码 */
      lastCode?: Record<string, never>;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 周期 */
      periodKey?: string;
      /** @description 规则编号 */
      ruleId?: string;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemDictItemAddBody: {
      data: components["schemas"]["SystemDictItemAddData"];
    };
    SystemDictItemAddData: {
      /** @description 启用 */
      enabled?: boolean;
      /** @description 显示名称 */
      label: string;
      /** @description 排序 */
      rank?: number;
      /**
       * @description 标签样式
       * @enum {string|null}
       */
      tagType?: "primary" | "success" | "info" | "warning" | "danger" | null;
      /** @description 字典类型 */
      typeId: string;
      /** @description 字典值 */
      value: string;
    };
    SystemDictItemDeleteBody: {
      ids: string[];
    };
    SystemDictItemDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    SystemDictItemExportBody: {
      /** @description 当前可见列，按传入顺序导出；仍按服务端字段权限裁剪 */
      columns?: string[];
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemDictItemPageEq"];
      /**
       * @default csv
       * @enum {string}
       */
      format: "csv" | "xlsx";
      /** @description 搜索框，模糊匹配：label、value */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemDictItemPageSort"][];
      /**
       * @description 浏览器 IANA 时区；省略时使用服务器本地时区
       * @example Asia/Shanghai
       */
      timeZone?: string;
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemDictItemInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemDictItemPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemDictItemPageEq"];
      /** @description 搜索框，模糊匹配：label、value */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemDictItemPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemDictItemPageEq: {
      /** @description 启用 */
      enabled?: boolean;
      /** @description 字典类型 */
      typeId?: string;
    };
    SystemDictItemPageResult: {
      list: components["schemas"]["SystemDictItemRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemDictItemPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt" | "rank";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemDictItemRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 启用 */
      enabled?: boolean;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 显示名称 */
      label?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 排序 */
      rank?: number;
      /**
       * @description 标签样式
       * @enum {string|null}
       */
      tagType?: "primary" | "success" | "info" | "warning" | "danger" | null;
      /** @description 字典类型 */
      typeId?: string;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 字典值 */
      value?: string;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemDictItemUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["SystemDictItemUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    SystemDictItemUpdateData: {
      /** @description 启用 */
      enabled?: boolean;
      /** @description 显示名称 */
      label?: string;
      /** @description 排序 */
      rank?: number;
      /**
       * @description 标签样式
       * @enum {string|null}
       */
      tagType?: "primary" | "success" | "info" | "warning" | "danger" | null;
      /** @description 字典值 */
      value?: string;
    };
    SystemDictTypeAddBody: {
      data: components["schemas"]["SystemDictTypeAddData"];
    };
    SystemDictTypeAddData: {
      /** @description 内置 */
      builtin?: boolean;
      /** @description 字典标识 */
      code: string;
      /** @description 启用 */
      enabled?: boolean;
      /** @description 字典名称 */
      name: string;
      /** @description 排序 */
      rank?: number;
    };
    SystemDictTypeDeleteBody: {
      ids: string[];
    };
    SystemDictTypeDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    SystemDictTypeExportBody: {
      /** @description 当前可见列，按传入顺序导出；仍按服务端字段权限裁剪 */
      columns?: string[];
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemDictTypePageEq"];
      /**
       * @default csv
       * @enum {string}
       */
      format: "csv" | "xlsx";
      /** @description 搜索框，模糊匹配：code、name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemDictTypePageSort"][];
      /**
       * @description 浏览器 IANA 时区；省略时使用服务器本地时区
       * @example Asia/Shanghai
       */
      timeZone?: string;
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemDictTypeInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemDictTypePageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemDictTypePageEq"];
      /** @description 搜索框，模糊匹配：code、name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemDictTypePageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemDictTypePageEq: {
      /** @description 内置 */
      builtin?: boolean;
      /** @description 启用 */
      enabled?: boolean;
    };
    SystemDictTypePageResult: {
      list: components["schemas"]["SystemDictTypeRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemDictTypePageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt" | "rank";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemDictTypeRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 内置 */
      builtin?: boolean;
      /** @description 字典标识 */
      code?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 启用 */
      enabled?: boolean;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 字典名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 排序 */
      rank?: number;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemDictTypeUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["SystemDictTypeUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    SystemDictTypeUpdateData: {
      /** @description 内置 */
      builtin?: boolean;
      /** @description 字典标识 */
      code?: string;
      /** @description 启用 */
      enabled?: boolean;
      /** @description 字典名称 */
      name?: string;
      /** @description 排序 */
      rank?: number;
    };
    SystemFieldAddBody: {
      data: components["schemas"]["SystemFieldAddData"];
    };
    SystemFieldAddData: {
      /**
       * @description 可委派上限
       * @enum {string|null}
       */
      delegable?: "editable" | "readonly" | "masked" | "hidden" | null;
      /** @description 启用 */
      enabled?: boolean;
      /** @description 字段 */
      field: string;
      /**
       * @description 脱敏规则
       * @enum {string|null}
       */
      mask?: "phone" | "email" | "idcard" | "last4" | "all" | null;
      /** @description 资源 */
      resource: string;
      /**
       * @description 状态
       * @enum {string}
       */
      state: "editable" | "readonly" | "masked" | "hidden";
    };
    SystemFieldDeleteBody: {
      ids: string[];
    };
    SystemFieldDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    SystemFieldInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemFieldPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemFieldPageEq"];
      /** @description 搜索框，模糊匹配：resource、field */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemFieldPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemFieldPageEq: {
      /** @description 启用 */
      enabled?: boolean;
      /** @description 字段 */
      field?: string;
      /** @description 资源 */
      resource?: string;
    };
    SystemFieldPageResult: {
      list: components["schemas"]["SystemFieldRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemFieldPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemFieldRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 允许配置 */
      configurable?: boolean;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /**
       * @description 可委派上限
       * @enum {string|null}
       */
      delegable?: "editable" | "readonly" | "masked" | "hidden" | null;
      /** @description 启用 */
      enabled?: boolean;
      /** @description 字段 */
      field?: string;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /**
       * @description 脱敏规则
       * @enum {string|null}
       */
      mask?: "phone" | "email" | "idcard" | "last4" | "all" | null;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 资源 */
      resource?: string;
      /** @description 来源 */
      source?: string;
      /**
       * @description 状态
       * @enum {string}
       */
      state?: "editable" | "readonly" | "masked" | "hidden";
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemFieldUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["SystemFieldUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    SystemFieldUpdateData: {
      /**
       * @description 可委派上限
       * @enum {string|null}
       */
      delegable?: "editable" | "readonly" | "masked" | "hidden" | null;
      /** @description 启用 */
      enabled?: boolean;
      /**
       * @description 脱敏规则
       * @enum {string|null}
       */
      mask?: "phone" | "email" | "idcard" | "last4" | "all" | null;
      /**
       * @description 状态
       * @enum {string}
       */
      state?: "editable" | "readonly" | "masked" | "hidden";
    };
    SystemLoginLogExportBody: {
      /** @description 当前可见列，按传入顺序导出；仍按服务端字段权限裁剪 */
      columns?: string[];
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemLoginLogPageEq"];
      /**
       * @default csv
       * @enum {string}
       */
      format: "csv" | "xlsx";
      /** @description 搜索框，模糊匹配：username */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemLoginLogPageSort"][];
      /**
       * @description 浏览器 IANA 时区；省略时使用服务器本地时区
       * @example Asia/Shanghai
       */
      timeZone?: string;
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemLoginLogInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemLoginLogPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemLoginLogPageEq"];
      /** @description 搜索框，模糊匹配：username */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemLoginLogPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemLoginLogPageEq: {
      /** @description 事件 */
      event?: string;
      /** @description 结果 */
      success?: boolean;
    };
    SystemLoginLogPageResult: {
      list: components["schemas"]["SystemLoginLogRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemLoginLogPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemLoginLogRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 事件 */
      event?: string;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 原因 */
      reason?: Record<string, never>;
      /** @description 结果 */
      success?: boolean;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 账号 */
      username?: Record<string, never>;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemMenuAddBody: {
      data: components["schemas"]["SystemMenuAddData"];
    };
    SystemMenuAddData: {
      /** @description 页面组件 */
      component?: Record<string, never> | null;
      /** @description 隐藏 */
      hidden?: boolean;
      /** @description 图标 */
      icon?: Record<string, never> | null;
      /** @description 缓存页面 */
      keepAlive?: boolean;
      /** @description 上级菜单 */
      parentId?: string | null;
      /** @description 路径 */
      path?: string;
      /** @description 权限码 */
      permission?: Record<string, never> | null;
      /** @description 排序 */
      rank?: number;
      /**
       * @description 菜单范围
       * @enum {string}
       */
      scope: "tenant" | "platform";
      /** @description 标题 */
      title: string;
      /**
       * @description 类型
       * @enum {string}
       */
      type: "directory" | "page" | "button";
    };
    SystemMenuDeleteBody: {
      ids: string[];
    };
    SystemMenuDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    SystemMenuExportBody: {
      /** @description 当前可见列，按传入顺序导出；仍按服务端字段权限裁剪 */
      columns?: string[];
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemMenuPageEq"];
      /**
       * @default csv
       * @enum {string}
       */
      format: "csv" | "xlsx";
      /** @description 搜索框，模糊匹配：title、path */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemMenuPageSort"][];
      /**
       * @description 浏览器 IANA 时区；省略时使用服务器本地时区
       * @example Asia/Shanghai
       */
      timeZone?: string;
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemMenuInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemMenuPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemMenuPageEq"];
      /** @description 搜索框，模糊匹配：title、path */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemMenuPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemMenuPageEq: {
      /** @description 上级菜单 */
      parentId?: string | null;
      /**
       * @description 类型
       * @enum {string}
       */
      type?: "directory" | "page" | "button";
    };
    SystemMenuPageResult: {
      list: components["schemas"]["SystemMenuRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemMenuPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt" | "rank";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemMenuRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 页面组件 */
      component?: Record<string, never> | null;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 隐藏 */
      hidden?: boolean;
      /** @description 图标 */
      icon?: Record<string, never> | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 缓存页面 */
      keepAlive?: boolean;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 上级菜单 */
      parentId?: string | null;
      /** @description 路径 */
      path?: string;
      /** @description 权限码 */
      permission?: Record<string, never> | null;
      /** @description 排序 */
      rank?: number;
      /**
       * @description 菜单范围
       * @enum {string}
       */
      scope?: "tenant" | "platform";
      /** @description 标题 */
      title?: string;
      /**
       * @description 类型
       * @enum {string}
       */
      type?: "directory" | "page" | "button";
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemMenuTreeResult: {
      /** @description 全部可见节点（平铺），前端按页面描述 tree.parentField 组树；父节点不在列表里的当作根节点 */
      list: components["schemas"]["SystemMenuRow"][];
    };
    SystemMenuUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["SystemMenuUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    SystemMenuUpdateData: {
      /** @description 页面组件 */
      component?: Record<string, never> | null;
      /** @description 隐藏 */
      hidden?: boolean;
      /** @description 图标 */
      icon?: Record<string, never> | null;
      /** @description 缓存页面 */
      keepAlive?: boolean;
      /** @description 上级菜单 */
      parentId?: string | null;
      /** @description 路径 */
      path?: string;
      /** @description 权限码 */
      permission?: Record<string, never> | null;
      /** @description 排序 */
      rank?: number;
      /**
       * @description 菜单范围
       * @enum {string}
       */
      scope?: "tenant" | "platform";
      /** @description 标题 */
      title?: string;
      /**
       * @description 类型
       * @enum {string}
       */
      type?: "directory" | "page" | "button";
    };
    SystemMutationResult: {
      id: string;
    };
    SystemOperationLogExportBody: {
      /** @description 当前可见列，按传入顺序导出；仍按服务端字段权限裁剪 */
      columns?: string[];
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemOperationLogPageEq"];
      /**
       * @default csv
       * @enum {string}
       */
      format: "csv" | "xlsx";
      /** @description 搜索框，模糊匹配：action、resource */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemOperationLogPageSort"][];
      /**
       * @description 浏览器 IANA 时区；省略时使用服务器本地时区
       * @example Asia/Shanghai
       */
      timeZone?: string;
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemOperationLogInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemOperationLogPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemOperationLogPageEq"];
      /** @description 搜索框，模糊匹配：action、resource */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemOperationLogPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemOperationLogPageEq: {
      /** @description 成功 */
      success?: boolean;
    };
    SystemOperationLogPageResult: {
      list: components["schemas"]["SystemOperationLogRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemOperationLogPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemOperationLogRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 动作 */
      action?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 耗时毫秒 */
      durationMs?: number;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 请求方法 */
      method?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 记录数 */
      recordCount?: number;
      /** @description 请求编号 */
      requestId?: Record<string, never>;
      /** @description 资源 */
      resource?: string;
      /** @description 状态码 */
      status?: number;
      /** @description 成功 */
      success?: boolean;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemOrgAddBody: {
      data: components["schemas"]["SystemOrgAddData"];
    };
    SystemOrgAddData: {
      /** @description 启用 */
      enabled?: boolean;
      /** @description 部门负责人 */
      leaderId?: string | null;
      /** @description 组织名称 */
      name: string;
      /** @description 上级组织 */
      parentId?: string | null;
      /** @description 排序 */
      rank?: number;
    };
    SystemOrgDeleteBody: {
      ids: string[];
    };
    SystemOrgDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    SystemOrgExportBody: {
      /** @description 当前可见列，按传入顺序导出；仍按服务端字段权限裁剪 */
      columns?: string[];
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemOrgPageEq"];
      /**
       * @default csv
       * @enum {string}
       */
      format: "csv" | "xlsx";
      /** @description 搜索框，模糊匹配：name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemOrgPageSort"][];
      /**
       * @description 浏览器 IANA 时区；省略时使用服务器本地时区
       * @example Asia/Shanghai
       */
      timeZone?: string;
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemOrgInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemOrgPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemOrgPageEq"];
      /** @description 搜索框，模糊匹配：name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemOrgPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemOrgPageEq: {
      /** @description 启用 */
      enabled?: boolean;
      /** @description 上级组织 */
      parentId?: string | null;
    };
    SystemOrgPageResult: {
      list: components["schemas"]["SystemOrgRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemOrgPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt" | "rank";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemOrgRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 启用 */
      enabled?: boolean;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 部门负责人 */
      leaderId?: string | null;
      /** @description 组织名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 上级组织 */
      parentId?: string | null;
      /** @description 排序 */
      rank?: number;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemOrgTreeResult: {
      /** @description 全部可见节点（平铺），前端按页面描述 tree.parentField 组树；父节点不在列表里的当作根节点 */
      list: components["schemas"]["SystemOrgRow"][];
    };
    SystemOrgUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["SystemOrgUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    SystemOrgUpdateData: {
      /** @description 启用 */
      enabled?: boolean;
      /** @description 部门负责人 */
      leaderId?: string | null;
      /** @description 组织名称 */
      name?: string;
      /** @description 上级组织 */
      parentId?: string | null;
      /** @description 排序 */
      rank?: number;
    };
    SystemParameterAddBody: {
      data: components["schemas"]["SystemParameterAddData"];
    };
    SystemParameterAddData: {
      /** @description 说明 */
      description?: Record<string, never> | null;
      /** @description 参数标识 */
      key: string;
      /** @description 参数值 */
      value?: string;
    };
    SystemParameterDeleteBody: {
      ids: string[];
    };
    SystemParameterDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    SystemParameterExportBody: {
      /** @description 当前可见列，按传入顺序导出；仍按服务端字段权限裁剪 */
      columns?: string[];
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemParameterPageEq"];
      /**
       * @default csv
       * @enum {string}
       */
      format: "csv" | "xlsx";
      /** @description 搜索框，模糊匹配：key */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemParameterPageSort"][];
      /**
       * @description 浏览器 IANA 时区；省略时使用服务器本地时区
       * @example Asia/Shanghai
       */
      timeZone?: string;
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemParameterInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemParameterPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemParameterPageEq"];
      /** @description 搜索框，模糊匹配：key */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemParameterPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemParameterPageEq: Record<string, never>;
    SystemParameterPageResult: {
      list: components["schemas"]["SystemParameterRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemParameterPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemParameterRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 说明 */
      description?: Record<string, never> | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 参数标识 */
      key?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 参数值 */
      value?: string;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemParameterUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["SystemParameterUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    SystemParameterUpdateData: {
      /** @description 说明 */
      description?: Record<string, never> | null;
      /** @description 参数值 */
      value?: string;
    };
    SystemRoleAddBody: {
      data: components["schemas"]["SystemRoleAddData"];
    };
    SystemRoleAddData: {
      /** @description 角色标识 */
      code: string;
      /** @description 自定义组织 */
      customOrgIds?: string[];
      /**
       * @description 数据范围
       * @enum {string}
       */
      dataScope: "all" | "org" | "org_and_children" | "self" | "custom";
      /** @description 启用 */
      enabled?: boolean;
      /** @description 角色名称 */
      name: string;
      /** @description 权限码 */
      permissions: string[];
    };
    SystemRoleDeleteBody: {
      ids: string[];
    };
    SystemRoleDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    SystemRoleExportBody: {
      /** @description 当前可见列，按传入顺序导出；仍按服务端字段权限裁剪 */
      columns?: string[];
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemRolePageEq"];
      /**
       * @default csv
       * @enum {string}
       */
      format: "csv" | "xlsx";
      /** @description 搜索框，模糊匹配：code、name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemRolePageSort"][];
      /**
       * @description 浏览器 IANA 时区；省略时使用服务器本地时区
       * @example Asia/Shanghai
       */
      timeZone?: string;
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemRoleFieldAddBody: {
      data: components["schemas"]["SystemRoleFieldAddData"];
    };
    SystemRoleFieldAddData: {
      /** @description 字段 */
      field: string;
      /**
       * @description 脱敏规则
       * @enum {string|null}
       */
      mask?: "phone" | "email" | "idcard" | "last4" | "all" | null;
      /** @description 资源 */
      resource: string;
      /** @description 角色 */
      roleId: string;
      /**
       * @description 状态
       * @enum {string}
       */
      state: "editable" | "readonly" | "masked" | "hidden";
    };
    SystemRoleFieldDeleteBody: {
      ids: string[];
    };
    SystemRoleFieldDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    SystemRoleFieldInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemRoleFieldPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemRoleFieldPageEq"];
      /** @description 搜索框，模糊匹配：resource、field */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemRoleFieldPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemRoleFieldPageEq: {
      /** @description 字段 */
      field?: string;
      /** @description 资源 */
      resource?: string;
      /** @description 角色 */
      roleId?: string;
    };
    SystemRoleFieldPageResult: {
      list: components["schemas"]["SystemRoleFieldRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemRoleFieldPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemRoleFieldRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 字段 */
      field?: string;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /**
       * @description 脱敏规则
       * @enum {string|null}
       */
      mask?: "phone" | "email" | "idcard" | "last4" | "all" | null;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 资源 */
      resource?: string;
      /** @description 角色 */
      roleId?: string;
      /**
       * @description 状态
       * @enum {string}
       */
      state?: "editable" | "readonly" | "masked" | "hidden";
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemRoleFieldUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["SystemRoleFieldUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    SystemRoleFieldUpdateData: {
      /**
       * @description 脱敏规则
       * @enum {string|null}
       */
      mask?: "phone" | "email" | "idcard" | "last4" | "all" | null;
      /**
       * @description 状态
       * @enum {string}
       */
      state?: "editable" | "readonly" | "masked" | "hidden";
    };
    SystemRoleInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemRolePageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemRolePageEq"];
      /** @description 搜索框，模糊匹配：code、name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemRolePageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemRolePageEq: {
      /** @description 启用 */
      enabled?: boolean;
    };
    SystemRolePageResult: {
      list: components["schemas"]["SystemRoleRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemRolePageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemRoleRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 内置超级管理员 */
      allPermissions?: boolean;
      /** @description 角色标识 */
      code?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 自定义组织 */
      customOrgIds?: string[];
      /**
       * @description 数据范围
       * @enum {string}
       */
      dataScope?: "all" | "org" | "org_and_children" | "self" | "custom";
      /** @description 启用 */
      enabled?: boolean;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 角色名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 权限码 */
      permissions?: string[];
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemRoleUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["SystemRoleUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    SystemRoleUpdateData: {
      /** @description 自定义组织 */
      customOrgIds?: string[];
      /**
       * @description 数据范围
       * @enum {string}
       */
      dataScope?: "all" | "org" | "org_and_children" | "self" | "custom";
      /** @description 启用 */
      enabled?: boolean;
      /** @description 角色名称 */
      name?: string;
      /** @description 权限码 */
      permissions?: string[];
    };
    SystemSelfAccount: {
      avatar: string | null;
      bio: string | null;
      email: string | null;
      fullName: string | null;
      id: string;
      nickname: string;
      phone: string | null;
      username: string;
      version: number;
    };
    SystemUserDeleteBody: {
      ids: string[];
    };
    SystemUserDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    SystemUserExportBody: {
      /** @description 当前可见列，按传入顺序导出；仍按服务端字段权限裁剪 */
      columns?: string[];
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemUserPageEq"];
      /**
       * @default csv
       * @enum {string}
       */
      format: "csv" | "xlsx";
      /** @description 搜索框，模糊匹配：username、nickname */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemUserPageSort"][];
      /**
       * @description 浏览器 IANA 时区；省略时使用服务器本地时区
       * @example Asia/Shanghai
       */
      timeZone?: string;
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemUserInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemUserPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemUserPageEq"];
      /** @description 搜索框，模糊匹配：username、nickname */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemUserPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemUserPageEq: {
      /** @description 默认组织 */
      defaultOrgId?: string | null;
      /** @description 启用 */
      enabled?: boolean;
    };
    SystemUserPageResult: {
      list: components["schemas"]["SystemUserRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemUserPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt" | "username";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemUserRoleAddBody: {
      data: components["schemas"]["SystemUserRoleAddData"];
    };
    SystemUserRoleAddData: {
      /** @description 角色 */
      roleId: string;
      /** @description 作用范围组织 */
      scopeOrgId?: string | null;
      /** @description 用户 */
      userId: string;
    };
    SystemUserRoleDeleteBody: {
      ids: string[];
    };
    SystemUserRoleDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    SystemUserRoleExportBody: {
      /** @description 当前可见列，按传入顺序导出；仍按服务端字段权限裁剪 */
      columns?: string[];
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemUserRolePageEq"];
      /**
       * @default csv
       * @enum {string}
       */
      format: "csv" | "xlsx";
      /** @description 这个资源没有配置搜索字段，传了也不生效 */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemUserRolePageSort"][];
      /**
       * @description 浏览器 IANA 时区；省略时使用服务器本地时区
       * @example Asia/Shanghai
       */
      timeZone?: string;
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemUserRoleInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemUserRolePageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemUserRolePageEq"];
      /** @description 这个资源没有配置搜索字段，传了也不生效 */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemUserRolePageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemUserRolePageEq: {
      /** @description 角色 */
      roleId?: string;
      /** @description 作用范围组织 */
      scopeOrgId?: string | null;
      /** @description 用户 */
      userId?: string;
    };
    SystemUserRolePageResult: {
      list: components["schemas"]["SystemUserRoleRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemUserRolePageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemUserRoleRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 角色 */
      roleId?: string;
      /** @description 作用范围组织 */
      scopeOrgId?: string | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 用户 */
      userId?: string;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemUserRoleUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["SystemUserRoleUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    SystemUserRoleUpdateData: {
      /** @description 角色 */
      roleId?: string;
      /** @description 作用范围组织 */
      scopeOrgId?: string | null;
    };
    SystemUserRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 头像 */
      avatar?: Record<string, never> | null;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 默认组织 */
      defaultOrgId?: string | null;
      /** @description 启用 */
      enabled?: boolean;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 语言 */
      locale?: string;
      /** @description 姓名 */
      nickname?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 账号 */
      username?: string;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemUserSupervisorAddBody: {
      data: components["schemas"]["SystemUserSupervisorAddData"];
    };
    SystemUserSupervisorAddData: {
      /** @description 上级用户 */
      supervisorId: string;
      /** @description 用户 */
      userId: string;
    };
    SystemUserSupervisorDeleteBody: {
      ids: string[];
    };
    SystemUserSupervisorDeleteResult: {
      /** @description 处理的行数 */
      count: number;
    };
    SystemUserSupervisorExportBody: {
      /** @description 当前可见列，按传入顺序导出；仍按服务端字段权限裁剪 */
      columns?: string[];
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemUserSupervisorPageEq"];
      /**
       * @default csv
       * @enum {string}
       */
      format: "csv" | "xlsx";
      /** @description 这个资源没有配置搜索字段，传了也不生效 */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemUserSupervisorPageSort"][];
      /**
       * @description 浏览器 IANA 时区；省略时使用服务器本地时区
       * @example Asia/Shanghai
       */
      timeZone?: string;
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemUserSupervisorInfoBody: {
      /** @example 1 */
      id: string;
    };
    SystemUserSupervisorPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["SystemUserSupervisorPageEq"];
      /** @description 这个资源没有配置搜索字段，传了也不生效 */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["SystemUserSupervisorPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    SystemUserSupervisorPageEq: {
      /** @description 上级用户 */
      supervisorId?: string;
      /** @description 用户 */
      userId?: string;
    };
    SystemUserSupervisorPageResult: {
      list: components["schemas"]["SystemUserSupervisorRow"][];
      page: number;
      size: number;
      total: number;
    };
    SystemUserSupervisorPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    SystemUserSupervisorRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 上级用户 */
      supervisorId?: string;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 用户 */
      userId?: string;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    SystemUserSupervisorUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["SystemUserSupervisorUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    SystemUserSupervisorUpdateData: {
      /** @description 上级用户 */
      supervisorId?: string;
    };
    SystemUserUpdateBody: {
      /** @description 只传要改的字段 */
      data: components["schemas"]["SystemUserUpdateData"];
      /** @example 1 */
      id: string;
      /** @description 读到的版本号，原样带回 */
      version: number;
    };
    SystemUserUpdateData: {
      /** @description 头像 */
      avatar?: Record<string, never> | null;
      /** @description 默认组织 */
      defaultOrgId?: string | null;
      /** @description 启用 */
      enabled?: boolean;
      /** @description 语言 */
      locale?: string;
      /** @description 姓名 */
      nickname?: string;
    };
    TableBody: {
      /** @example crm_customer */
      table: string;
    };
    TaskFormRecord: {
      actorName: string;
      form: components["schemas"]["WorkflowFormView"];
      nodeName: string;
      round: number;
      submittedAt: string;
      taskId: string;
    };
    TaskPlanPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["TaskPlanPageEq"];
      /** @description 搜索框，模糊匹配：name、summary */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["TaskPlanPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    TaskPlanPageEq: {
      /**
       * @description 启用
       * @enum {boolean}
       */
      enabled?: true | false;
      /**
       * @description 任务类型
       * @enum {string}
       */
      kind?: "wecom" | "health";
    };
    TaskPlanPageResult: {
      list: components["schemas"]["TaskPlanRow"][];
      page: number;
      size: number;
      total: number;
    };
    TaskPlanPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    TaskPlanRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /**
       * @description 启用
       * @enum {boolean}
       */
      enabled?: true | false;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /**
       * @description 任务类型
       * @enum {string}
       */
      kind?: "wecom" | "health";
      /**
       * @description 上次状态
       * @enum {string|null}
       */
      lastState?:
        | "queued"
        | "running"
        | "succeeded"
        | "failed"
        | "skipped"
        | null;
      /** @description 任务名称 */
      name?: string;
      /**
       * Format: date-time
       * @description 下次执行
       */
      nextAt?: string | null;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 执行周期 */
      summary?: string;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
      /** @description 时区 */
      zone?: string;
    };
    TaskRunPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["TaskRunPageEq"];
      /** @description 搜索框，模糊匹配：name、detail */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["TaskRunPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    TaskRunPageEq: {
      /** @description 任务编号 */
      planId?: string;
      /**
       * @description 状态
       * @enum {string}
       */
      status?: "queued" | "running" | "succeeded" | "failed" | "skipped";
    };
    TaskRunPageResult: {
      list: components["schemas"]["TaskRunRow"][];
      page: number;
      size: number;
      total: number;
    };
    TaskRunPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    TaskRunRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 执行次数 */
      attempts?: number;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 结果说明 */
      detail?: string;
      /**
       * Format: date-time
       * @description 完成时间
       */
      finishedAt?: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 任务名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 任务编号 */
      planId?: string;
      /**
       * Format: date-time
       * @description 计划时间
       */
      scheduledAt?: string;
      /**
       * @description 状态
       * @enum {string}
       */
      status?: "queued" | "running" | "succeeded" | "failed" | "skipped";
      /**
       * @description 触发方式
       * @enum {string}
       */
      trigger?: "manual" | "scheduled" | "catchup";
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    TenantCreationResult: {
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    TenantHintResult: {
      authenticatorAvailable?: boolean;
      /**
       * @description domain：域名已绑定租户，登录页不用填租户编码；code：要填租户编码（不填等同默认租户）
       * @enum {string}
       */
      mode: "domain" | "code";
      /** @description 允许保持登录的天数 */
      rememberDays: number[];
      /** @description 已配置全局后台二次验证 */
      secondFactor?: boolean;
      tenant?: components["schemas"]["TenantHintTenant"];
    };
    TenantHintTenant: {
      code: string;
      name: string;
    };
    TenantIdBody: {
      id: string;
    };
    TenantQuotas: {
      /** @default null */
      aiTokensMonthly: number | null;
      /** @default null */
      maxSites: number | null;
      /** @default null */
      maxUsers: number | null;
      /** @default null */
      mcpCallsMonthly: number | null;
      /** @default null */
      storageMb: number | null;
    };
    TenantUsageResult: {
      quotas: components["schemas"]["TenantQuotas"];
      /** @description 已用字节，十进制字符串，避免大数丢精度 */
      storageBytes: string;
      tenantId: string;
      users: number;
    };
    TestPush: {
      /** Format: uuid */
      connectionId: string;
      /** Format: uuid */
      requestId: string;
    };
    TokenResult: {
      /** @description 访问令牌，只放内存，放在 Authorization: Bearer 头里 */
      accessToken: string;
      /**
       * @description 访问令牌多少秒后过期
       * @example 1800
       */
      expiresIn: number;
      /** @enum {string} */
      tokenType: "Bearer";
    };
    TransferWorkflowBody: {
      attachmentIds?: string[];
      /** @enum {string} */
      collaboration?: "sign" | "consult";
      /** @description 审批意见（纯文本） */
      comment?: string;
      id: string;
      targetUserId: string;
      /** @description 当前待办的独立办理表单，同意时提交 */
      taskValues?: {
        [key: string]: unknown;
      };
      /** @description 仅当前节点可编辑的表单字段 */
      values?: {
        [key: string]: unknown;
      };
      /** @description 待办的乐观锁版本号 */
      version: number;
    };
    UpdateSystemProfile: {
      bio: string | null;
      email: string | null;
      fullName?: string | null;
      nickname: string;
      phone: string | null;
      version: number;
    };
    ValidateFormBody: {
      data: {
        [key: string]: unknown;
      };
      /** @description 固定表单版本记录编号 */
      definitionId: string;
    };
    VersionBody: {
      /**
       * @description 资源（权限码前缀）
       * @example system:user
       */
      resource: string;
      version: number;
    };
    WorkflowActor: {
      /** @enum {string} */
      candidateType?: "users" | "roles" | "orgs";
      /** @description 取主单指定字段的成员编号或组织编号 */
      field?: string;
      ids?: string[];
      level?: number;
      /** @enum {string} */
      type:
        | "users"
        | "roles"
        | "department_leader"
        | "supervisor"
        | "self_select"
        | "applicant";
    };
    WorkflowAttachmentBody: {
      fileId: string;
      id: string;
      recordId: string;
      /** @description 从本人待办打开时指定，编辑权限只按此待办计算；不传则只读查看 */
      taskId?: string;
    };
    WorkflowAvailableBody: {
      id?: string;
      /** @default  */
      keyword: string;
      /** @default 1 */
      page: number;
      selections?: {
        [key: string]: string[];
      };
      /** @default 20 */
      size: number;
    };
    WorkflowAvailableResult: {
      list: components["schemas"]["WorkflowAvailableRow"][];
      total: number;
    };
    WorkflowAvailableRow: {
      category?: string;
      code?: string;
      form?: components["schemas"]["FormDefinition"];
      formDefinitionId: string;
      id: string;
      name?: string;
      progress?: components["schemas"]["WorkflowProgressNode"][];
      revision?: number;
      selections: components["schemas"]["WorkflowSelection"][];
    };
    WorkflowBranch: {
      condition?:
        | components["schemas"]["WorkflowConditionValue"]
        | components["schemas"]["WorkflowConditionGroup"];
      default?: boolean;
      id: string;
      name: string;
      nodes: components["schemas"]["WorkflowNode"][];
    };
    WorkflowCandidate: {
      id: string;
      name: string;
    };
    WorkflowConditionGroup: {
      conditions: (
        | components["schemas"]["WorkflowConditionValue"]
        | components["schemas"]["WorkflowConditionGroup"]
      )[];
      /** @enum {string} */
      logic: "all" | "any";
    };
    WorkflowConditionValue: {
      field?: string;
      /** @enum {string} */
      operator: "eq" | "ne" | "gt" | "gte" | "lt" | "lte" | "in" | "not_in";
      /** @enum {string} */
      source: "field" | "applicant_org" | "applicant_role";
      value: string | number | boolean | (string | number | boolean)[];
    };
    WorkflowDefinition: {
      /** @description BPMN */
      bpmn?: string;
      /** @description 业务单据 */
      businessType?: string | null;
      /** @description 事项分组 */
      category?: string;
      /** @description 流程编码 */
      code?: string;
      /** @description 编译器版本 */
      compilerVersion?: number;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 说明 */
      description?: string;
      /** @description 流程设计 */
      designer?: components["schemas"]["WorkflowDesignerDto"];
      /** @description 编译摘要 */
      digest?: string;
      /** @description 审批对象 */
      formDefinitionId?: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 流程名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 发布时间 */
      publishedAt?: Record<string, never> | null;
      /** @description 发布人 */
      publishedBy?: Record<string, never> | null;
      /** @description 流程版本 */
      revision?: number;
      /**
       * @description 状态
       * @enum {string}
       */
      status?: "draft" | "published";
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    WorkflowDefinitionInfoBody: {
      /** @example 1 */
      id: string;
    };
    WorkflowDefinitionInput: {
      businessType?: string;
      /** @default  */
      category: string;
      /** @default  */
      description: string;
      designer: components["schemas"]["WorkflowDesignerDto"];
      formDefinitionId?: string;
      name: string;
    };
    WorkflowDefinitionPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["WorkflowDefinitionPageEq"];
      /** @description 搜索框，模糊匹配：code、name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["WorkflowDefinitionPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    WorkflowDefinitionPageEq: {
      /** @description 流程编码 */
      code?: string;
      /** @description 审批对象 */
      formDefinitionId?: string | null;
      /** @description 流程版本 */
      revision?: number;
      /**
       * @description 状态
       * @enum {string}
       */
      status?: "draft" | "published";
    };
    WorkflowDefinitionPageResult: {
      list: components["schemas"]["WorkflowDefinitionRow"][];
      page: number;
      size: number;
      total: number;
    };
    WorkflowDefinitionPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt" | "revision";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    WorkflowDefinitionRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description BPMN */
      bpmn?: string;
      /** @description 业务单据 */
      businessType?: string | null;
      /** @description 事项分组 */
      category?: string;
      /** @description 流程编码 */
      code?: string;
      /** @description 编译器版本 */
      compilerVersion?: number;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 说明 */
      description?: string;
      /** @description 流程设计 */
      designer?: components["schemas"]["WorkflowDesignerDto"];
      /** @description 编译摘要 */
      digest?: string;
      /** @description 审批对象 */
      formDefinitionId?: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 流程名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 发布时间 */
      publishedAt?: Record<string, never> | null;
      /** @description 发布人 */
      publishedBy?: Record<string, never> | null;
      /** @description 流程版本 */
      revision?: number;
      /**
       * @description 状态
       * @enum {string}
       */
      status?: "draft" | "published";
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    WorkflowDesignerDto: {
      /** @description 请假考勤对应的主单日期字段 */
      attendanceDateField?: string;
      /** @description 请假结束日期字段，包含当日，省略时按单日登记 */
      attendanceEndDateField?: string;
      /** @description 安全流程节点树，结构见docs/contracts/workflow.md；不接收BPMN或脚本 */
      nodes: components["schemas"]["WorkflowNode"][];
      resumeRejected?: boolean;
      /** @enum {number} */
      schemaVersion: 1;
      smartReview?: boolean;
      /** @description 末尾嵌入的已发布流程版本编号 */
      subprocessId?: string;
    };
    WorkflowDirectoryBody: {
      ids?: string[];
      /** @default false */
      includeChildren: boolean;
      /** @default  */
      keyword: string;
      /** @enum {string} */
      kind: "users" | "roles" | "orgs";
      /** @description 按成员的默认组织或有效的组织角色归属筛选，仅用于成员目录 */
      orgId?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
    };
    WorkflowDirectoryOption: {
      avatar?: string;
      id: string;
      label: string;
    };
    WorkflowDirectoryOrganization: {
      avatar?: string;
      id: string;
      label: string;
      parentId: string | null;
    };
    WorkflowDirectoryOrganizations: {
      list: components["schemas"]["WorkflowDirectoryOrganization"][];
    };
    WorkflowDirectoryResult: {
      list: components["schemas"]["WorkflowDirectoryOption"][];
      total: number;
    };
    WorkflowDocumentBody: {
      id: string;
      /** @description 从本人待办打开时指定，编辑权限只按此待办计算；不传则只读查看 */
      taskId?: string;
    };
    WorkflowDocumentResult: {
      allowCollaboration?: boolean;
      allowTransfer?: boolean;
      /** @enum {string} */
      attendanceStatus?: "pending" | "recorded";
      businessSnapshot?: {
        [key: string]: string;
      };
      businessVersionId?: string;
      /** @enum {string} */
      collaboration?: "sign" | "consult";
      form?: components["schemas"]["WorkflowFormView"];
      instance: components["schemas"]["WorkflowInstance"];
      progress: components["schemas"]["WorkflowProgressNode"][];
      /**
       * Format: date-time
       * @description 本人已办允许收回的截止时间
       */
      recallUntil?: string;
      requireApproveComment?: boolean;
      requireRejectComment?: boolean;
      resumeRejected?: boolean;
      /** @description 跨并行退回时将重新办理的节点或并行组名称 */
      reworkTarget?: string;
      smartReview?: boolean;
      taskForm?: components["schemas"]["WorkflowFormView"];
      taskForms?: components["schemas"]["TaskFormRecord"][];
    };
    WorkflowFormView: {
      /** @description 当前办理人无权填写必填项，仍可驳回或转交 */
      blocked?: boolean;
      code: string;
      definitionId: string;
      fields: components["schemas"]["FormFieldDto"][];
      fieldStates: {
        [key: string]: "editable" | "readonly" | "masked" | "hidden";
      };
      id: string;
      name: string;
      revision: number;
      values: {
        [key: string]: unknown;
      };
    };
    WorkflowGraphMember: {
      avatar?: string;
      id: string;
      name: string;
    };
    WorkflowHookInfo: {
      key: string;
      /** @enum {string} */
      phase: "beforeApprove" | "afterDecision";
      title: string;
      titleEn: string;
    };
    WorkflowHooks: {
      list: components["schemas"]["WorkflowHookInfo"][];
    };
    WorkflowInspection: {
      /** @description 仅由服务端生成的BPMN模板，执行需T38运行时服务 */
      bpmn: string;
      designer: components["schemas"]["WorkflowDesignerDto"];
      digest: string;
      nodeCount: number;
    };
    WorkflowInstance: {
      /** @description 申请人 */
      applicantId?: string;
      /** @description 业务编号 */
      businessId?: string;
      /** @description 业务类型 */
      businessType?: string;
      /** @description 流程编码 */
      code?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 流程定义 */
      definitionId?: string;
      /** @description 结束时间 */
      endedAt?: Record<string, never> | null;
      /** @description 固定表单版本 */
      formDefinitionId?: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 流程名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 原始提交 */
      originSubmissionId?: Record<string, never>;
      /** @description 流程版本 */
      revision?: number;
      /** @description 申请轮次 */
      round?: number;
      /**
       * @description 状态
       * @enum {string}
       */
      status?: "running" | "approved" | "returned" | "withdrawn";
      /** @description 表单提交记录 */
      submissionId?: string | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    WorkflowInstanceActionBody: {
      comment?: string;
      id: string;
      version: number;
    };
    WorkflowInstanceInfoBody: {
      /** @example 1 */
      id: string;
    };
    WorkflowInstancePageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["WorkflowInstancePageEq"];
      /** @description 搜索框，模糊匹配：code、name、businessId */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["WorkflowInstancePageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    WorkflowInstancePageEq: {
      /** @description 申请人 */
      applicantId?: string;
      /** @description 业务编号 */
      businessId?: string;
      /** @description 业务类型 */
      businessType?: string;
      /** @description 流程定义 */
      definitionId?: string;
      /** @description 申请轮次 */
      round?: number;
      /**
       * @description 状态
       * @enum {string}
       */
      status?: "running" | "approved" | "returned" | "withdrawn";
      /** @description 表单提交记录 */
      submissionId?: string | null;
    };
    WorkflowInstancePageResult: {
      list: components["schemas"]["WorkflowInstanceRow"][];
      page: number;
      size: number;
      total: number;
    };
    WorkflowInstancePageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    WorkflowInstanceRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 申请人 */
      applicantId?: string;
      /** @description 业务编号 */
      businessId?: string;
      /** @description 业务类型 */
      businessType?: string;
      /** @description 流程编码 */
      code?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /** @description 流程定义 */
      definitionId?: string;
      /** @description 结束时间 */
      endedAt?: Record<string, never> | null;
      /** @description 固定表单版本 */
      formDefinitionId?: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 流程名称 */
      name?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 原始提交 */
      originSubmissionId?: Record<string, never>;
      /** @description 流程版本 */
      revision?: number;
      /** @description 申请轮次 */
      round?: number;
      /**
       * @description 状态
       * @enum {string}
       */
      status?: "running" | "approved" | "returned" | "withdrawn";
      /** @description 表单提交记录 */
      submissionId?: string | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    WorkflowNode: {
      actor?: components["schemas"]["WorkflowActor"];
      allowCollaboration?: boolean;
      allowDelegation?: boolean;
      allowTransfer?: boolean;
      branches?: components["schemas"]["WorkflowBranch"][];
      claimPool?: boolean;
      /** @enum {string} */
      empty?: "pass" | "administrator" | "stop";
      fieldPermissions?: {
        [key: string]: "editable" | "readonly" | "masked" | "hidden";
      };
      hooks?: string[];
      id: string;
      minApprovals?: number;
      /** @enum {string} */
      mode?: "sequential" | "all" | "any";
      name: string;
      /** @enum {string} */
      notification?: "inbox" | "configured";
      /** @enum {string} */
      rejectTo?: "applicant";
      /** @description 同意时必须填写的主单可编辑字段 */
      requiredFields?: string[];
      requireRejectComment?: boolean;
      /** @description 可查看本轮已提交且有权限的办理表单 */
      reviewForms?: boolean;
      skipRepeated?: boolean;
      /** @description 办理表单固定版本编号 */
      taskFormId?: string;
      timeout?: components["schemas"]["WorkflowTimeout"];
      /** @enum {string} */
      type: "approve" | "copy" | "condition" | "parallel";
    };
    WorkflowPreviewBody: {
      id: string;
      /** @description 从本人待办打开时指定，编辑权限只按此待办计算；不传则只读查看 */
      taskId?: string;
      taskValues?: {
        [key: string]: unknown;
      };
      values: {
        [key: string]: unknown;
      };
    };
    WorkflowProgressBranch: {
      id: string;
      name: string;
      nodes: components["schemas"]["WorkflowProgressNode"][];
    };
    WorkflowProgressNode: {
      actorLevel?: number;
      /** @enum {string} */
      actorType?:
        | "users"
        | "roles"
        | "department_leader"
        | "supervisor"
        | "self_select"
        | "applicant";
      branches?: components["schemas"]["WorkflowProgressBranch"][];
      chosenBranch?: string;
      id: string;
      members?: components["schemas"]["WorkflowGraphMember"][];
      /** @enum {string} */
      mode?: "all" | "any" | "sequential";
      name: string;
      /** @enum {string} */
      status:
        | "waiting"
        | "pending"
        | "approved"
        | "cancelled"
        | "returned"
        | "copied"
        | "taken";
      /** @enum {string} */
      type: "approve" | "copy" | "condition" | "parallel";
    };
    WorkflowRecordInfoBody: {
      /** @example 1 */
      id: string;
    };
    WorkflowRecordPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["WorkflowRecordPageEq"];
      /** @description 搜索框，模糊匹配：comment */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["WorkflowRecordPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    WorkflowRecordPageEq: {
      /**
       * @description 动作
       * @enum {string}
       */
      action?:
        | "start"
        | "approve"
        | "empty_pass"
        | "repeat_pass"
        | "reject"
        | "recall"
        | "rework"
        | "transfer"
        | "delegate"
        | "pre_sign"
        | "consult"
        | "sign_ok"
        | "reply"
        | "withdraw"
        | "resubmit"
        | "urge"
        | "timeout";
      /** @description 操作人 */
      actorId?: Record<string, never> | null;
      /** @description 审批实例 */
      instanceId?: string;
      /** @description 申请轮次 */
      round?: number;
      /** @description 待办 */
      taskId?: Record<string, never> | null;
    };
    WorkflowRecordPageResult: {
      list: components["schemas"]["WorkflowRecordRow"][];
      page: number;
      size: number;
      total: number;
    };
    WorkflowRecordPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    WorkflowRecordRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /**
       * @description 动作
       * @enum {string}
       */
      action?:
        | "start"
        | "approve"
        | "empty_pass"
        | "repeat_pass"
        | "reject"
        | "recall"
        | "rework"
        | "transfer"
        | "delegate"
        | "pre_sign"
        | "consult"
        | "sign_ok"
        | "reply"
        | "withdraw"
        | "resubmit"
        | "urge"
        | "timeout";
      /** @description 操作人 */
      actorId?: Record<string, never> | null;
      /** @description 附件 */
      attachmentIds?: string[];
      /** @description 意见 */
      comment?: string;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 审批实例 */
      instanceId?: string;
      /** @description 节点 */
      nodeId?: Record<string, never> | null;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 申请轮次 */
      round?: number;
      /** @description 表单提交记录 */
      submissionId?: string | null;
      /** @description 转交接收人 */
      targetUserId?: Record<string, never> | null;
      /** @description 待办 */
      taskId?: Record<string, never> | null;
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    WorkflowSelection: {
      candidates?: components["schemas"]["WorkflowCandidate"][];
      field?: string;
      id: string;
      minApprovals?: number;
      name: string;
    };
    WorkflowSource: {
      businessType: string;
      fields: components["schemas"]["FormFieldDto"][];
    };
    WorkflowSources: {
      list: components["schemas"]["WorkflowSource"][];
    };
    WorkflowTaskInfoBody: {
      /** @example 1 */
      id: string;
    };
    WorkflowTaskPageBody: {
      /** @description 按等于筛选 */
      eq?: components["schemas"]["WorkflowTaskPageEq"];
      /** @description 搜索框，模糊匹配：name */
      keyword?: string;
      /** @default 1 */
      page: number;
      /** @default 20 */
      size: number;
      sort?: components["schemas"]["WorkflowTaskPageSort"][];
      /** @description 高级查询：最多 3 层、20 个条件（契约 query.md） */
      where?: components["schemas"]["QueryGroupDto"];
    };
    WorkflowTaskPageEq: {
      /** @description 审批实例 */
      instanceId?: string;
      /**
       * @description 种类
       * @enum {string}
       */
      kind?: "approve" | "copy";
      /** @description 节点标识 */
      nodeId?: string;
      /** @description 申请轮次 */
      round?: number;
      /**
       * @description 状态
       * @enum {string}
       */
      status?:
        | "pending"
        | "approved"
        | "cancelled"
        | "rejected"
        | "transferred"
        | "copied";
    };
    WorkflowTaskPageResult: {
      list: components["schemas"]["WorkflowTaskRow"][];
      page: number;
      size: number;
      total: number;
    };
    WorkflowTaskPageSort: {
      /**
       * @description 排序字段
       * @enum {string}
       */
      field: "id" | "createdAt" | "updatedAt";
      /** @enum {string} */
      order: "asc" | "desc";
    };
    WorkflowTaskRow: {
      /** @description 编号字段的显示名：createdBy / updatedBy 是用户名称，orgId 是组织名称；查不到的不返回 */
      _display?: {
        [key: string]: string;
      };
      /** @description 这一行上不是「可编辑」的字段：readonly 只读、masked 值已打码、hidden 不返回（契约 field-perm.md 3.1） */
      _fieldState?: {
        [key: string]: "readonly" | "masked" | "hidden";
      };
      /** @description 办理人 */
      assigneeId?: string;
      /** @description 办理时间 */
      completedAt?: Record<string, never> | null;
      /**
       * Format: date-time
       * @description 创建时间
       */
      createdAt: string;
      /** @description 创建人 */
      createdBy: string | null;
      /**
       * Format: date-time
       * @description 办理截止
       */
      deadline?: string | null;
      /**
       * @description 编号
       * @example 1
       */
      id: string;
      /** @description 审批实例 */
      instanceId?: string;
      /**
       * @description 种类
       * @enum {string}
       */
      kind?: "approve" | "copy";
      /** @description 节点名称 */
      name?: string;
      /** @description 节点标识 */
      nodeId?: string;
      /** @description 所属组织（新增时取当前组织，数据权限按它过滤） */
      orgId: string | null;
      /** @description 申请轮次 */
      round?: number;
      /**
       * @description 状态
       * @enum {string}
       */
      status?:
        | "pending"
        | "approved"
        | "cancelled"
        | "rejected"
        | "transferred"
        | "copied";
      /**
       * Format: date-time
       * @description 修改时间
       */
      updatedAt: string;
      /** @description 修改人 */
      updatedBy: string | null;
      /** @description 版本号，修改时原样带回 */
      version: number;
    };
    WorkflowTimeout: {
      /** @enum {string} */
      action: "remind" | "supervisor";
      advanceMinutes?: number;
      minutes: number;
      repeatCount?: number;
      repeatMinutes?: number;
    };
    WriteBody: {
      id: string;
      /** @description 手改过但仍要覆盖的文件路径 */
      overwrite?: string[];
      /** @description 预览返回的 token */
      token: string;
    };
    WriteSpecBody: {
      /** @description preview-spec 返回的 fingerprint */
      fingerprint: string;
      /** @description 显式确认覆盖的文件key（project:path）或预览路径；其他手改文件继续跳过 */
      overwrite?: string[];
      spec: components["schemas"]["ModuleSpec"];
    };
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
};
export type $defs = Record<string, never>;
export interface operations {
  aiConfigRead: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiConfigResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  aiConfigSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AiConfigSaveBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiReceipt"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  aiReconciliationInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AiReconciliationInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiReconciliationRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  aiReconciliationPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AiReconciliationPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiReconciliationPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  aiReconciliationSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  aiReconcile: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AiReconcileBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiReceipt"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  aiUncertainTasks: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiUncertainResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  aiTaskBatch: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AiBatchBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiBatchResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  aiTaskEvents: {
    parameters: {
      query: {
        id: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "text/event-stream": string;
        };
      };
    };
  };
  aiTaskInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AiTaskInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiTaskRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  aiTaskPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AiTaskPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiTaskPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  aiTaskResult: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AiTaskIdBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiTaskResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  aiTaskSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  aiTaskSubmit: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AiSubmitBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiReceipt"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  aiUsage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiUsageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  aiTemplatesAvailable: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiTemplatesResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  aiTemplateInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AiTemplateInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiTemplateRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  aiTemplatePage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AiTemplatePageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiTemplatePageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  aiTemplateSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AiTemplateSaveBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AiReceipt"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  aiTemplateSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  authCaptcha: {
    parameters: {
      query: {
        /** @description 用户输入的账号原文，出题和登录必须传同一个值 */
        account: string;
        /** @description 用途，后台只有 login */
        purpose: "login";
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CaptchaResultDto"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 5003：服务暂不可用 */
      503: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  authLogin: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["LoginDto"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["TokenResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 5003：服务暂不可用 */
      503: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  authLogout: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: Record<string, never> | null;
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 5003：服务暂不可用 */
      503: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  authRefresh: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["TokenResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 5003：服务暂不可用 */
      503: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  authTenantHint: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["TenantHintResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 5003：服务暂不可用 */
      503: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsChannelAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsChannelAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsChannelRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsChannelDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsChannelDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsChannelDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsChannelInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsChannelInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsChannelRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsChannelPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsChannelPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsChannelPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsChannelSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsChannelTree: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": {
          siteId: string;
        };
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsChannelTreeResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsChannelUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsChannelUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsChannelRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsContentAction: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsAction"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsContentConfig: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsSiteQuery"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsConfig"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsContentConfigure: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsDeliverySave"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsContentDetail: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsEditionQuery"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsDetail"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsContentLibrary: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsContentQuery"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsLibrary"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsContentMedia: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsMediaSave"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsMenuRead: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsMenuQuery"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsMenuView"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsContentPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsContentQuery"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsPage"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsContentReference: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsVersionQuery"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsReference"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsContentSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsDraftSave"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsMenuSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsMenuSave"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsContentSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsResult"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsContentType: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsTypeSave"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsLocaleAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsLocaleAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsLocaleRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsLocaleDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsLocaleDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsLocaleDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsLocaleInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsLocaleInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsLocaleRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsLocalePage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsLocalePageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsLocalePageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsLocaleSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsLocaleUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsLocaleUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsLocaleRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsSiteAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsSiteAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsSiteRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsSiteDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsSiteDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsSiteDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsSiteInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsSiteInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsSiteRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsSitePage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsSitePageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsSitePageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  cmsSiteSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsSiteTimeZones: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CodeTimeZoneResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  cmsSiteUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CmsSiteUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CmsSiteRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["IdBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: Record<string, never> | null;
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenDelivery: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["DeliveryReport"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  devCodegenDownload: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["IdBody"];
      };
    };
    responses: {
      /** @description 代码压缩包 */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/zip": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenFieldTypes: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SpecFieldType"][];
            message: string;
          };
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenImport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TableBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: Record<string, never> | null;
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenImportSpec: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ImportSpecBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SpecImportResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["IdBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: Record<string, never> | null;
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenList: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SpecRecord"][];
            message: string;
          };
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenImpact: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ModuleTarget"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ModuleImpact"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  devCodegenState: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ModuleApply"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ModuleImpact"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  devCodegenPlan: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlanBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PlanResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  devCodegenPlugins: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PluginSummary"][];
            message: string;
          };
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenPreview: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["IdBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: Record<string, never> | null;
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenPreviewSpec: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SpecBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SpecPreviewResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenRegister: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["RegistryBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["DeliveryReport"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  devCodegenSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SaveBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: Record<string, never> | null;
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenSaveSpec: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SaveSpecBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SpecSaveResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenSchemaSpec: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SpecBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenSync: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["IdBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: Record<string, never> | null;
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenTables: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SpecTable"][];
            message: string;
          };
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenValidateSpec: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SpecBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SpecValidationResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenWrite: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WriteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: Record<string, never> | null;
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  devCodegenWriteSpec: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WriteSpecBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SpecWriteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  fileAssetDownload: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["FileIdBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": components["schemas"]["ApiErrorBody"];
        };
      };
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": components["schemas"]["ApiErrorBody"];
        };
      };
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": components["schemas"]["ApiErrorBody"];
        };
      };
      413: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": components["schemas"]["ApiErrorBody"];
        };
      };
      503: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  fileAssetFormUpload: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "multipart/form-data": {
          /** Format: binary */
          file: Blob;
        };
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FileReceipt"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      413: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      503: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  fileAssetInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["FileAssetInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FileAssetRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  fileAssetPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["FileAssetPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FileAssetPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  fileAssetSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  fileAssetUpload: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "multipart/form-data": {
          /** Format: binary */
          file: Blob;
        };
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FileReceipt"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      413: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      503: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  fileStorageInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["StorageInfo"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  fileStorageSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["StorageSaveBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["StorageInfo"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  formDefinitionAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CreateFormBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FormDefinition"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  formDefinitionCurrentPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CurrentFormPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FormDefinitionCurrentPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  formDefinitionInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["FormDefinitionInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FormDefinitionRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  formDefinitionInspect: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["InspectFormBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["InspectFormResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  formDefinitionPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["FormDefinitionPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FormDefinitionPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  formDefinitionRevise: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ReviseFormBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FormDefinition"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  formDefinitionSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  formDefinitionSetArchived: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SetFormVersionArchivedBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SetFormVersionArchivedBody"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  formDefinitionValidate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ValidateFormBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FormValidationResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  formReferenceRead: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ReferenceRead"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ReferenceRow"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  formReferenceSearch: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ReferenceSearch"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ReferenceResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  formReferenceSources: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ReferenceSources"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  formSubmissionAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["FormSubmissionAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FormSubmissionRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  formSubmissionInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["FormSubmissionInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FormSubmissionRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  formSubmissionMine: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["MineSubmissionBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["MineSubmissionResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  formSubmissionPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["FormSubmissionPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FormSubmissionPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  formSubmissionSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  integrationAppInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["IntegrationAppInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["IntegrationAppRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  integrationAppPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["IntegrationAppPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["IntegrationAppPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  integrationAppSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["IntegrationSaveBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["IntegrationSavedResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  integrationAppSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  integrationAppSync: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["IntegrationIdBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["IntegrationSavedResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  integrationLoginExchange: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["IntegrationLoginBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["TokenResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  integrationLoginStart: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["IntegrationLoginStartBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["IntegrationLoginStartResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  integrationSyncLogInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["IntegrationSyncLogInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["IntegrationSyncLogRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  integrationSyncLogPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["IntegrationSyncLogPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["IntegrationSyncLogPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  integrationSyncLogSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  mcpConfiguration: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["McpConfigResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  mcpAccess: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["McpSaved"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  mcpDelegationSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["McpDelegationBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["McpSaved"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  mcpDelegations: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["McpDelegationResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  mcpConfigurationSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["McpConfigBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["McpSaved"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  mcpEventInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["McpEventInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["McpEventRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  mcpEventPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["McpEventPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["McpEventPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  mcpEventSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  mcpOperationListInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["McpOperationListInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["McpOperationListRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  mcpOperationListPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["McpOperationListPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["McpOperationListPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  mcpOperationListSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  mcpOperationDecide: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["McpDecisionBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["McpReceipt"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  mcpOperationDetails: {
    parameters: {
      query: {
        id: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["McpOperationResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  mcpOperations: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["McpOperationList"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  memberAccountInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["MemberAccountInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["MemberAccountRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  memberOverview: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AccountRef"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["MemberOverview"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  memberAccountPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["MemberAccountPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["MemberAccountPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  memberRevoke: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["RevokeDevice"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AccountRef"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  memberAccountSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  memberState: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["MemberState"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AccountRef"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  memberConfigure: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ClientInput"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AccountRef"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  memberClientInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["MemberClientInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["MemberClientRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  memberClientPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["MemberClientPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["MemberClientPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  memberClientSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  notifyMessageDeliveries: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["NotifyReadBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["DeliveryPage"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  notifyMessageInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["NotifyMessageInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["NotifyMessageRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  notifyMessagePage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["NotifyMessagePageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["NotifyMessagePageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  notifyMessageRead: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["NotifyReadBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["NotifyReadResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  notifyMessageReadAll: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["NotifyReadAllResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  notifyMessageReviewDelivery: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["DeliveryReviewBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["NotifyReadResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  notifyMessageSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  notifyMessageUnread: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["NotifyUnreadResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthClientDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OauthClientDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OauthClientDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  oauthClientInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OauthClientInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OauthClientRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  oauthIntegrationInfo: {
    parameters: {
      query: {
        id: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OAuthIntegrationResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthIntegrationSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OAuthIntegrationSaveBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OAuthSavedResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthClientPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OauthClientPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OauthClientPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  oauthClientSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OAuthClientSaveBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OAuthSavedResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthClientSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthScopes: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OAuthScopesResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthStatus: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OAuthStatusResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthEventInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OauthEventInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OauthEventRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  oauthEventPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OauthEventPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OauthEventPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  oauthEventSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthGrantInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OauthGrantInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OauthGrantRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  oauthLogoutDeliveries: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["LogoutDeliveriesResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthMyGrants: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OAuthMyGrantsResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthGrantPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OauthGrantPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OauthGrantPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  oauthGrantRevoke: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OAuthIdBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OAuthSavedResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthMyGrantRevoke: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OAuthIdBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OAuthSavedResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthGrantSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthSignOutApps: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OAuthSignOutResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthInteractionDetails: {
    parameters: {
      query: {
        uid: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OAuthInteractionResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthInteractionComplete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OAuthConsentBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OAuthConsentResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  oauthServiceAccountCreate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OAuthServiceAccountBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OAuthSavedResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  orderTestAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OrderTestAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OrderTestRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  orderTestDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OrderTestDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OrderTestDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  orderTestExport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OrderTestExportBody"];
      };
    };
    responses: {
      /** @description Excel / CSV 文件（CSV为UTF-8带BOM） */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
          "text/csv": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  orderTestInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OrderTestInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OrderTestRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  orderTestPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OrderTestPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OrderTestPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  orderTestReviewPlan: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OrderReviewPlan"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  orderTestSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  orderTestSubmit: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OrderReviewBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OrderReviewReceipt"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  orderTestUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OrderTestUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OrderTestRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  platformMonitorInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["RuntimeSnapshot"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  platformPackageAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlatformPackageAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PlatformPackageRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  platformPackageDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlatformPackageDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PlatformPackageDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  platformPackageExport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlatformPackageExportBody"];
      };
    };
    responses: {
      /** @description Excel / CSV 文件（CSV为UTF-8带BOM） */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
          "text/csv": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  platformPackageInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlatformPackageInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PlatformPackageRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  platformPackageMenus: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PackageMenuItem"][];
            message: string;
          };
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  platformPackagePage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlatformPackagePageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PlatformPackagePageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  platformPackageSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  platformPackageUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlatformPackageUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PlatformPackageRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  platformRealtimeInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["RealtimeConfig"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  platformRealtimeSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["RealtimeConfig"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["RealtimeConfig"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  platformRealtimeStatus: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["RealtimeStatus"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  platformRealtimeTest: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TestPush"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PushAccepted"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  platformTenantAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CreateTenantBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["TenantCreationResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  platformTenantDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlatformTenantDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PlatformTenantDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  platformTenantExport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlatformTenantExportBody"];
      };
    };
    responses: {
      /** @description Excel / CSV 文件（CSV为UTF-8带BOM） */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
          "text/csv": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  platformTenantInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlatformTenantInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PlatformTenantRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  platformTenantPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlatformTenantPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PlatformTenantPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  platformTenantSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  platformTenantUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlatformTenantUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PlatformTenantRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  platformTenantUsage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TenantIdBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["TenantUsageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  purchasingSupplierAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PurchasingSupplierAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PurchasingSupplierRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  purchasingSupplierDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PurchasingSupplierDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PurchasingSupplierDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  purchasingSupplierInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PurchasingSupplierInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PurchasingSupplierRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  purchasingSupplierPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PurchasingSupplierPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PurchasingSupplierPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  purchasingSupplierPurge: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PurchasingSupplierRecycleActionBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PurchasingSupplierDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  purchasingSupplierRecyclePage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PurchasingSupplierRecyclePageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PurchasingSupplierRecyclePageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  purchasingSupplierRestore: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PurchasingSupplierRecycleActionBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PurchasingSupplierDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  purchasingSupplierReviewPlan: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OrderReviewPlan"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  purchasingSupplierSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  purchasingSupplierSubmit: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["OrderReviewBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["OrderReviewReceipt"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  purchasingSupplierUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PurchasingSupplierUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PurchasingSupplierRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  realtimeTicket: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SocketTicket"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  sessionAuthenticatorBegin: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AuthenticatorPassword"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AuthenticatorSetup"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  sessionAuthenticatorConfirm: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AuthenticatorProof"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AuthenticatorStatus"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  sessionAuthenticatorDisable: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AuthenticatorProof"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AuthenticatorStatus"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  sessionAuthenticatorRecoveryCodes: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["AuthenticatorProof"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["RecoveryBatch"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  sessionAuthenticatorStatus: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["AuthenticatorStatus"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  sessionMenu: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["MenuResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 5003：服务暂不可用 */
      503: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  sessionPreferenceGet: {
    parameters: {
      query: {
        /** @description 小写字母开头，最多 100 字 */
        key: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PreferenceResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  sessionPreferenceDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PreferenceKeyDto"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: Record<string, never> | null;
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  sessionPreferenceSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SavePreferenceDto"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PreferenceResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  sessionProfile: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ProfileResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 5003：服务暂不可用 */
      503: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  sessionSwitchOrg: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SwitchOrgDto"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["TokenResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 5003：服务暂不可用 */
      503: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  socialBindingList: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SocialBindingsResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  socialBindingExchange: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SocialExchangeBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SocialSavedResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  socialBindingStart: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SocialStartBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SocialStartResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  socialBindingUnlink: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SocialPlatformBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SocialSavedResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  socialConfigList: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SocialAppsResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  socialConfigSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SocialConfigBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SocialSavedResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  socialLoginExchange: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SocialExchangeBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["TokenResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  socialLoginOptions: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SocialOptionsResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  socialLoginStart: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SocialStartBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SocialStartResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemCodeRuleAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemCodeRuleAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemCodeRuleRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  codeRuleBindingSet: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CodeBindingBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CodeBindingBody"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemCodeRuleDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemCodeRuleDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemCodeRuleDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  codeRuleHistory: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CodePreviewBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CodeHistoryResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemCodeRuleInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemCodeRuleInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemCodeRuleRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemCodeRulePage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemCodeRulePageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemCodeRulePageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  codeRulePreview: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CodePreviewBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CodePreviewResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemCodeRuleSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  codeRuleTimeZones: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CodeTimeZoneResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemCodeRuleUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemCodeRuleUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemCodeRuleRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  codeRuleUsageList: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CodeUsageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  codeRuleValidate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CodeRuleValidateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CodePreviewResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemCodeSequenceInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemCodeSequenceInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemCodeSequenceRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemCodeSequencePage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemCodeSequencePageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemCodeSequencePageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemCodeSequenceSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemDictItemAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemDictItemAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemDictItemRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemDictItemDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemDictItemDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemDictItemDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemDictItemExport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemDictItemExportBody"];
      };
    };
    responses: {
      /** @description Excel / CSV 文件（CSV为UTF-8带BOM） */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
          "text/csv": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemDictItemInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemDictItemInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemDictItemRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemDictItemPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemDictItemPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemDictItemPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemDictItemSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemDictItemUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemDictItemUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemDictItemRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemDictTypeAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemDictTypeAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemDictTypeRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemDictionaryOptions: {
    parameters: {
      query: {
        code: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["DictionaryOptions"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemDictTypeDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemDictTypeDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemDictTypeDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemDictTypeExport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemDictTypeExportBody"];
      };
    };
    responses: {
      /** @description Excel / CSV 文件（CSV为UTF-8带BOM） */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
          "text/csv": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemDictTypeInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemDictTypeInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemDictTypeRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemDictTypePage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemDictTypePageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemDictTypePageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemDictTypeSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemDictTypeUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemDictTypeUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemDictTypeRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemFieldPermRegistry: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FieldPermRegistryDto"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 5003：服务暂不可用 */
      503: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemFieldAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemFieldAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemFieldRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemFieldDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemFieldDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemFieldDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemFieldInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemFieldInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemFieldRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemFieldOverview: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FieldConfigurationOverview"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemFieldPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemFieldPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemFieldPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemFieldSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SaveFieldConfigurations"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FieldConfigurationResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemFieldSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemFieldUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemFieldUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemFieldRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemLoginLogExport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemLoginLogExportBody"];
      };
    };
    responses: {
      /** @description Excel / CSV 文件（CSV为UTF-8带BOM） */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
          "text/csv": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemLoginLogInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemLoginLogInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemLoginLogRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemLoginLogPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemLoginLogPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemLoginLogPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemLoginLogSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemMenuAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemMenuAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemMenuRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemMenuDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemMenuDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemMenuDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemMenuExport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemMenuExportBody"];
      };
    };
    responses: {
      /** @description Excel / CSV 文件（CSV为UTF-8带BOM） */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
          "text/csv": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemMenuInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemMenuInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemMenuRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemMenuPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemMenuPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemMenuPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemMenuSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemMenuTree: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemMenuTreeResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemMenuUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemMenuUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemMenuRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemOperationLogExport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemOperationLogExportBody"];
      };
    };
    responses: {
      /** @description Excel / CSV 文件（CSV为UTF-8带BOM） */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
          "text/csv": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemOperationLogInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemOperationLogInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemOperationLogRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemOperationLogPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemOperationLogPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemOperationLogPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemOperationLogSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemOrgAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemOrgAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemOrgRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemOrgDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemOrgDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemOrgDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemOrgExport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemOrgExportBody"];
      };
    };
    responses: {
      /** @description Excel / CSV 文件（CSV为UTF-8带BOM） */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
          "text/csv": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemOrgInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemOrgInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemOrgRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemOrgPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemOrgPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemOrgPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemOrgSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemOrgTree: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemOrgTreeResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemOrgUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemOrgUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemOrgRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemPageConfigInfo: {
    parameters: {
      query: {
        /** @description 资源（权限码前缀） */
        resource: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: Record<string, never> | null;
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemPageConfigCatalog: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PageConfigCatalogDto"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 5003：服务暂不可用 */
      503: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemPageConfigHistory: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["HistoryBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ConfigHistoryPage"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemPageConfigHistoryInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["HistoryInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: Record<string, never> | null;
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemPageConfigReset: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["VersionBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: Record<string, never> | null;
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemPageConfigRestore: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["RestoreBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: Record<string, never> | null;
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemPageConfigSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SaveBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: Record<string, never> | null;
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemParameterAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemParameterAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemParameterRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemParameterDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemParameterDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemParameterDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemParameterExport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemParameterExportBody"];
      };
    };
    responses: {
      /** @description Excel / CSV 文件（CSV为UTF-8带BOM） */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
          "text/csv": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemParameterInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemParameterInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemParameterRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemParameterPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemParameterPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemParameterPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemParameterSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemParameterUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemParameterUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemParameterRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemRoleGrantablePermissions: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["GrantablePermissionList"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemPermissionList: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PermissionList"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemRoleFieldAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemRoleFieldAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemRoleFieldRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemRoleFieldDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemRoleFieldDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemRoleFieldDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemRoleFieldInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemRoleFieldInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemRoleFieldRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemRoleFieldOverview: {
    parameters: {
      query: {
        roleId: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FieldConfigurationOverview"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemRoleFieldPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemRoleFieldPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemRoleFieldPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemRoleFieldSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SaveRoleFieldConfigurations"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["FieldConfigurationResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemRoleFieldSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemRoleFieldUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemRoleFieldUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemRoleFieldRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemRoleAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemRoleAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemRoleRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemRoleDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemRoleDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemRoleDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemRoleExport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemRoleExportBody"];
      };
    };
    responses: {
      /** @description Excel / CSV 文件（CSV为UTF-8带BOM） */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
          "text/csv": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemRoleInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemRoleInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemRoleRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemRolePage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemRolePageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemRolePageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemRoleSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemRoleUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemRoleUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemRoleRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserRoleAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserRoleAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemUserRoleRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserRoleDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserRoleDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemUserRoleDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserRoleExport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserRoleExportBody"];
      };
    };
    responses: {
      /** @description Excel / CSV 文件（CSV为UTF-8带BOM） */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
          "text/csv": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserRoleInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserRoleInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemUserRoleRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserRolePage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserRolePageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemUserRolePageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserRoleSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemUserRoleUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserRoleUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemUserRoleRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserSupervisorAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserSupervisorAddBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemUserSupervisorRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserSupervisorDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserSupervisorDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemUserSupervisorDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserSupervisorExport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserSupervisorExportBody"];
      };
    };
    responses: {
      /** @description Excel / CSV 文件（CSV为UTF-8带BOM） */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
          "text/csv": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserSupervisorInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserSupervisorInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemUserSupervisorRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserSupervisorPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserSupervisorPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemUserSupervisorPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserSupervisorSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemUserSupervisorUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserSupervisorUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemUserSupervisorRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserAvatar: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": Blob;
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserChangeAvatar: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ChangeSystemAvatar"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemSelfAccount"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserChangePassword: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ChangeSystemPassword"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemMutationResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserCreate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CreateSystemUser"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemMutationResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserDelete: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserDeleteBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemUserDeleteResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserExport: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserExportBody"];
      };
    };
    responses: {
      /** @description Excel / CSV 文件（CSV为UTF-8带BOM） */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Blob;
          "text/csv": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4029：请求太频繁或输错次数过多，data.retryAfterSeconds 是多少秒后再试 */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemUserRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserMe: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemSelfAccount"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemUserPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemUserPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserResetPassword: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ResetSystemPassword"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemMutationResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  systemUserUpdate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SystemUserUpdateBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemUserRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserUpdateProfile: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["UpdateSystemProfile"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemSelfAccount"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  systemUserUploadAvatar: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "multipart/form-data": {
          /** Format: binary */
          file: Blob;
          version: number;
        };
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SystemSelfAccount"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4001：没有登录、访问令牌无效或会话已失效 */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 头像文件超过大小限制 */
      413: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
    };
  };
  taskCompositionHistory: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["HistoryQuery"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CompositionHistory"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  taskCompositionOperations: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CompositionFilter"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CompositionPage"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  taskCompositionOperationsHistory: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["HistoryQuery"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CompositionHistory"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  taskCompositionPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CompositionFilter"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CompositionPage"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  taskCompositionRequest: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CompositionRef"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CompositionStatus"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  taskCompositionResume: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CompositionRef"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CompositionStatus"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  crudImportDownload: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ImportReference"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ImportDownload"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  crudImportHistory: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ImportResource"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ImportHistory"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  crudImportPreview: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ImportFile"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ImportPreview"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  crudImportRetry: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ImportReference"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ImportReceipt"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  crudImportStatus: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ImportReference"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ImportReceipt"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  crudImportSubmit: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ImportSubmit"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ImportReceipt"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  crudImportTemplate: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ImportResource"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ImportDownload"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  taskPlanDetail: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlanRef"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PlanDetail"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  taskPlanOptions: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["JobOptions"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  taskPlanPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TaskPlanPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["TaskPlanPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  taskPlanPreview: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ScheduleRule"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SchedulePreview"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  taskPlanRun: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlanRef"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PlanResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  taskPlanSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlanInput"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PlanResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  taskPlanSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  taskPlanToggle: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PlanRef"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["PlanResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  taskRunPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TaskRunPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["TaskRunPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  taskRunSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  taskRunStats: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["QueueStats"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  workflowDefinitionAdd: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["CreateWorkflowBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowDefinition"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowDefinitionAvailable: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowAvailableBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowAvailableResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  workflowDefinitionHooks: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowHooks"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  workflowDefinitionInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowDefinitionInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowDefinitionRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowDefinitionInspect: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["InspectWorkflowBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowInspection"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowDefinitionPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowDefinitionPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowDefinitionPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowDefinitionPublish: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["PublishWorkflowBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowDefinition"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowDefinitionRevise: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ReviseWorkflowBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowDefinition"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowDefinitionSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  workflowDefinitionSources: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowSources"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  workflowDirectoryOrganizations: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowDirectoryOrganizations"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  workflowDirectoryPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowDirectoryBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowDirectoryResult"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  workflowInstanceAttachment: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowAttachmentBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowInstanceDocument: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowDocumentBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowDocumentResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowInstanceDraftInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowDocumentBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ApplicationDraftRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowInstanceDraftPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ApplicationDraftPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ApplicationDraftPage"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  workflowInstanceDraftSave: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ApplicationInput"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["ApplicationDraftRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowInstanceFormAttachment: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["FormAttachmentBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": Blob;
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/octet-stream": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowInstanceInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowInstanceInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowInstanceRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowInstancePage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowInstancePageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowInstancePageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowInstancePreview: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowPreviewBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowDocumentResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowInstanceResubmit: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ResubmitWorkflowBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowInstance"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowInstanceSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  workflowInstanceStart: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["StartWorkflowBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowInstance"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowInstanceStartApplication: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ApplicationInput"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowInstance"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowInstanceSubmissionHistory: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["SubmissionHistoryBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["SubmissionHistory"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowInstanceUrge: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowInstanceActionBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowInstance"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowInstanceWithdraw: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowInstanceActionBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowInstance"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowRecordInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowRecordInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowRecordRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowRecordPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowRecordPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowRecordPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowRecordSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  workflowTaskApprove: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ApproveWorkflowBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowInstance"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowTaskClaim: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ClaimBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["QueueResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowTaskDelegation: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["DelegationView"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowTaskHandover: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["HandoverBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["QueueResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowTaskInfo: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowTaskInfoBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowTaskRow"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowTaskPage: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["WorkflowTaskPageBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowTaskPageResult"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowTaskQueue: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["QueueQuery"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["QueuePage"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowTaskRecall: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["RewindWorkflowBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowInstance"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowTaskReject: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["ApproveWorkflowBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowInstance"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowTaskRework: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["RewindWorkflowBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowInstance"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowTaskSaveDelegation: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["DelegationBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["DelegationView"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
  workflowTaskSchema: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["CrudSchema"];
            /** @example ok */
            message: string;
          };
        };
      };
    };
  };
  workflowTaskTransfer: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        "application/json": components["schemas"]["TransferWorkflowBody"];
      };
    };
    responses: {
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": {
            /** @enum {integer} */
            code: 1000;
            data: components["schemas"]["WorkflowInstance"];
            /** @example ok */
            message: string;
          };
        };
      };
      /** @description 4000：参数有误、唯一冲突等，字段错误在 data.errors */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4003：没有权限 */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4004：数据不存在或无权访问 */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
      /** @description 4009：数据已被他人修改，请刷新后重试 */
      409: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          "application/json": components["schemas"]["ApiErrorBody"];
        };
      };
    };
  };
}
