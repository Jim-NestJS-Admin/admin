<script setup lang="ts">
import { ElMessage } from "element-plus";
import People from "~icons/ri/group-line";
import Folder from "~icons/ri/folder-open-line";
import Code from "~icons/ri/code-s-slash-line";
import Robot from "~icons/ri/robot-2-line";
import Monitor from "~icons/ri/computer-line";
import { findTarget } from "@/views/plugin/adapter";
import Count from "./Count.vue";
import Spark from "./Spark.vue";
import {
  computed,
  ref,
  defineAsyncComponent,
  watch,
  onBeforeUnmount
} from "vue";
import type { components } from "@/api/schema";
import { recentEvents, type Log, type Login } from "./overview";
import Chart from "~icons/ri/bar-chart-2-line";
import LoginIcon from "~icons/ri/login-circle-line";
import ActivityIcon from "~icons/ri/file-list-3-line";
import Database from "~icons/ri/database-2-line";
import Cache from "~icons/ri/stack-line";
import { api } from "@/api/client";
import { useRequestScope } from "@/platform/useRequestScope";
import { onSessionReset } from "@/platform/lifecycle";
import Tune from "~icons/ri/equalizer-2-line";
import Refresh from "~icons/ri/refresh-line";
import Profile from "~icons/ri/user-3-line";
import Plugin from "~icons/ri/puzzle-line";
import Up from "~icons/ri/arrow-up-line";
import Down from "~icons/ri/arrow-down-line";
import Apply from "~icons/ri/add-line";
import Pending from "~icons/ri/task-line";
import Inbox from "~icons/ri/inbox-2-line";
import Security from "~icons/ri/lock-password-line";
import Grants from "~icons/ri/shield-keyhole-line";
import DefaultAvatar from "@/assets/user.jpg";
import { transformI18n } from "@/plugins/i18n";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { permission } from "@/platform/system/resources";
import { useUserStoreHook } from "@/store/modules/user";
import { useWorkflowCounts } from "@/store/modules/workflow-counts";

const { t, locale, te } = useI18n();
const user = useUserStoreHook();
const router = useRouter();
const counts = useWorkflowCounts();
const workbench = "/workflow/instance";
const canOpenWorkbench = computed(() => {
  return (
    user.isAuthenticated &&
    router.getRoutes().some(route => route.path === workbench)
  );
});
const canViewPending = computed(
  () =>
    canOpenWorkbench.value &&
    user.permissions.includes(permission("workflowTaskPage"))
);
const pending = computed(() => counts.pendingByPath[workbench]);

const failedAvatar = ref("");
const organization = computed(
  () => user.organizations.find(org => org.id === user.organizationId)?.name
);
const canReadMessages = computed(() =>
  user.permissions.includes(permission("notifyMessagePage"))
);
const canCountUnread = computed(() =>
  user.permissions.includes(permission("notifyMessageUnread"))
);
const Trend = defineAsyncComponent(() => import("./Trend.vue"));
const palette = [
  "#3977f6",
  "#13b89a",
  "#9161ed",
  "#ff9935",
  "#43b4eb",
  "#99aecb"
];
const now = ref(new Date());
const logs = ref<Log[]>([]);
const logins = ref<Login[]>([]);
const snapshot = ref<components["schemas"]["RuntimeSnapshot"]>();
const hasRoute = (path: string) =>
  router.getRoutes().some(r => r.path === path && r.meta.showLink);
const canReport = computed(
  () =>
    user.isAuthenticated &&
    user.permissions.includes(permission("systemOperationLogPage"))
);
const canLogin = computed(
  () =>
    user.isAuthenticated &&
    user.permissions.includes(permission("systemLoginLogPage"))
);
const canMonitor = computed(
  () =>
    user.tenant?.platform === true &&
    user.isAuthenticated &&
    user.permissions.includes(permission("platformMonitorInfo"))
);
const key = computed(() =>
  ["jim-dashboard-v2", user.tenant?.id, user.userId, user.organizationId].join(
    ":"
  )
);
const operations = useRequestScope(),
  authLog = useRequestScope(),
  runtime = useRequestScope();
type Series = components["schemas"]["DashboardSeries"];
type Widget = { path: string; title: string; value: number; daily: number[] };
const stats = ref<{ login?: Series; operation?: Series }>({});
const widgets = ref<Widget[]>([]);
const period = ref(7),
  custom = ref<string[]>([]);
const settings = ref(false);
const dateKey = (d: Date) =>
  new Date(+d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const range = computed(() => {
  const end = dateKey(now.value);
  return {
    start:
      period.value === 0
        ? custom.value[0]
        : new Date(Date.parse(end) - (period.value - 1) * 86400000)
            .toISOString()
            .slice(0, 10),
    end: period.value === 0 ? custom.value[1] : end,
    offset: -now.value.getTimezoneOffset()
  };
});
const labels = computed(() =>
  Array.from(
    {
      length:
        1 +
        (Date.parse(range.value.end) - Date.parse(range.value.start)) / 86400000
    },
    (_, i) =>
      new Date(Date.parse(range.value.start) + i * 86400000)
        .toISOString()
        .slice(5, 10)
        .replace("-", "/")
  )
);
const canStats = computed(() => canLogin.value || canReport.value);
const chartData = computed(() =>
  [
    { name: t("dashboard.people"), color: palette[0], data: stats.value.login },
    {
      name: t("dashboard.operations"),
      color: palette[1],
      data: stats.value.operation
    }
  ].filter(v => v.data?.available)
);
function setCustom(v: string[] | null) {
  if (
    !v ||
    v.length !== 2 ||
    !Number.isFinite(Date.parse(v[1]) - Date.parse(v[0])) ||
    v[0] > v[1] ||
    Date.parse(v[1]) - Date.parse(v[0]) > 30 * 86400000
  ) {
    ElMessage.warning(t("dashboard.limit"));
    return;
  }
  custom.value = v;
  period.value = 0;
  loadStats();
}
function selectDays(n: number) {
  now.value = new Date();
  period.value = n;
  custom.value = [];
  loadStats();
}
const aggregate = useRequestScope(),
  extensions = useRequestScope();
function loadStats() {
  aggregate.reset();
  stats.value = {};
  if (!canStats.value) return;
  const body = range.value;
  void aggregate.run(async signal => {
    const res = await Promise.allSettled([
      canLogin.value
        ? api.systemLoginDashboard({ body }, { signal })
        : undefined,
      canReport.value
        ? api.systemOperationDashboard({ body }, { signal })
        : undefined
    ]);
    if (signal.aborted) return;
    stats.value = {
      login: res[0].status === "fulfilled" ? res[0].value?.data : undefined,
      operation: res[1].status === "fulfilled" ? res[1].value?.data : undefined
    };
    if (res.some(r => r.status === "rejected")) throw Error("dashboard.failed");
  });
}
function loadPlugins() {
  extensions.reset();
  widgets.value = [];
  const paths = router
    .getRoutes()
    .filter(r => r.path.startsWith("/plugin/") && r.meta.showLink)
    .map(r => r.path);
  if (!paths.length) return;
  void extensions.run(async signal => {
    const results: Widget[] = [];
    for (let i = 0; i < paths.length && !signal.aborted; i += 3) {
      const batch = await Promise.allSettled(
        paths.slice(i, i + 3).map(async path => {
          const target = findTarget(user.menus, path);
          if (!target || !user.permissions.includes(target.permission)) return;
          const { data } = await api.pluginResourceExecute(
            {
              path: {
                id: target.id,
                resource: target.resource,
                action: "page"
              },
              body: { dashboard: true, offset: range.value.offset }
            },
            { signal }
          );
          const w = (data as Record<string, unknown>).widget as Widget | null;
          if (
            w &&
            typeof w.title === "string" &&
            w.title.length <= 40 &&
            Number.isSafeInteger(w.value) &&
            Array.isArray(w.daily) &&
            w.daily.length === 7 &&
            w.daily.every(Number.isSafeInteger)
          )
            return { path, title: w.title, value: w.value, daily: w.daily };
        })
      );
      for (const r of batch)
        if (r.status === "fulfilled" && r.value) results.push(r.value);
    }
    if (!signal.aborted) widgets.value = results;
  });
}
const ids = [
  "metrics",
  "trend",
  "links",
  "ranking",
  "activity",
  "runtime"
] as const;
const order = ref<string[]>([]),
  hidden = ref<string[]>([]),
  chosen = ref<string[] | null>(null);
const panels = computed(() => {
  const allowed: string[] = ids.filter(
    id =>
      ({
        metrics:
          canStats.value ||
          canViewPending.value ||
          (canReadMessages.value && canCountUnread.value),
        trend: canStats.value,
        links: true,
        ranking: canReport.value,
        activity: canStats.value,
        runtime: canMonitor.value
      })[id]
  );
  allowed.push(...widgets.value.map(w => w.path));
  return [
    ...new Set([...order.value.filter(id => allowed.includes(id)), ...allowed])
  ];
});
const active = computed(() => {
  const visible = panels.value.filter(p => !hidden.value.includes(p));
  return visible.length ? visible : ["links"];
});
function caption(id: string) {
  return widgets.value.find(w => w.path === id)?.title ?? t("dashboard." + id);
}
function restore() {
  order.value = [];
  hidden.value = [];
  chosen.value = null;
}
function save() {
  try {
    localStorage.setItem(
      key.value,
      JSON.stringify([order.value, hidden.value, chosen.value])
    );
  } catch {
    /* 仅当前页面生效 */
  }
}
function load() {
  restore();
  try {
    const prefs = JSON.parse(localStorage.getItem(key.value) ?? "null");
    if (
      Array.isArray(prefs) &&
      prefs.length === 3 &&
      prefs.every(
        (v, i) =>
          (i === 2 && v === null) ||
          (Array.isArray(v) && v.every(k => typeof k === "string"))
      )
    )
      [order.value, hidden.value, chosen.value] = prefs;
  } catch {
    /* 忽略损坏的偏好 */
  }
}
function move(list: string[], i: number, d: number) {
  const copy = list.slice();
  copy.splice(i + d, 0, ...copy.splice(i, 1));
  return copy;
}
function toggle(id: string) {
  hidden.value = active.value.includes(id)
    ? [...hidden.value, id]
    : hidden.value.filter(k => k !== id);
  save();
}
const busy = computed(
  () =>
    operations.busy.value ||
    authLog.busy.value ||
    runtime.busy.value ||
    aggregate.busy.value ||
    extensions.busy.value
);
const failed = computed(
  () => operations.error.value || authLog.error.value || aggregate.error.value
);
const rank = computed(() => stats.value.operation?.ranking ?? []);
function routeName(path: string) {
  const route = router
    .getRoutes()
    .find(r => r.path === path && r.meta.showLink);
  return route ? String(transformI18n(route.meta.title)) : undefined;
}
function resourceName(name?: string) {
  if (name === "mcp") return "MCP";
  if (name?.startsWith("本地seed")) return t("dashboard.actions.provision");
  return name ? (routeName("/" + name) ?? name) : "";
}
const events = computed(() => {
  const result: ReturnType<typeof recentEvents> = [];
  for (const row of recentEvents(logs.value, logins.value, now.value, 40)) {
    const prev = result.at(-1);
    if (
      prev &&
      row.action === "upload" &&
      prev.action === row.action &&
      prev.actorId === row.actorId &&
      prev.detail === row.detail &&
      prev.success === row.success &&
      Date.parse(prev.time!) - Date.parse(row.time!) < 60000
    )
      continue;
    result.push(row);
    if (result.length === 5) break;
  }
  return result;
});
function delta(data?: Series) {
  if (!data?.available) return "—";
  const diff = data.today - data.yesterday;
  return (
    t("dashboard.compare") +
    " " +
    (diff > 0 ? "↑ " : diff < 0 ? "↓ " : "") +
    (data.yesterday
      ? Math.abs((diff / data.yesterday) * 100).toFixed(1) + "%"
      : String(Math.abs(diff)))
  );
}
const cards = computed(() => [
  ...(canLogin.value
    ? [
        {
          label: t("dashboard.todayLogin"),
          value: stats.value.login?.available ? stats.value.login.today : null,
          icon: People,
          hint: delta(stats.value.login),
          path: "/system/login-log",
          daily: stats.value.login?.daily,
          color: palette[0]
        }
      ]
    : []),
  ...(canReport.value
    ? [
        {
          label: t("dashboard.todayOp"),
          value: stats.value.operation?.available
            ? stats.value.operation.today
            : null,
          icon: Chart,
          hint: delta(stats.value.operation),
          path: "/system/operation-log",
          daily: stats.value.operation?.daily,
          color: palette[1]
        }
      ]
    : []),
  ...(canViewPending.value
    ? [
        {
          label: t("workflow.tabs.pending"),
          value: pending.value,
          icon: Pending,
          hint: t("dashboard.inbox") + " →",
          path: workbench + "?pending=1",
          daily: undefined,
          color: palette[2]
        }
      ]
    : []),
  ...(canReadMessages.value && canCountUnread.value
    ? [
        {
          label: t("dashboard.mail"),
          value: counts.unread,
          icon: Inbox,
          hint: t("notifications.inbox") + " →",
          path: router.resolve({ name: "NotificationCenter" }).fullPath,
          daily: undefined,
          color: palette[3]
        }
      ]
    : [])
]);
const gauges = computed(
  () =>
    [
      ["CPU", snapshot.value?.cpuPercent],
      [t("dashboard.memory"), snapshot.value?.memoryPercent],
      [t("dashboard.disk"), snapshot.value?.diskPercent]
    ] as const
);
const colors = [
  People,
  Security,
  Folder,
  Code,
  Plugin,
  Robot,
  ActivityIcon,
  Monitor,
  Apply
];
const items = computed(() => {
  const routes = router
    .getRoutes()
    .filter(
      r =>
        r.meta.showLink &&
        !r.redirect &&
        r.components?.default &&
        r.path.startsWith("/") &&
        !r.path.includes(":") &&
        r.path !== "/welcome" &&
        r.path !== "/"
    );
  const paths = [
    "/system/user",
    "/system/role",
    "/file/asset",
    "/dev/codegen",
    "/platform/plugins",
    "/automation/config",
    "/system/operation-log",
    "/platform/monitor",
    workbench
  ];
  const all = [...new Set([...paths, ...routes.map(r => r.path)])].filter(
    path => routes.some(r => r.path === path)
  );
  return [
    ...all.map((path, i) => ({
      path,
      label: routeName(path),
      icon: colors[
        paths.includes(path) ? paths.indexOf(path) : i % colors.length
      ]
    })),
    ...["MyProfile", "MyAccountSecurity", "MyAuthorizations"]
      .map((name, i) => ({
        path: router.resolve({ name }).fullPath,
        label: t(["profile.title", "profile.security", "oauth.myGrants"][i]),
        icon: [Profile, Security, Grants][i]
      }))
      .filter(v => !all.includes(v.path))
  ];
});
const selected = computed(() => {
  const valid = [...new Set(chosen.value ?? [])].filter(path =>
    items.value.some(v => v.path === path)
  );
  return (
    valid.length ? valid : [...new Set(items.value.map(item => item.path))]
  ).slice(0, 9);
});
const shortcuts = computed(() =>
  selected.value.map(path => items.value.find(v => v.path === path)!)
);
function choose(path: string) {
  chosen.value = selected.value.includes(path)
    ? selected.value.filter(p => p !== path)
    : [...selected.value, path];
  save();
}
const rows = computed(() => {
  const lines: string[][] = [];
  let line: string[] = [],
    weight = 0;
  for (const id of active.value) {
    const size = id === "metrics" ? 3 : id === "trend" ? 2 : 1;
    if (weight + size > 3) {
      lines.push(line);
      line = [];
      weight = 0;
    }
    line.push(id);
    weight += size;
  }
  if (line.length) lines.push(line);
  return lines;
});
const uptime = computed(() => {
  const seconds = Math.floor(snapshot.value?.uptimeSeconds ?? 0);
  return t("runtimeMonitor.duration", {
    hours: Math.floor(seconds / 3600),
    minutes: Math.floor(seconds / 60) % 60,
    seconds: seconds % 60
  });
});
function refresh(manual = false) {
  now.value = new Date();
  if (manual) {
    counts.refresh();
    operations.reset();
    authLog.reset();
    runtime.reset();
  }
  loadStats();
  loadPlugins();
  if (canReport.value)
    void operations.run(async signal => {
      logs.value = [];
      const result = await api.systemOperationLogPage(
        {
          body: {
            page: 1,
            size: 40,
            sort: [{ field: "createdAt", order: "desc" }]
          }
        },
        { signal }
      );
      if (!signal.aborted) {
        logs.value = result.data.list;
        now.value = new Date();
      }
    });
  if (canLogin.value)
    void authLog.run(async signal => {
      logins.value = [];
      const result = await api.systemLoginLogPage(
        {
          body: {
            page: 1,
            size: 8,
            sort: [{ field: "createdAt", order: "desc" }]
          }
        },
        { signal }
      );
      if (!signal.aborted) {
        logins.value = result.data.list;
        now.value = new Date();
      }
    });
  if (canMonitor.value)
    void runtime.run(async signal => {
      snapshot.value = undefined;
      const result = await api.platformMonitorInfo({}, { signal });
      if (!signal.aborted) snapshot.value = result.data;
    });
}
function clear() {
  operations.reset();
  authLog.reset();
  runtime.reset();
  snapshot.value = undefined;
  aggregate.reset();
  extensions.reset();
  widgets.value = [];
  stats.value = {};
  settings.value = false;
  logs.value = [];
  logins.value = [];
  restore();
}
onBeforeUnmount(onSessionReset(clear));
watch(
  [
    key,
    canReport,
    canLogin,
    canMonitor,
    () => user.authVersion,
    () => user.epoch
  ],
  () => {
    clear();
    load();
    refresh();
  },
  { immediate: true }
);
function title(name: string) {
  const key = "dashboard.actions." + name;
  return /^[a-zA-Z-]+$/.test(name) && te(key) ? t(key) : name;
}
function timeOf(time?: string) {
  if (!time) return "—";
  const date = new Date(time);
  return date.toLocaleString(locale.value, {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
}
</script>
<template>
  <main class="workspace">
    <header class="workspace-header">
      <router-link
        :to="{ name: 'MyProfile' }"
        class="identity"
        :aria-label="t('profile.title')"
      >
        <el-avatar :size="46"
          ><img
            referrerpolicy="no-referrer"
            :src="
              user.avatar && failedAvatar !== user.avatar
                ? user.avatar
                : DefaultAvatar
            "
            alt=""
            @error="failedAvatar = user.avatar"
        /></el-avatar>
        <div>
          <h1>
            {{ t("dashboard.hello", { name: user.nickname || user.username }) }}
          </h1>
          <p>
            {{
              [
                user.tenant?.name,
                organization,
                now.toLocaleDateString(locale, {
                  month: "long",
                  day: "numeric",
                  weekday: "long"
                })
              ]
                .filter(Boolean)
                .join(" · ")
            }}
          </p>
        </div>
      </router-link>
      <div class="controls">
        <el-button
          :loading="busy"
          :icon="Refresh"
          :aria-label="t('dashboard.refresh')"
          @click="refresh(true)"
        />
        <el-button :icon="Tune" @click="settings = true">{{
          t("dashboard.customize")
        }}</el-button>
      </div>
    </header>
    <el-alert
      v-if="failed"
      :closable="false"
      type="warning"
      :title="t('dashboard.failed')"
    />
    <div v-for="line in rows" :key="line.join(':')" class="deck">
      <template v-for="id in line" :key="id">
        <div v-if="id === 'metrics'" class="metrics">
          <component
            :is="
              hasRoute(card.path.split('?')[0]) ||
              card.path.startsWith('/notify')
                ? 'router-link'
                : 'div'
            "
            v-for="card in cards"
            :key="card.label"
            :to="card.path"
            class="page-panel metric"
            :style="{ '--tone': card.color }"
          >
            <span>{{ card.label }}</span>
            <strong><Count :value="card.value" /></strong>
            <small>{{ card.hint }}</small>
            <Spark v-if="card.daily?.length" :values="card.daily" />
            <i v-else><component :is="card.icon" /></i>
          </component>
        </div>
        <section
          v-else
          class="page-panel block"
          :class="{ wide: id === 'trend' }"
        >
          <div class="heading">
            <h2>{{ caption(id) }}</h2>
            <div v-if="id === 'trend'" class="range">
              <el-radio-group
                :model-value="period"
                size="small"
                @change="selectDays(Number($event))"
              >
                <el-radio-button v-for="n in [7, 30]" :key="n" :value="n">{{
                  t("dashboard.days", { value: n })
                }}</el-radio-button></el-radio-group
              >
              <el-date-picker
                :model-value="custom"
                type="daterange"
                size="small"
                format="MM/DD"
                value-format="YYYY-MM-DD"
                :clearable="false"
                :start-placeholder="t('dashboard.start')"
                :end-placeholder="t('dashboard.end')"
                :disabled-date="(d: Date) => d.getTime() > Date.now()"
                @update:model-value="setCustom"
              />
            </div>
            <el-button
              v-else-if="id === 'links'"
              text
              :icon="Tune"
              :aria-label="t('dashboard.editLinks')"
              @click="settings = true"
            />
            <router-link
              v-else-if="id === 'runtime' && hasRoute('/platform/monitor')"
              to="/platform/monitor"
              >{{ t("dashboard.more") }} ›</router-link
            >
            <div v-else-if="id === 'activity'" class="controls">
              <router-link
                v-if="canLogin && hasRoute('/system/login-log')"
                to="/system/login-log"
                >{{ t("dashboard.logins") }}</router-link
              >
              <router-link
                v-if="canReport && hasRoute('/system/operation-log')"
                to="/system/operation-log"
                >{{ t("dashboard.operationsLink") }}</router-link
              >
            </div>
            <span v-else-if="id === 'ranking'"
              >Top 5 · {{ labels.length }} {{ t("dashboard.unit") }}</span
            >
            <Plugin v-else-if="id.startsWith('/plugin/')" />
          </div>
          <template v-if="id === 'trend'">
            <template v-if="chartData.length">
              <div class="legend">
                <span v-for="c in chartData" :key="c.name"
                  ><b :style="{ background: c.color }" />{{ c.name }}</span
                >
              </div>
              <Trend
                :labels="labels"
                :series="chartData.map(c => c.data!.daily)"
                :names="chartData.map(c => c.name)"
                :colors="chartData.map(c => c.color)"
              />
            </template>
            <div v-else class="blank">
              {{
                t(
                  aggregate.busy.value
                    ? "dashboard.loading"
                    : "dashboard.noData"
                )
              }}
            </div>
          </template>
          <nav v-else-if="id === 'links'" class="shortcuts">
            <router-link
              v-for="(link, i) in shortcuts"
              :key="link.path"
              :to="link.path"
              :style="{ '--tone': palette[i % 5] }"
              ><i><component :is="link.icon" /></i>{{ link.label }}</router-link
            >
          </nav>
          <template v-else-if="id === 'ranking'">
            <div v-for="(r, i) in rank" :key="r.resource" class="rank">
              <em :style="{ color: palette[i] }">{{
                String(i + 1).padStart(2, "0")
              }}</em
              ><span>{{ resourceName(r.resource) }}</span>
              <div class="track">
                <div
                  :style="{
                    width: (r.count / rank[0].count) * 100 + '%',
                    background: palette[i]
                  }"
                />
              </div>
              <strong>{{ r.count.toLocaleString() }}</strong>
            </div>
            <div v-if="!rank.length" class="blank">
              {{
                t(
                  aggregate.busy.value
                    ? "dashboard.loading"
                    : "dashboard.noData"
                )
              }}
            </div>
          </template>
          <template v-else-if="id === 'activity'">
            <div
              v-for="e in events"
              :key="e.key"
              class="event"
              :style="{
                '--tone':
                  e.success === false
                    ? 'var(--el-color-danger)'
                    : palette[e.login ? 0 : 1]
              }"
            >
              <i><component :is="e.login ? LoginIcon : ActivityIcon" /></i>
              <span
                >{{
                  [e.actor, e.login ? e.detail : resourceName(e.detail)]
                    .filter(Boolean)
                    .join(" · ")
                }}<template v-if="e.actor || e.detail"> · </template>
                {{ title(e.action)
                }}<small v-if="e.success === false">{{
                  t("dashboard.failure")
                }}</small></span
              >
              <time>{{ timeOf(e.time) }}</time>
            </div>
            <div v-if="!events.length" class="blank">
              {{ t(busy ? "dashboard.loading" : "dashboard.empty") }}
            </div>
          </template>
          <template v-else-if="id === 'runtime'">
            <template v-if="snapshot">
              <div class="services">
                <span v-for="(label, i) in ['MySQL', 'Redis']" :key="label"
                  ><component :is="i ? Cache : Database" />{{ label
                  }}<small
                    :class="{ bad: !(i ? snapshot.redis : snapshot.database) }"
                    >●
                    {{
                      t(
                        (i ? snapshot.redis : snapshot.database)
                          ? "dashboard.online"
                          : "dashboard.offline"
                      )
                    }}</small
                  ></span
                >
              </div>
              <div
                v-for="([label, value], i) in gauges"
                :key="label"
                class="gauge"
              >
                <span>{{ label }}</span>
                <div class="track">
                  <div
                    :style="{
                      width: (value ?? 0) + '%',
                      background:
                        (value ?? 0) >= 90
                          ? 'var(--el-color-danger)'
                          : palette[i]
                    }"
                  />
                </div>
                {{ value == null ? "—" : value + "%" }}
              </div>
              <div class="line">
                {{ t("dashboard.uptime") }}<span>{{ uptime }}</span>
              </div>
            </template>
            <div v-else class="blank">
              {{
                t(
                  runtime.busy.value
                    ? "dashboard.loading"
                    : "runtimeMonitor.failed"
                )
              }}
            </div>
          </template>
          <template v-else>
            <router-link
              v-for="w in widgets.filter(w => w.path === id)"
              :key="w.path"
              class="widget"
              :to="w.path"
              ><strong>{{ w.value.toLocaleString() }}</strong
              ><small>{{ t("dashboard.newWeek") }}</small
              ><Spark :values="w.daily"
            /></router-link>
          </template>
        </section>
      </template>
    </div>
    <el-drawer
      v-model="settings"
      :title="t('dashboard.customize')"
      size="min(410px,100vw)"
      append-to-body
    >
      <div v-for="(p, i) in panels" :key="p" class="layout-row">
        <el-checkbox
          :model-value="active.includes(p)"
          :disabled="active.includes(p) && active.length === 1"
          @change="toggle(p)"
          >{{ caption(p) }}</el-checkbox
        >
        <el-button
          :aria-label="t('dashboard.up')"
          :disabled="!i"
          text
          :icon="Up"
          @click="
            order = move(panels, i, -1);
            save();
          "
        />
        <el-button
          :aria-label="t('dashboard.down')"
          :disabled="i === panels.length - 1"
          text
          :icon="Down"
          @click="
            order = move(panels, i, 1);
            save();
          "
        />
      </div>
      <el-divider />
      <h3>{{ t("dashboard.editLinks") }} · {{ selected.length }}/9</h3>
      <div
        v-for="(path, i) in [
          ...selected,
          ...items.map(v => v.path).filter(p => !selected.includes(p))
        ]"
        :key="path"
        class="layout-row"
      >
        <el-checkbox
          :model-value="selected.includes(path)"
          :disabled="
            selected.includes(path)
              ? selected.length === 1
              : selected.length >= 9
          "
          @change="choose(path)"
          >{{ items.find(x => x.path === path)?.label }}</el-checkbox
        >
        <template v-if="selected.includes(path)">
          <el-button
            :aria-label="t('dashboard.up')"
            :disabled="!i"
            text
            :icon="Up"
            @click="
              chosen = move(selected, i, -1);
              save();
            "
          />
          <el-button
            :aria-label="t('dashboard.down')"
            :disabled="i === selected.length - 1"
            text
            :icon="Down"
            @click="
              chosen = move(selected, i, 1);
              save();
            "
          />
        </template>
      </div>
      <template #footer
        ><el-button
          @click="
            restore();
            save();
          "
          >{{ t("dashboard.restore") }}</el-button
        ><el-button type="primary" @click="settings = false">{{
          t("buttons.pureConfirm")
        }}</el-button></template
      >
    </el-drawer>
  </main>
</template>
<style scoped lang="scss" src="./welcome.scss"></style>
