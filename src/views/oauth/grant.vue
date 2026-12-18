<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage, ElMessageBox } from "element-plus";
import { api } from "@/api/client";
import { generatedCrud } from "@/platform/generated-crud";
import CrudPage from "@/components/Crud/CrudPage.vue";
import type { CrudPort } from "@/components/Crud/types";
import { useRequestScope } from "../workflow/model";
import { useOAuthScopePresentation } from "./scope-presentation";
import { useUserStoreHook } from "@/store/modules/user";
import { onSessionReset } from "@/platform/lifecycle";

const { t } = useI18n();
const { busy, error, run } = useRequestScope();
const generated = generatedCrud("oauthGrant");
const list = ref<InstanceType<typeof CrudPage>>();
const detail = ref<Awaited<ReturnType<typeof ownRows>>[number]>();
const detailOpen = ref(false);
const deliveryOpen = ref(false);
const deliveries = ref<
  Awaited<ReturnType<typeof api.oauthLogoutDeliveries>>["data"]["list"]
>([]);
async function inspectDelivery() {
  const rows = await run(
    async signal => (await api.oauthLogoutDeliveries({}, { signal })).data.list
  );
  if (rows) {
    deliveries.value = rows;
    deliveryOpen.value = true;
  }
}
onBeforeUnmount(
  onSessionReset(() => {
    deliveryOpen.value = false;
    deliveries.value = [];
    detailOpen.value = false;
    detail.value = undefined;
  })
);
defineProps<{ personal?: boolean }>();
const user = useUserStoreHook();
const presentScope = useOAuthScopePresentation();

const fields = [
  { field: "clientId", label: "oauth.clientId", width: 144 },
  { field: "organization", label: "oauth.org", width: 96 },
  { field: "audience", label: "oauth.audience", width: 144 },
  { field: "scopes", label: "oauth.scopes", width: 132 },
  { field: "active", label: "oauth.state", width: 90 }
];
const searchFields = ["clientId", "organization", "audience"];

async function ownRows(signal: AbortSignal) {
  // 个人工作台使用本人授权接口，所有已登录用户均可访问。
  const { data } = await api.oauthMyGrants({}, { signal });
  return data.list.map(row => ({
    ...row,
    organization:
      user.organizations.find(org => org.id === row.orgId)?.name ??
      t("oauth.consentOrganization", { id: row.orgId })
  }));
}

async function findOwnGrant(id: string, signal: AbortSignal) {
  const row = (await ownRows(signal)).find(row => row.id === id);
  if (!row) throw new Error("crud.recordUnavailable");
  return row;
}

const personalPort: CrudPort = {
  async describe() {
    return {
      label: t("oauth.myGrants"),
      resource: "oauth/my-grants",
      permPrefix: "oauth:my-grants",
      api: ["page"],
      columns: fields.map(column => ({
        ...column,
        label: t(column.label),
        type: "text",
        sortable: false
      })),
      actions: {
        page: {
          keyWords: searchFields,
          readable: fields.map(column => column.field),
          filterable: [],
          sortable: []
        }
      },
      children: [],
      defaultSort: [],
      defaultTableMode: "normal",
      deleteMode: "hard",
      dictionaries: {},
      form: [],
      maxSize: 100,
      query: [],
      tree: null
    };
  },
  async list(query, signal) {
    const search = query.search.trim().toLocaleLowerCase();
    const rows = (await ownRows(signal)).filter(row =>
      [row.clientId, row.organization, row.audience].some(value =>
        value.toLocaleLowerCase().includes(search)
      )
    );
    const start = (query.pageNumber - 1) * query.pageSize;
    return {
      rows: rows.slice(start, start + query.pageSize),
      totalRows: rows.length
    };
  },
  async detail(id, signal) {
    return findOwnGrant(id, signal);
  }
};

async function openDetail(id: string) {
  const row = await run(signal => findOwnGrant(id, signal));
  if (!row) return;
  detail.value = row;
  detailOpen.value = true;
}

async function signOutApps() {
  const result = await run(async signal => {
    const confirmed = await ElMessageBox.confirm(
      t("oauth.signOutAppsHint"),
      t("oauth.signOutApps"),
      { type: "warning", confirmButtonText: t("oauth.signOutApps") }
    ).catch(() => false);
    if (!confirmed || signal.aborted) return;
    const { data } = await api.oauthSignOutApps(
      {},
      {
        signal,
        headers: { "Idempotency-Key": crypto.randomUUID() }
      }
    );
    return data;
  });
  if (result) {
    ElMessage.success(t("oauth.signOutAppsDone", { count: result.revoked }));
    await list.value?.refresh();
  }
}

async function revoke(id: string) {
  const confirmed = await ElMessageBox.confirm(
    t("oauth.revokeConfirm"),
    t("oauth.myGrants"),
    { type: "warning" }
  ).catch(() => false);
  if (!confirmed) return;
  const saved = await run(async (signal, key) => {
    const body = { id };
    await api.oauthMyGrantRevoke(
      { body },
      { signal, headers: { "Idempotency-Key": key(body) } }
    );
    return !signal.aborted;
  });
  if (saved) await list.value?.refresh();
}
</script>

<template>
  <div>
    <el-alert v-if="error" :title="t(error)" type="error" :closable="false" />
    <el-dialog
      v-if="personal"
      v-model="deliveryOpen"
      :title="t('oauth.deliveries')"
      width="min(94vw,780px)"
      destroy-on-close
    >
      <p class="mb-3">{{ t("oauth.deliveryHint") }}</p>
      <el-table :data="deliveries" max-height="440" stripe>
        <el-table-column
          prop="clientId"
          :label="t('oauth.clientId')"
          min-width="145"
          show-overflow-tooltip
        />
        <el-table-column :label="t('oauth.state')" min-width="120">
          <template #default="{ row }"
            ><el-tag
              :type="
                row.state === 'delivered'
                  ? 'success'
                  : row.state === 'failed'
                    ? 'danger'
                    : row.state === 'retry'
                      ? 'warning'
                      : 'info'
              "
              >{{ t("oauth.delivery." + row.state) }}</el-tag
            ></template
          >
        </el-table-column>
        <el-table-column
          prop="attempts"
          :label="t('oauth.attempts')"
          width="95"
          align="center"
        />
        <el-table-column :label="t('oauth.sentAt')" min-width="165"
          ><template #default="{ row }">{{
            new Date(row.createdAt).toLocaleString()
          }}</template></el-table-column
        >
        <el-table-column :label="t('oauth.retryAt')" min-width="165"
          ><template #default="{ row }">{{
            row.nextAttemptAt
              ? new Date(row.nextAttemptAt).toLocaleString()
              : "—"
          }}</template></el-table-column
        >
      </el-table>
      <template #footer
        ><el-button :loading="busy" @click="inspectDelivery">{{
          t("crud.refresh")
        }}</el-button></template
      >
    </el-dialog>
    <CrudPage
      :key="personal ? 'personal' : 'admin'"
      ref="list"
      :port="personal ? personalPort : generated.port"
      :page-key="personal ? 'oauth:my-grants' : 'oauth:grant'"
      :row-actions-width="personal ? 124 : undefined"
    >
      <template v-if="personal" #toolbar>
        <el-button :disabled="busy" @click="inspectDelivery">{{
          t("oauth.deliveries")
        }}</el-button>
        <el-button :disabled="busy" @click="signOutApps">
          {{ t("oauth.signOutApps") }}
        </el-button>
      </template>
      <template v-if="personal" #cell-scopes="{ row }">
        <span v-if="(row.scopes as string[]).length">
          {{
            t("oauth.scopeTotal", { count: (row.scopes as string[]).length })
          }}
        </span>
        <span v-else>—</span>
      </template>
      <template v-if="personal" #cell-active="{ row }">
        <el-tag
          :type="row.active ? 'success' : 'info'"
          size="small"
          effect="plain"
        >
          {{ t(row.active ? "oauth.active" : "oauth.revoked") }}
        </el-tag>
      </template>
      <template #row-actions="{ row }">
        <el-button
          v-if="personal"
          link
          type="primary"
          :disabled="busy"
          @click="openDetail(String(row.id))"
        >
          {{ t("crud.info") }}
        </el-button>
        <el-button
          v-if="!personal || row.active"
          link
          type="danger"
          :disabled="busy || !row.active"
          @click="revoke(String(row.id))"
        >
          {{ t("oauth.revoke") }}
        </el-button>
      </template>
    </CrudPage>
    <el-drawer
      v-if="personal"
      v-model="detailOpen"
      :title="t('oauth.grantDetails')"
      size="min(520px, 100vw)"
      append-to-body
      @closed="detail = undefined"
    >
      <template v-if="detail">
        <el-descriptions class="panel-facts" :column="1" direction="vertical">
          <el-descriptions-item :label="t('oauth.clientId')">
            <span class="break-all">{{ detail.clientId }}</span>
          </el-descriptions-item>
          <el-descriptions-item :label="t('oauth.org')">
            {{ detail.organization }}
          </el-descriptions-item>
          <el-descriptions-item :label="t('oauth.audience')">
            <span class="break-all">{{ detail.audience }}</span>
          </el-descriptions-item>
          <el-descriptions-item :label="t('oauth.state')">
            <el-tag :type="detail.active ? 'success' : 'info'" effect="plain">
              {{ t(detail.active ? "oauth.active" : "oauth.revoked") }}
            </el-tag>
          </el-descriptions-item>
        </el-descriptions>
        <h3 class="mb-2 mt-5 text-sm font-semibold">{{ t("oauth.scopes") }}</h3>
        <ul v-if="detail.scopes.length" class="grid gap-3">
          <li
            v-for="scope in detail.scopes.map(presentScope)"
            :key="scope.code"
            class="rounded-md border border-[var(--el-border-color-lighter)] p-3"
          >
            <div class="flex flex-wrap items-center gap-2 text-sm">
              <strong>{{ scope.title }}</strong>
              <el-tag :type="scope.tag" size="small" effect="plain">
                {{ scope.level }}
              </el-tag>
            </div>
            <p class="mt-1 text-sm text-[var(--el-text-color-regular)]">
              {{ scope.description }}
            </p>
          </li>
        </ul>
        <p v-else class="text-sm text-[var(--el-text-color-regular)]">—</p>
      </template>
    </el-drawer>
  </div>
</template>
