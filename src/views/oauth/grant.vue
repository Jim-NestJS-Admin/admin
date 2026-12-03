<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import { ElMessageBox } from "element-plus";
import { api } from "@/api/client";
import { generatedCrud } from "@/platform/generated-crud";
import CrudPage from "@/components/Crud/CrudPage.vue";
import type { CrudPort } from "@/components/Crud/types";
import { useRequestScope } from "../workflow/model";
import { useOAuthScopePresentation } from "./scope-presentation";
import { useUserStoreHook } from "@/store/modules/user";

const { t } = useI18n();
const { busy, error, run } = useRequestScope();
const generated = generatedCrud("oauthGrant");
const list = ref<InstanceType<typeof CrudPage>>();
const route = useRoute();
const personal = computed(() => route.name === "MyAuthorizations");
const user = useUserStoreHook();
const presentScope = useOAuthScopePresentation();

const fields = [
  { field: "clientId", label: "oauth.clientId", width: 240 },
  { field: "organization", label: "oauth.org", width: 130 },
  { field: "audience", label: "oauth.audience", width: 230 },
  { field: "scopes", label: "oauth.scopes", width: 410 },
  { field: "active", label: "oauth.state", width: 110 }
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
    const row = (await ownRows(signal)).find(row => row.id === id);
    if (!row) throw new Error("crud.recordUnavailable");
    return row;
  }
};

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
    <CrudPage
      :key="personal ? 'personal' : 'admin'"
      ref="list"
      :port="personal ? personalPort : generated.port"
      :page-key="personal ? 'oauth:my-grants' : 'oauth:grant'"
    >
      <template v-if="personal" #cell-scopes="{ row }">
        <div class="flex flex-wrap gap-1 py-1">
          <el-tag
            v-for="scope in (row.scopes as string[]).map(presentScope)"
            :key="scope.code"
            :type="scope.tag"
            :title="scope.description"
            size="small"
            effect="plain"
          >
            {{ scope.title }} · {{ scope.level }}
          </el-tag>
        </div>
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
  </div>
</template>
