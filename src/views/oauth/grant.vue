<script setup lang="ts">
import { computed, ref, watch, onBeforeUnmount } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import { ElMessageBox } from "element-plus";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { generatedCrud } from "@/platform/generated-crud";
import CrudPage from "@/components/Crud/CrudPage.vue";
import { onSessionReset } from "@/platform/lifecycle";
import { useRequestScope } from "../workflow/model";
import { useOAuthScopePresentation } from "./scope-presentation";
import { useUserStoreHook } from "@/store/modules/user";
const { t } = useI18n(),
  { busy, error, run, reset } = useRequestScope();
const generated = generatedCrud("oauthGrant"),
  list = ref<InstanceType<typeof CrudPage>>();
const route = useRoute(),
  personal = computed(() => route.path === "/authorizations"),
  rows = ref<components["schemas"]["OAuthMyGrant"][]>([]);
// 同意页进入的个人工作台只要求登录，不能改用需要 CRUD 页面权限的接口。
const user = useUserStoreHook();
const presentScope = useOAuthScopePresentation();
const personalRows = computed(() =>
  rows.value.map(row => ({
    ...row,
    organization:
      user.organizations.find(org => org.id === row.orgId)?.name ??
      t("oauth.consentOrganization", { id: row.orgId }),
    permissions: row.scopes.map(presentScope)
  }))
);
async function loadPersonal() {
  await run(async signal => {
    const response = await api.oauthMyGrants({}, { signal });
    if (!signal.aborted) rows.value = response.data.list;
  });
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
  if (saved) {
    if (personal.value) await loadPersonal();
    else await list.value?.refresh();
  }
}
const stop = onSessionReset(() => {
  reset();
  rows.value = [];
});
onBeforeUnmount(stop);
watch(
  personal,
  value => {
    if (value) void loadPersonal();
  },
  { immediate: true }
);
</script>
<template>
  <div>
    <el-alert v-if="error" :title="error" type="error" :closable="false" />
    <CrudPage
      v-if="!personal"
      ref="list"
      :port="generated.port"
      page-key="oauth:grant"
    >
      <template #row-actions="{ row }">
        <!-- 本人撤销沿用 LoginOnly 接口，不额外要求应用管理权限。 -->
        <el-button
          link
          type="danger"
          :disabled="busy || !row.active"
          @click="revoke(String(row.id))"
          >{{ t("oauth.revoke") }}</el-button
        >
      </template>
    </CrudPage>
    <el-card v-else shadow="never">
      <template #header>
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 class="text-xl font-semibold">{{ t("oauth.myGrants") }}</h1>
            <p class="mt-1 text-sm text-[var(--el-text-color-regular)]">
              {{ t("oauth.myGrantsDescription") }}
            </p>
          </div>
          <el-button :disabled="busy" @click="loadPersonal">
            {{ t("oauth.refresh") }}
          </el-button>
        </div>
      </template>
      <el-table v-loading="busy" :data="personalRows" row-key="id">
        <el-table-column
          prop="clientId"
          :label="t('oauth.clientId')"
          min-width="200"
          show-overflow-tooltip
        />
        <el-table-column
          prop="organization"
          :label="t('oauth.org')"
          min-width="110"
        />
        <el-table-column
          prop="audience"
          :label="t('oauth.audience')"
          min-width="160"
          show-overflow-tooltip
        />
        <el-table-column :label="t('oauth.scopes')" min-width="235">
          <template #default="{ row }">
            <div class="flex flex-wrap gap-1 py-1">
              <el-tag
                v-for="permission in row.permissions"
                :key="permission.code"
                :type="permission.tag"
                :title="permission.description"
                size="small"
                effect="plain"
              >
                {{ permission.title }} · {{ permission.level }}
              </el-tag>
            </div>
          </template>
        </el-table-column>
        <el-table-column :label="t('oauth.state')" width="94">
          <template #default="{ row }">
            <el-tag
              :type="row.active ? 'success' : 'info'"
              size="small"
              effect="plain"
            >
              {{ t(row.active ? "oauth.active" : "oauth.revoked") }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column width="76" align="right">
          <template #default="{ row }">
            <el-button
              v-if="row.active"
              link
              type="danger"
              :disabled="busy"
              @click="revoke(row.id)"
            >
              {{ t("oauth.revoke") }}
            </el-button>
            <span v-else>—</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>
