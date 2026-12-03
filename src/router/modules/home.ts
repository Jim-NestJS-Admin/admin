import { $t } from "@/plugins/i18n";
const { VITE_HIDE_HOME } = import.meta.env;
const Layout = () => import("@/layout/index.vue");
const AccountSettings = () => import("@/views/system/AccountSettings.vue");

export default {
  path: "/",
  name: "Home",
  component: Layout,
  redirect: "/welcome",
  meta: {
    icon: "ep/home-filled",
    title: $t("menus.pureHome"),
    rank: 0
  },
  children: [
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
      path: "/welcome",
      name: "Welcome",
      component: () => import("@/views/welcome/index.vue"),
      meta: {
        title: $t("menus.pureHome"),
        showLink: VITE_HIDE_HOME === "true" ? false : true
      }
    },
    {
      path: "/notify/message",
      name: "NotificationCenter",
      component: () => import("@/views/notify/message.vue"),
      meta: { title: $t("notifications.inbox"), showLink: false }
    },
    {
      path: "/workflow/definition/new",
      name: "WorkflowCreate",
      component: () => import("@/views/workflow/design.vue"),
      meta: { title: $t("workflow.create"), showLink: false }
    },
    {
      path: "/workflow/definition/:id/revise",
      name: "WorkflowRevise",
      component: () => import("@/views/workflow/design.vue"),
      meta: { title: $t("workflow.revise"), showLink: false }
    },
    {
      path: "/workflow/definition/:id/view",
      name: "WorkflowView",
      component: () => import("@/views/workflow/design.vue"),
      meta: { title: $t("workflow.viewDefinition"), showLink: false }
    },
    {
      path: "/workflow/apply",
      name: "WorkflowApplicationCatalog",
      redirect: "/workflow/instance?apply=1",
      meta: { title: $t("workflow.startApplication"), showLink: false }
    },
    {
      path: "/workflow/apply/new/:id",
      name: "WorkflowApplicationNew",
      component: () => import("@/views/workflow/StartApplication.vue"),
      meta: { title: $t("workflow.startApplication"), showLink: false }
    },
    {
      path: "/workflow/apply/draft/:id",
      name: "WorkflowApplicationDraft",
      component: () => import("@/views/workflow/StartApplication.vue"),
      meta: { title: $t("workflow.applicationDraft"), showLink: false }
    }
  ]
} satisfies RouteConfigsTable;
