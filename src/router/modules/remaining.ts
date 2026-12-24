import { $t } from "@/plugins/i18n";
const Login = () => import("@/views/login/index.vue");
const Layout = () => import("@/layout/index.vue");

const AccountSettings = () => import("@/views/system/AccountSettings.vue");

export default [
  // 首次访问由守卫加载会话菜单并重新匹配，只有仍然未知的地址才渲染 404。
  {
    path: "/:pathMatch(.*)*",
    name: "PageNotFound",
    component: () => import("@/views/error/404.vue"),
    meta: { title: $t("menus.purePageNotFound"), showLink: false }
  },
  {
    path: "/file/preview/:id",
    name: "FilePreview",
    component: () => import("@/views/file/preview.vue"),
    meta: { title: $t("fileCenter.preview"), showLink: false }
  },
  {
    path: "/profile",
    name: "MyProfile",
    component: AccountSettings,
    meta: { title: $t("profile.title"), showLink: false }
  },
  {
    path: "/profile/security",
    name: "MyAccountSecurity",
    component: AccountSettings,
    meta: { title: $t("profile.security"), showLink: false }
  },
  {
    path: "/authorizations",
    redirect: "/profile/authorizations",
    meta: { title: $t("oauth.myGrants"), showLink: false }
  },
  {
    path: "/profile/authorizations",
    name: "MyAuthorizations",
    component: AccountSettings,
    meta: { title: $t("oauth.myGrants"), showLink: false }
  },
  {
    path: "/automation/confirm",
    name: "McpConfirm",
    component: () => import("@/views/mcp/operation.vue"),
    meta: { title: "MCP操作确认", showLink: false }
  },
  {
    path: "/authorization/consent",
    name: "OAuthConsent",
    component: () => import("@/views/oauth/consent.vue"),
    meta: { title: "OAuth授权", showLink: false }
  },
  {
    path: "/login",
    name: "Login",
    // 退出时即使静态资源服务已断开，也能打开登录页。
    component: Login,
    meta: {
      title: $t("menus.pureLogin"),
      showLink: false
    }
  },
  // 全屏403（无权访问）页面
  {
    path: "/access-denied",
    name: "AccessDenied",
    component: () => import("@/views/error/403.vue"),
    meta: {
      title: $t("menus.pureAccessDenied"),
      showLink: false
    }
  },
  // 全屏500（服务器出错）页面
  {
    path: "/server-error",
    name: "ServerError",
    component: () => import("@/views/error/500.vue"),
    meta: {
      title: $t("menus.pureServerError"),
      showLink: false
    }
  },
  {
    path: "/redirect",
    component: Layout,
    meta: {
      title: $t("status.pureLoad"),
      showLink: false
    },
    children: [
      {
        path: "/redirect/:path(.*)",
        name: "Redirect",
        component: () => import("@/layout/redirect.vue")
      }
    ]
  }
] satisfies Array<RouteConfigsTable>;
