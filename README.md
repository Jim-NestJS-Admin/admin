# jim-nestjs-admin

在包含通用服务能力的配套源码中，**开发工具 → 代码生成** 可以勾选「生成可独立部署的计算服务」。用平台账号在 **平台管理 → 运行监控** 查看当前宿主的实际目标、版本和在途调用。切换由有权限的运维人员通过服务端 CLI 执行。

In matching source checkouts, select **Generate a standalone-capable calculation service** in the generator. Platform administrators can inspect active targets, versions and in-flight calls under **Platform → Runtime monitor**. Operators switch routes using the server CLI.

[插件管理](https://jim-nestjs-admin.github.io/doc/modules/plugins.html)位于 **平台管理 → 插件管理**。上传受信任的 `.jim` 包，核对版本、摘要和资源后安装、启用。给业务角色授权后重新登录即可打开资源页面。停用再卸载会移除托管包，保留业务表和数据。[插件开发](https://jim-nestjs-admin.github.io/doc/modules/plugin-development.html)可从代码生成器的「导出插件声明」开始，下载的 `plugin.json` 需复核、打包和签名。

Open [Platform → Plugin management](https://jim-nestjs-admin.github.io/doc/en/modules/plugins.html) to upload a trusted `.jim` package. Review its version, digest and resources before installing and enabling it. Grant the business role access and sign in again. Disabling and uninstalling removes managed packages and retains tables and records. Start [plugin development](https://jim-nestjs-admin.github.io/doc/en/modules/plugin-development.html) with **Export plugin manifest** in the generator. Review, package and sign the downloaded `plugin.json`.

**Jim NestJS Admin v1.1.0** · [四仓配套版本](https://jim-nestjs-admin.github.io/doc/changelog/releases.html) · [Compatible versions](https://jim-nestjs-admin.github.io/doc/en/changelog/releases.html)

**[本机快速启动](#快速开始)** · [使用现有 MySQL、Redis 或 Docker](https://jim-nestjs-admin.github.io/doc/guide/start.html) · [Run locally](https://jim-nestjs-admin.github.io/doc/en/guide/start.html)

基于 Pure Admin 国际化精简版 6.2.0，保留[上游版权声明](LICENSE)。
Based on Pure Admin 6.2.0 with [upstream attribution](LICENSE).

## 验收第一个页面 / Verify your first page

按[创建指南](https://jim-nestjs-admin.github.io/doc/cli/create.html)生成资料条目。提交后端契约后运行 `pnpm gen:api` 和 `pnpm typecheck`。用已授权的租户在“业务模块 → 资料条目”新增合成记录，切换英文并缩到 390 px，核对详情系统字段。撤权后用旧会话复验列表、详情和导出。

Follow the [setup guide](https://jim-nestjs-admin.github.io/doc/en/cli/create.html). Generate the client after committing the server contract. Verify **Business modules → Entry** in both languages. If the wizard skips manual edits, review the diff, merge your changes and preview again. Successful writes remain on disk.

生成器预览跟随界面语言。切换语言后重新预览，核对 SQL 和文件清单。遇到跳过或失败，先保留手改，再决定是否重试。

After switching languages, preview again to refresh the SQL notes and manual steps. Review the file list before confirming a write.

## 可选演示 · 复查采购单金额 / Optional purchase exercise

按[采购实战](https://jim-nestjs-admin.github.io/doc/examples/orders.html#receiving)生成独立页面。在中文桌面和英文窄屏核对退回前的 2.80 与改量后的 5.30。小计或合计越界时显示占位符。历史小计受限时不能通过数量和单价补算。

Follow the [purchase exercise](https://jim-nestjs-admin.github.io/doc/en/examples/orders.html#receiving). Compare both revisions at desktop and phone widths. Run `node --test test/review-lines.test.mjs` for overflow and protected snapshot fields.

## 第一个业务页面 / First business page

用设备领用示例验证申请、退回、重提和审批。归还另建申请，核对原单后按版本修改台账位置。检查桌面和窄屏的更多操作菜单。WebSocket 握手 10 秒未收到 `ready` 时关闭连接。允许重连时沿用同源取票和退避，业务写请求不会随连接恢复而重放。

Use two accounts to test checkout, revision and return. The custodian verifies the original request before updating the location. A WebSocket that never reaches `ready` closes after 10 seconds. Reconnection uses a fresh ticket on the same origin.

[客户档案练习](https://jim-nestjs-admin.github.io/doc/quick/extend.html)覆盖双租户、脱敏与撤权。切换中英文时，已登记的表头和表单标签随语言更新，原搜索、分页和草稿保留。请先在后端保存生成的接口契约，再运行客户端生成命令。

[Customer exercise](https://jim-nestjs-admin.github.io/doc/en/quick/extend.html) covers two tenants, masking and revocation. Switching languages updates registered column and form labels while keeping filters, pagination and drafts. Commit the exported contract in the backend before generating the client.

[设备台账教程](https://jim-nestjs-admin.github.io/doc/quick/manual.html)给出完整页面和授权步骤。生成页的 `addDefaults` 只用于新增。编辑关闭状态、切换语言、保留自定义字段名和旧租户套餐授权都要单独验证。

[Build the device register](https://jim-nestjs-admin.github.io/doc/en/quick/manual.html) and verify add-only switch defaults, disabled values on edit, localized and custom labels, and existing tenant plans.

[开发手册](https://jim-nestjs-admin.github.io/doc/frontend/frontend.html) · [组件](https://jim-nestjs-admin.github.io/doc/components/library.html) · [Docker](https://jim-nestjs-admin.github.io/doc/deployment/docker.html) · [1Panel](https://jim-nestjs-admin.github.io/doc/deployment/panel.html)

## 单机部署与验收 / Single-host deployment

镜像构建只为公开的 `dist` 补足读取和目录遍历权限。若页面无法启动，检查 `/platform-config.json` 是否返回 200 和有效 JSON。不要放宽环境文件或私钥的权限。

The Docker build makes the public `dist` tree readable by Nginx. Check that `/platform-config.json` returns HTTP 200 and valid JSON. Keep environment files and private keys restricted.

1Panel 使用[路径编排](https://jim-nestjs-admin.github.io/doc/deployment/panel.html)时，先核对项目名、内外两层证书和 WebSocket 转发。升级后复测旧会话、私有下载和生产菜单。跨机入口另见[多实例指南](https://jim-nestjs-admin.github.io/doc/deployment/scale.html)。 运行后用 `node deploy/stack/panel.mjs --status`（在 server 目录）核对迁移、挂载、标签与四个常驻服务。双上游示例见 `server/deploy/ha/`。实时取票遇网络故障或 502、503、504 时退避重试，拒绝、限流及会话切换不走快速重试。

For [1Panel](https://jim-nestjs-admin.github.io/doc/en/deployment/panel.html), verify the project name, both TLS layers and WebSocket forwarding. Recheck an existing session, private downloads and production menus after upgrading. Run `node deploy/stack/panel.mjs --status` in server. Use `server/deploy/ha/` for two upstreams. Ticket requests use backoff on network or gateway failures. Permission denials, throttling and session changes do not trigger fast retries.

管理端与 server 并排检出。在 server 运行 `node deploy/stack/configure.mjs https://admin.example.org:8443 release-1`，按部署手册准备 TLS，然后在 `server/deploy/stack` 执行 `docker compose build api web` 和 `docker compose up --no-build -d --wait`。前端镜像只包含静态产物，配套 Compose 挂载 Nginx 网关。已有项目保留 Node 和 Vite 的开发方式。

Build the matching admin and server revisions side by side. The stack mounts the HTTPS gateway with same-origin API, WebSocket and streaming routes. Do not bake secrets or local proxy URLs into the frontend. Keep both image tags for [rollback](https://jim-nestjs-admin.github.io/doc/en/deployment/rollback.html).

`test/live-menu.mjs` 默认验证开发租户。隔离 HTTPS 模式需显式设置 `JIM_LIVE_TLS=1`、`JIM_LIVE_MENU=1`、`JIM_LIVE_PORT`、回环 DB 与 Redis、`DB_NAME=jim_admin`、以 stack 开头的专用 Redis 前缀和两份独立的临时初始化密码。仅限一次性测试环境。完整示例组合下每种语言检查默认租户 42 个菜单、平台 47 个菜单，订单测试入口必须不可见。

镜像安装依赖前必须复制 `patches/`，并保留与锁文件匹配的补丁。Keep the tracked pnpm patches in the Docker build context. The production menu check excludes the test order page.

基于 **Vue 3 + Element Plus** 的后台管理前端，配套 [jim-nestjs-admin-server](https://github.com/Jim-NestJS-Admin/server)（NestJS）使用。界面底座来自 [Pure Admin](https://github.com/pure-admin/pure-admin-thin)（国际化精简版），在此之上实现了通用 CRUD 页面、字段权限、在线页面配置和代码生成器。

[首次运行](https://jim-nestjs-admin.github.io/doc/start.html) · [功能地图](https://jim-nestjs-admin.github.io/doc/modules.html) · [开发 Skills](https://github.com/Jim-NestJS-Admin/skills)

## 功能特性

- **接口代码自动生成**：从后端 OpenAPI 生成类型安全的请求函数和权限常量，不手写接口
- **通用 CRUD 页面**：工具栏（按钮组 + 搜索 + 高级查询 + 列设置）、表格、分页的统一布局；可选左侧树
- **主子表编辑**：抽屉里主表表单 + 子表可编辑表格，一次保存，出错行标红
- **权限**：菜单由后端下发，按钮用 `v-perm` 控制；字段按角色可编辑 / 只读 / 脱敏 / 隐藏
- **在线页面配置**：管理员拖拽调整字段、列表列和表单，保存即生效，可恢复默认和查看历史版本
- **代码生成器**：分步配置字段，选单表 / 树表 / 主子表模板，一次生成前后端代码（仅开发环境）
- **系统管理**：用户、角色、组织、菜单、字典、参数、操作日志、登录日志
- **会话安全**：访问令牌只放内存不落盘；多标签页刷新令牌单飞协调；图形验证码登录
- **业务单据与审批** 在列表送审，从消息中心办理，在同一抽屉核对业务快照、流程进度和历次送审。
- **站点与会员** 管理多站点、多语言内容和独立会员的登录设备。
- **文件与任务** 支持私有文件预览、存储设置、定时任务和执行记录。
- **中英双语**，页面响应式适配手机

## 技术栈

Vue 3.5 · Element Plus 2 · Vite 7 · TypeScript · Pinia · Vue Router · vue-i18n · Tailwind CSS

## 快速开始

先按[后端快速开始](https://github.com/Jim-NestJS-Admin/server#快速开始)下载同级的 `server`、`admin` 并启动后端。后端的 `pnpm setup:local` 已生成 `admin/.env.local`，端口为 8851，代理目标为 `http://127.0.0.1:3000`。在两个项目的父目录打开第二个终端。

Follow the [local setup guide](https://jim-nestjs-admin.github.io/doc/en/guide/start.html) for the sibling server and admin directories. The server wizard creates `admin/.env.local`. Open a second terminal in the parent directory.

```bash
cd admin
pnpm install --frozen-lockfile
pnpm dev
```

打开 [本地后台](http://127.0.0.1:8851)，租户填 `default`、账号填 `admin`，密码见本机 `server/.env` 的 `BOOTSTRAP_PASSWORD`。进入 **系统配置 → 字典管理** 核对字典列表。若仅下载前端，请在 `.env.local` 配置 `VITE_ADMIN_PROXY_TARGET`，指向可信开发后端，并核对后端的 `AUTH_ADMIN_ORIGINS`。前端配置中不要放密钥。

Sign in with tenant `default`, account `admin` and the private `BOOTSTRAP_PASSWORD` from `server/.env`. Verify **System settings → Dictionaries**. Frontend-only users can set `VITE_ADMIN_PROXY_TARGET` in `.env.local` to a trusted development server. Keep all secrets out of frontend files.

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `pnpm dev` | 开发模式（http://127.0.0.1:8851） |
| `pnpm build` | 生产构建并校验产物 |
| `pnpm preview` | 预览生产构建（http://127.0.0.1:8852） |
| `pnpm lint` / `pnpm typecheck` | 代码检查 / 类型检查 |
| `pnpm test` | 测试 |
| `pnpm gen:api` | 从后端 OpenAPI 生成接口代码（默认读 `../server/openapi/admin.json`） |
| `pnpm gen:api:check` | 检查生成的接口代码是否与快照一致 |

`src/api/` 下的文件由 `pnpm gen:api` 生成，请勿手改。

## 业务单据审批

配套后端导出 OpenAPI 后，在 admin 目录执行 `pnpm gen:api` 和 `pnpm gen:crud-schema`。新模块使用 [ReviewCrudPage](src/views/workflow/ReviewCrudPage.vue) 接入列表，在 [navigation.ts](src/platform/navigation.ts) 登记页面组件。

1. 以 `asset/access` 为例，在 `locales/zh-CN.yaml` 和 `locales/en.yaml` 中配置 `documents.asset.access.title` 和业务字段。默认菜单与页面共用标题，管理员改名后保留自定义名称。审计列复用 `businessDoc.fields`。
2. 打开「审批进度 → 历次送审」，对照驳回时和修正后的快照。展开记录会重新检查权限。申请人及所属组织取自 `_display`，缺少显示值时不要拼接用户或组织编号。
3. 切换英文并缩窄至 390px，核对菜单、创建时间、审批状态、换行及完整记录。验证其他组织不能读取受限记录。

[操作与接入示例](https://jim-nestjs-admin.github.io/doc/starter.html)

### 带明细的领用单

后端使用 `supply.json` 生成的 `review.document.json` 声明明细资源和数量、单价字段。在两个语言包中维护 `documents.supply.request.lines` 下的 title、item、quantity、unitPrice。编辑时看预计合计，保存后以服务端的 reviewTotal 为准。详情、送审预览与历次送审共用 BusinessDocument。旧稿只读本次获准查看的快照，手机端逐行展示。

验收时用 5 × 28.50 和 10 × 3.25 送审。驳回后把第一行数量改为 4，再提交。审批进度中的两次送审应分别显示 175.00、146.50。接口或菜单缺失时先在 server 中运行 `pnpm jim doctor`，再核对角色、套餐及已发布的流程。

## 在向导中配置业务审批

进入 **开发工具 → 代码生成 → 选项**，为单表或一主一子模块打开「业务单据审批」。向导会启用组织数据范围和软删除。缺少 `enabled` 时点「补充启用字段」。选择公开、必填的主单字段，再为明细选择公开的快照字段。设备巡检只需项目和结果。需要计价时，成对选择数量和单价，把数量映射到整数，单价映射到两位小数金额。取消选中会清空对应映射。服务端校验通过后再预览。

历史配置重新打开会保留 `reviewFields` 和 `reviewLines`。需要切换模板时先关闭审批。生成代码不会自动执行迁移、授予菜单或发布流程。可在相邻后端目录运行 `pnpm jim read approval` 查看离线指南。

## 参与贡献

欢迎提交 Issue 和 Pull Request，请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。发现安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。

## 致谢

- [Pure Admin](https://github.com/pure-admin/vue-pure-admin)：本项目的界面底座

## 许可证

[MIT](LICENSE)。本项目基于 Pure Admin（MIT，© pure-admin）修改，保留其原始版权声明。

## 用 MCP 接入生成模块

按 [MCP 开发入门](https://jim-nestjs-admin.github.io/doc/connect.html) 连接本地开发工具。server、admin 需同级，先从 server 预览 `pnpm jim install spec.json`。确认应用后检查 `src/platform/installed.ts` 的静态页面入口、中文标题和英文默认译名。不要直接编辑生成文件。同步契约、菜单和授权后重建并重启，分别用两种语言核对菜单和审批详情。

业务 MCP 待确认操作会显示送审单据、冻结版本、流程版本和可见字段。确认只触发送审，审批结果在审批工作台查看。

### 已登记模块升级

先用本地 MCP 的 plan_upgrade 和 preview_spec 对比变更，保留手改文件。重新登记后，明细标题和字段从 `documents.模块.业务.lines` 读取，生成文案只补缺项。中英文覆盖写入 locales 对应语言文件。分别检查列表、审批历史和窄屏详情。停用后才可通过 jim install 的 --uninstall 移除静态登记，旧菜单和权限另行核对。业务 MCP 的审批统计仅涵盖本人任务。[开发步骤](https://jim-nestjs-admin.github.io/doc/codegen.html)

## 审批交接与消息

- **审批工作台 → 待办认领与交接** 和 **我的消息 → 我的待办** 共用同一认领抽屉。普通候选人只能认领自己的候选任务。管理员另可按组织查看异常待办及交接在办任务。
- 流程设计器可开启候选人认领、按修改字段重审，审批及抄送节点可选择通知渠道。消息内打开审批单后，点击发送图标查看投递记录。
- [中文操作指南](https://jim-nestjs-admin.github.io/doc/workflow.html#continuity) · [English guide](https://jim-nestjs-admin.github.io/doc/en/workflow.html#continuity)。需要配套后端接口。更新契约后执行 `pnpm gen:api` 和 `pnpm typecheck`。

### 我的授权与调岗交接

- 在「个人中心 → 我的授权」使用「退出所有 SSO 应用」。确认后刷新列表并显示失效授权数，保留后台登录和 MCP 授权。应用应在下次身份检查失败时退出，未接入检查的应用无法由后台清除其本地 Cookie。
- 调岗后由原组织管理员在审批工作台查异常待办，选择仍有本组织审批权限的成员并填写原因。核对交接记录，再由新办理人在收件箱办理。外部送达单独核实。
- 开发 MCP 的 `preview_install` 可预览可选依赖与旧页面接管。检查 `src/platform/navigation.ts` 和 `src/platform/installed.ts` 不重复登记。用 `plan_pipeline` 校验跨模块读取顺序，权限与恢复检查由宿主执行。

### 检查业务模块

在启用代码生成的开发环境，进入「开发工具 → 代码生成 → 模块清单」。按名称、权限码或字典搜索，展开查看依赖、暂停的操作及菜单路径。页面沿用 `dev:codegen:list`，仅供核对。缺少可选模块时，受影响的按钮随会话权限隐藏。角色授权仍由后端校验。参见[采购和库存示例](https://jim-nestjs-admin.github.io/doc/codegen.html#plugin-list)。

### 查看模块依赖与停用影响

在开发环境进入「开发工具 → 代码生成 → 模块清单 → 依赖关系」。从左向右读，实线为必选，虚线为可选。选中内容管理可看到会员需要先停用。采购将库存声明为可选依赖后，选择库存可查到可能受限的采购模块。切回列表查看具体权限。

此页面只读。内置模块用后端 `pnpm jim profile` 查看保留项，生成模块用 `pnpm jim install spec.json` 预览。归档与恢复需要重新构建、迁移和同步菜单。重新登录检查按钮和角色授权。跨模块写入计划仅由可信后端执行。

### 任务中心 → 编排监控

[监控页](src/views/task/composition.vue) 按当前账号、租户和组织展示执行记录。选择「已暂停」查看未完成步骤和失败原因。窄屏自动切换为卡片。恢复前先处理故障，再核对编号和状态并二次确认。已提交步骤不会重新执行，补偿中的任务继续补偿。

- 先确认后端已执行 `1814906215548`、同步菜单并重启。查看需要 `task:composition:page`，恢复另需 `task:composition:resume`、业务模块注册的恢复器和原动作权限。界面仅回传记录编号和版本。
- 空列表先核对执行者和当前组织。平台账号的当前组织可能为空，不能直接用用户资料里的默认组织代替。新建项目可用开发 MCP 的 `preview_module_sync` 查看声明差异，在 server 用 `pnpm jim sync --check` 检查登记，再在 admin 执行 `pnpm gen:api`。
- [并行调拨与恢复步骤](https://jim-nestjs-admin.github.io/doc/codegen.html#parallel-transfer) · [English](https://jim-nestjs-admin.github.io/doc/en/codegen.html#parallel-transfer)

### 模块状态与执行历史

1. 在启用开发工具且配置本地两端源码目录的环境，打开「开发工具 → 代码生成 → 模块清单」。展开有声明的模块，选择目标状态，点击「预览影响」。保存需要 `dev:codegen:write` 和二次确认，只写入目标声明。先运行 `pnpm jim sync` 核对整批影响，确认登记、迁移、同步菜单、构建和重启后再复查。
2. 后端迁移至 `1814906215549` 后，打开「任务中心 → 编排监控 → 执行历史」。按时间倒序查看本人在当前组织的失败、重试、提交、恢复和补偿。每次加载最多 20 条，旧任务可能没有历史。

### 开发者安装与编排

开发环境启用代码生成器后，打开「开发工具 → 代码生成 → 模块安装」。核对依赖、变更文件和受影响权限，再确认登记。页面只更新源码，数据库操作须在 server 核实本机库后执行。同步契约后在 admin 执行 `pnpm gen:api` 和 `pnpm gen:crud-schema`，重启并重新登录。

「步骤编排」支持导入 plan.json、拖动或用箭头排序、设置条件与重试、预览并行批次和补偿顺序。导出前按业务宿主重选必经步骤，页面不会执行计划。「任务中心 → 编排监控」可筛选异常。运维申请恢复后，原办理人在原组织的「我的任务」中查看历史并确认恢复。

## 认证器与交付检查

后端迁移并配置 AUTH_TOTP_KEY 后，进入「个人中心 → 账号安全 → 绑定认证器」。输入当前密码，用手机扫码并填入六位动态码。qrcode.vue 在浏览器本地绘制二维码，五分钟内完成绑定。绑定或解除都会使旧后台会话失效。重新登录时等下一组新码，未绑定的账号可留空。第三方登录不能绕过动态码。统一退出入口在「我的授权」，后端可选配置同源 SSO 退出通知。

先在同级 server 构建并运行 `pnpm jim readiness` 或调用开发 MCP 的 `inspect_readiness`。新项目 `jim init` 的 `--setup --apply` 会生成本地代理配置。接口变更后在 admin 执行 `pnpm gen:api`、`pnpm gen:api:check`、`pnpm typecheck`、`pnpm test`、`pnpm build` 和 `pnpm smoke:production`。最后从 server 运行 `pnpm jim release-check .env.production` 核对候选配置、产物和契约。

## 丢失认证器和退出状态

后端应用迁移 `1814906215552` 后，在「个人中心 → 账号安全」用当前密码和新的动态码生成 8 个恢复码，离线保存。登录时可在动态码框输入一个恢复码。旧会话失效，本次登录不持久化，10 分钟内可换绑新手机。换绑后重新生成并保存新码。没有有效恢复方式请联系管理员。

在「我的授权 → 退出投递记录」查看最近 50 条 SSO 通知和重试时间。已撤销数量和通知送达数量分开看。

开发时复用 `useCrudQuery`、`useCrudTable` 和 `useCrudDetails`，分别核对组织条件、普通与虚拟表的固定列、详情字段权限。代码生成向导的预览与写入由 `useSpecDelivery` 管理，先检查新增、覆盖和跳过数量，指纹变化后重新确认覆盖。

## 为 CRUD 开启 Excel 导入

在生成器选择单表，在「选项」勾选可导入字段，包含所有没有默认值的必填列。服务端迁移、同步 API 并启用模块后，拥有新增权限的账号在列表工具栏看到「导入」。普通列表复用 `CrudImport.vue`，导出由 `useCrudExport.ts` 处理，保持原有可见列、筛选条件与字段权限。

从供应商页下载模板。第一行保留 `name` 和 `enabled`，下一行填写测试名称和 `是`。选择单工作表 XLSX，最多 10,000 行和 2 MiB。预览只展示前五行，整表有错误时下载报告，修正后重新选择。确认后可关闭弹窗，从「最近的导入任务」查看结果。业务冲突只补失败行，中断任务从上次进度继续。

### 导入巡检单和送审

在主子表向导中选择一个明细表，再分别选择主表和明细导入字段。下载模板，每行一项检查，同一单据重复填写相同的 `_group` 文本和主表值，允许换列。预览显示原始明细，任务进度按单据计。巡检只选择明细快照字段，核价单才同时指定数量和单价。

订单、供应商和生成的业务审批共用 `BusinessDocument.vue`。送审、提交预览及历史详情按容器宽度排列短字段，多行或长文本独占一行。修改后用 325、478 和 780 像素容器检查金额、单列、明细和字段脱敏。可在并排的 server 运行 `pnpm jim impact admin/src/components/Crud/BusinessDocument.vue`，再用 `pnpm jim verify` 检查两端。

### 表格操作列

通过 `extraRowActions` 扩展通用操作，或用 `rowActions` 自定义整列。宽屏最多两个常用操作，手机和窄栏最多一个，其他操作进入「更多」。见[操作列示例](https://jim-nestjs-admin.github.io/doc/crud.html#row-actions)。

### 分栏和共享界面

字典和页面配置通过 `useSplitLayout` 按容器宽度切换上下布局。CRUD 的树、全屏、搜索重置由 `useCrudLayout` 管理，普通表和虚拟表共用操作列策略。用中英文分别检查窄栏、只读状态、滚动关闭菜单与键盘焦点。生成器的 `useSpecValidation` 在改动、退出和切换会话时取消旧校验。

公共请求使用 `@/platform/useRequestScope`。内容引用使用 `@/components/ContentReference.vue`，审批快照位于 `src/views/workflow/ReviewSnapshot.vue`。从后端运行 `pnpm jim review` 或 `pnpm jim impact admin/src/router/static.ts`，再实测登录、动态菜单和标签页恢复。[依赖审查](https://jim-nestjs-admin.github.io/doc/mcp-development.html#dependency-review)

全新目录运行 `pnpm gen:api:check` 时，来源路径和 OpenAPI 摘要都匹配才复用清单中的版本。生成有改动的契约仍须先确认后端提交号。

### 导航页面回归

在安装 Playwright 和 Chromium 的验收环境运行 `node test/page-matrix.browser.mjs`。使用系统 Chrome 时设置 `JNA_BROWSER_CHANNEL=chrome`。本机测试入口读取内置导航，使用合成记录、内存路由和真实权限指令，阻断非测试请求。覆盖宽窄屏、中英文、操作与只读角色。用户额外安装的业务模块需要单独准备夹具。

`useCrudActions` 负责普通表和虚拟表的行操作及二次确认。确认期间刷新列表或撤权应阻止提交。用 `node test/crud-layout.browser.mjs` 验证滚动换行、分栏和权限变化。规格向导用 `useSpecSources` 加载表、字典和字段目录，表名搜索忽略大小写。

### 专用面板与审批验收

在有 Playwright 和 Chrome 的环境运行 `node test/panel-actions.browser.mjs`，配合 `node test/page-matrix.browser.mjs`。前者检查 15 个专用面板的刷新、切换、搜索、空状态和权限，后者检查全部内置页面的布局。使用模拟数据，登录后的真实接口另测。

`useCrudRank` 在修改排序前重新检查当前权限和行状态。`useSpecDraft` 处理保存、版本刷新和离开确认。首次登录使用后端本机初始化凭据，没有固定密码。生成巡检模块后，按[测试指南](https://jim-nestjs-admin.github.io/doc/testing.html#inspection)复验双账号审批。

## 巡检增量升级与身份切换

页面配置的历史列表和预览各自取消过期请求。角色配置里可按「主资源.明细名」选择子表，外键及系统字段不可配置。用 `node test/config-history.browser.mjs` 检查加载、取消离开、保存、乱序预览、还原和身份重置。巡检模块升级后检查 `documents.equipment.inspection.location` 的「巡检地点」和「Location」，保留自定义译文。

仅在已生成并登记巡检模块的一次性导出项目中，按 server README 配置独立测试库和 Redis。浏览器验收先导出 OpenAPI 并重新生成 admin 客户端。在无 Git 副本使用 `node scripts/gen-api.mjs --source-revision REVISION`，记录实际来源版本和生成的契约摘要。为 admin 提供 Playwright 和本机 Chrome，在 server 进程设置 `JNA_BROWSER_CHANNEL=chrome`、`JIM_INSPECTION_BROWSER=1`，再在 server 运行 `pnpm test:inspection`。测试入口用真实网关、测试验证码和两个独立会话，覆盖中文桌面、英文窄屏、自审拦截、驳回、编辑重提、批准、旧快照、切组织与撤销会话。结束后移除开关。

### 完整后台验收

在已生成并登记巡检模块的一次性项目中，按后端 README 设置独立 MySQL 测试库、Redis、Playwright 和本机 Chrome。重新导出 OpenAPI 并生成客户端。在 server 同时设置 `JIM_INSPECTION_BROWSER=1`、`JIM_INSPECTION_UI=1`、`JNA_BROWSER_CHANNEL=chrome`，运行 `pnpm test:inspection`。仅开第一个开关时仍使用组件测试入口。完整模式从正式登录表单进入，验证码由专用 Redis 提供。核对双账号、中文桌面和英文窄屏、菜单、待办、驳回、重提、审批、历史深链接、切换组织和撤权后返回。结束后清除开关并关闭临时服务。

### 代码向导与列表回归

向导预览步骤可粘贴同一模块的 `jim upgrade` JSON 或 `plan_upgrade` 的结构化报告。仅在当前页面解释离线诊断，切换规格后重新核对。报告不能代替实际数据库、套餐与角色检查。按后端 README 提供 `--history` 和 `--audit`。

配置本机 Playwright 与 Chrome 后执行 `node test/upgrade.browser.mjs` 验证中文桌面、英文窄屏、模块不匹配及过期导入和预览响应。再运行 `node test/crud-layout.browser.mjs` 和 `node test/crud-rank.browser.mjs` 比较普通与虚拟列表、隐藏字段和操作反馈。

在 HTTPS 或 localhost 上使用 v3 报告。向导比对目标规格与当前预览的摘要，材料缺失时提示补齐。请勿粘贴原始预览或凭据。切换模板后检查子表字段，未保存时可取消返回。普通表和虚拟表使用 Enter 展开更多操作，Escape 关闭后焦点回到触发按钮。可在同级 server 下运行 `pnpm test:local browser` 依次检查所有本机页面。

从消息详情或审批工作台检查本人投递记录。工作台只显示本人的最近一条相关通知。确认收到或申请补发前先核对渠道回执。核对入口需要详情和 `notify:message:review` 权限。切换组织后清空旧记录，多标签页只同步刷新提示。用 `node test/delivery.browser.mjs` 检查双语、键盘、撤权和重连。

### 真实菜单验收

在同级 server 与 admin 使用专用空库、临时 Redis 和合成账号。先以 `DB_HOST=127.0.0.1`、`DB_NAME=jim_admin_local`、`DB_SYNCHRONIZE=false` 执行后端 `pnpm bootstrap:local`。只在隔离环境启动后端，允许来源 `http://127.0.0.1:18859`。前端设置 `VITE_ADMIN_PROXY_TARGET` 指向该后端的本机地址，用 `pnpm exec vite --host 127.0.0.1 --port 18859 --strictPort` 启动。确认端口归属和两个代理路径 `/admin`、`/admin/realtime/ws` 均指向同一进程。

在 admin 使用同一套本机数据库和 Redis 环境变量（显式设置 `REDIS_HOST=127.0.0.1`、`REDIS_PORT`、专用 `REDIS_KEY_PREFIX`，按需传入 `REDIS_PASSWORD`）、临时 `BOOTSTRAP_USERNAME` 和 `BOOTSTRAP_PASSWORD`。验收环境提供 Playwright，系统 Chrome 可设 `JNA_BROWSER_CHANNEL=chrome`。仅向测试进程传入 `JIM_LIVE_MENU=1` 后执行 `node test/live-menu.mjs`。脚本从专用 Redis 读取本次登录挑战并通过界面提交，预期初始 default、platform、demo 分别有 44、49、6 个页面。种子变化时先核对菜单差异。

分别检查中文桌面与英文窄屏下的路由、接口错误、页面内容、整页溢出、组织标题和列名。隐藏路由也计入访问次数。同一路径按账号和语言重复统计。新增、编辑、删除、导入导出、审批与撤权需另做操作验收。完成后关闭测试服务并清理临时凭据。

## 业务操作验收

用临时供应商模板填入三行，一行缺名称，另两行同名。预览应显示 3 行数据和 2 处错误，下载报告并核对 Excel 第 2、4 行。错误数与出错行数可能不同。修正后核对预计新增记录数。主从单据多行属于同一组时只新增一张单据。模拟中断后在导入历史中继续原失败任务，回读进度与实际数据，确认成功记录没有重复。

只在隔离环境使用合成账号和本机接收器。申请人首次催办后重复提交，检查一小时内只有一条提醒，待办数不变。将结果未知的投递分别处理为补发和停止，检查重复操作、过期版本与任务办结后的投递次数。撤销角色或 OAuth 授权后，用原会话或原令牌重试，并核对实际写入数。

## 双节点浏览器验收

单机继续使用原入口。多节点场景让同源代理转发 HTTP 和 WebSocket，后台分别启动两个 `APP_ROLE=api` 进程和独立 `worker`。WebSocket 断开后，启用重连的客户端按退避时间加随机延迟重新申请一次性票据。切换账号、组织或离开布局时取消旧定时器。

沿用真实菜单验收配置。给本地测试代理的两个上游响应分别添加 `X-Jim-Test-Node: a`、`X-Jim-Test-Node: b`，向测试进程额外传入 `JIM_LIVE_NODES=2` 后运行 `node test/live-menu.mjs`。每个租户在每种宽度都要访问两个节点。再摘除承载连接的节点，核对原页面收到新的 ready、角标重新同步、原会话可用，注销后两边都拒绝旧令牌。勿在生产暴露测试标记。

### 自动启动隔离代理

使用完整模板，在临时库首次引导前启用开发代码生成并提供两个生成根目录。按后端 README 的集群验收要求设置专用回环地址、数据库、Redis、共享目录、合成凭据及 `JIM_CLUSTER_TEST=1`。前端安装依赖，验收环境提供 Playwright 和 Chrome。在 server 构建完成后设置 `JIM_LIVE_MENU=1` 和可选的 `JIM_LIVE_PORT`（默认 18859），执行 `node test/runtime-cluster.mjs browser`。

该命令启动两个 API、两个 Worker 和本机 Vite 代理，交替转发后台 HTTP 请求，WebSocket 使用同源地址。逐租户检查英文窄屏、中文桌面以及两个节点的成功响应。脚本退出时关闭浏览器和子进程。首次引导后新增的菜单不会自动加入已有套餐，遇到菜单数差异先核对模板、模块和套餐。请勿将此代理用于生产。
