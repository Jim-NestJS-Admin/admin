<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  watch
} from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage, ElMessageBox } from "element-plus";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { hasPerms } from "@/utils/auth";
import { useUserStoreHook } from "@/store/modules/user";
import { permission } from "@/platform/system/resources";
import { onSessionReset } from "@/platform/lifecycle";
import ResourceSelect from "../workflow/ResourceSelect.vue";
import { useRequestScope } from "../workflow/model";
import { buildCatalog } from "./catalog";
import PolicySelect from "./PolicySelect.vue";

const { t, te, locale } = useI18n();
const user = useUserStoreHook();
const admin = computed(
  () => user.superAdmin && user.tenant?.platform === false
);
const editable = computed(
  () => admin.value && hasPerms(permission("mcpConfigurationSave"))
);
const canReadGrants = computed(
  () => admin.value && hasPerms(permission("mcpDelegations"))
);
const tab = ref("access");
const { busy, error, run, reset } = useRequestScope();
const configuration = ref<components["schemas"]["McpConfigResult"]>();
const delegations = ref<components["schemas"]["McpDelegationResult"]>();
const form = reactive<components["schemas"]["McpConfigBody"]>({
  enabled: false,
  blocked: [],
  confirmPermissions: []
});
const grant = reactive<components["schemas"]["McpDelegationBody"]>({
  clientId: "",
  approverId: "",
  enabled: false
});
const catalog = computed(() => {
  const data = configuration.value;
  if (!data?.writePermissions || !data.defaultConfirmPermissions) return;
  return buildCatalog(data, key => (te(key) ? t(key) : undefined));
});
const exemptionChoices = computed(
  () =>
    catalog.value?.exemptions(
      grant.clientId.trim(),
      delegations.value?.exemptions ?? []
    ) ?? []
);
const revokeOnly = computed(
  () =>
    !!grant.permission &&
    !configuration.value?.writePermissions.includes(grant.permission)
);
watch(
  () => grant.clientId.trim(),
  () => {
    grant.permission = undefined;
    grant.enabled = false;
  }
);
const changed = computed(() => {
  const data = configuration.value;
  return (
    data &&
    (form.enabled !== data.enabled ||
      !sameSelection(form.blocked, data.blocked) ||
      !sameSelection(form.confirmPermissions, data.confirmPermissions))
  );
});
function sameSelection(current: string[], original: string[]) {
  return (
    current.length === original.length &&
    current.every(item => original.includes(item))
  );
}
async function load() {
  await run(async signal => {
    const { data } = await api.mcpConfiguration({}, { signal });
    if (signal.aborted) return;
    configuration.value = data;
    form.enabled = data.enabled;
    form.blocked = [...data.blocked];
    form.confirmPermissions = [...data.confirmPermissions];
  });
}
async function save() {
  if (!editable.value || busy.value || !changed.value || !catalog.value) return;
  const confirmed = await ElMessageBox.confirm(
    t("mcp.configWarning"),
    t("mcp.settings"),
    { type: "warning" }
  ).catch(() => false);
  if (!confirmed || !editable.value || !configuration.value) return;
  const saved = await run(async (signal, key) => {
    const body = { ...form };
    await api.mcpConfigurationSave(
      { body },
      { signal, headers: { "Idempotency-Key": key(body) } }
    );
    return !signal.aborted;
  });
  if (saved) {
    ElMessage.success(t("mcp.saved"));
    await load();
  }
}
async function readDelegations() {
  if (!canReadGrants.value) return;
  await run(async signal => {
    const result = await api.mcpDelegations({}, { signal });
    if (!signal.aborted) delegations.value = result.data;
  });
}
watch(tab, value => {
  if (value === "grants" && !delegations.value) void readDelegations();
});
function resetGrant() {
  Object.assign(grant, {
    clientId: "",
    approverId: "",
    permission: undefined,
    enabled: false
  });
}
async function saveGrant() {
  if (
    !canReadGrants.value ||
    !hasPerms(permission("mcpDelegationSave")) ||
    busy.value ||
    !grant.clientId.trim() ||
    !grant.approverId
  )
    return;
  const confirmed = await ElMessageBox.confirm(
    t("mcp.delegationWarning"),
    t("mcp.delegations"),
    { type: "warning" }
  ).catch(() => false);
  if (!confirmed || !canReadGrants.value || !configuration.value) return;
  const saved = await run(async (signal, key) => {
    const body = { ...grant, clientId: grant.clientId.trim() };
    if (!body.permission) delete body.permission;
    if (revokeOnly.value) body.enabled = false;
    await api.mcpDelegationSave(
      { body },
      { signal, headers: { "Idempotency-Key": key(body) } }
    );
    return !signal.aborted;
  });
  if (saved) {
    ElMessage.success(t("mcp.saved"));
    resetGrant();
    await readDelegations();
  }
}
onBeforeUnmount(
  onSessionReset(() => {
    reset();
    configuration.value = undefined;
    delegations.value = undefined;
    tab.value = "access";
    Object.assign(form, {
      enabled: false,
      blocked: [],
      confirmPermissions: []
    });
    resetGrant();
  })
);
onMounted(load);
</script>
<template>
  <el-card class="mcp-settings" shadow="never">
    <h2>{{ t("mcp.settings") }}</h2>
    <el-alert v-if="error" :title="error" type="error" :closable="false">
      <el-button v-if="!configuration" link type="primary" @click="load">{{
        t("oauth.refresh")
      }}</el-button>
    </el-alert>
    <el-skeleton v-if="busy && !configuration" animated :rows="5" />
    <el-alert
      v-else-if="configuration && !catalog"
      :title="t('mcp.noCatalog')"
      type="warning"
      :closable="false"
    />
    <el-tabs v-if="configuration && catalog" v-model="tab">
      <el-tab-pane :label="t('mcp.access')" name="access" :disabled="busy">
        <el-alert
          v-if="!editable"
          :title="t('mcp.readOnly')"
          type="info"
          :closable="false"
          show-icon
        />
        <el-alert
          v-if="!configuration.deployed"
          :title="t('mcp.disabled')"
          type="warning"
          :closable="false"
          show-icon
        />
        <el-alert
          v-if="catalog.hasLegacy"
          :title="t('mcp.fallback')"
          type="warning"
          :closable="false"
          show-icon
        />
        <el-form
          label-position="top"
          :disabled="busy || !editable"
          @submit.prevent="save"
        >
          <div class="switch-row">
            <div>
              <strong>{{ t("mcp.enabled") }}</strong>
              <p>{{ t("mcp.switchHint") }}</p>
            </div>
            <el-switch v-model="form.enabled" :aria-label="t('mcp.enabled')" />
          </div>
          <el-form-item :label="t('mcp.blocked')">
            <PolicySelect
              :key="'resources' + locale"
              v-model="form.blocked"
              :choices="catalog.resources"
              multiple
              resources
            />
            <p>{{ t("mcp.blockHint") }}</p>
          </el-form-item>
          <el-form-item :label="t('mcp.extraConfirm')">
            <PolicySelect
              :key="'extra' + locale"
              v-model="form.confirmPermissions"
              :choices="catalog.additional"
              multiple
            />
            <p>{{ t("mcp.extraHint") }}</p>
          </el-form-item>
          <details v-if="catalog.defaults.length">
            <summary>
              {{ t("mcp.defaultActions", { count: catalog.defaults.length }) }}
            </summary>
            <div class="defaults">
              <el-tag
                v-for="option in catalog.defaults"
                :key="option.value"
                type="info"
                effect="plain"
                :title="option.value"
                >{{ option.label }}</el-tag
              >
            </div>
          </details>
          <el-button
            v-if="editable"
            v-perm="permission('mcpConfigurationSave')"
            type="primary"
            native-type="submit"
            :disabled="!changed"
            :loading="busy"
            >{{ t("mcp.savePolicy") }}</el-button
          >
        </el-form>
      </el-tab-pane>
      <el-tab-pane
        v-if="canReadGrants"
        :label="t('mcp.delegations')"
        name="grants"
        :disabled="busy"
        lazy
      >
        <el-alert
          :title="t('mcp.grantIntro')"
          type="info"
          :closable="false"
          show-icon
        />
        <el-form
          v-perm="permission('mcpDelegationSave')"
          label-position="top"
          :disabled="busy"
          @submit.prevent="saveGrant"
        >
          <div class="grant-fields">
            <el-form-item :label="t('oauth.clientId')" required>
              <el-input
                v-model="grant.clientId"
                maxlength="200"
                :placeholder="t('mcp.clientHint')"
              />
            </el-form-item>
            <el-form-item :label="t('mcp.approver')" required>
              <ResourceSelect
                v-model="grant.approverId"
                kind="users"
                :disabled="busy"
              />
            </el-form-item>
          </div>
          <el-form-item :label="t('mcp.exemptPermission')">
            <PolicySelect
              :key="'exempt' + locale"
              v-model="grant.permission"
              :choices="exemptionChoices"
              @update:model-value="grant.enabled = false"
            />
            <p>{{ t(revokeOnly ? "mcp.revokeOnly" : "mcp.grantHint") }}</p>
          </el-form-item>
          <el-form-item v-if="grant.permission && !revokeOnly">
            <el-switch
              v-model="grant.enabled"
              :active-text="t('mcp.exemptEnabled')"
            />
          </el-form-item>
          <el-button
            type="primary"
            native-type="submit"
            :disabled="!grant.clientId.trim() || !grant.approverId"
            :loading="busy"
            >{{ t(revokeOnly ? "mcp.revoke" : "mcp.grantSave") }}</el-button
          >
        </el-form>
        <div class="section-head">
          <strong>{{ t("mcp.admins") }}</strong
          ><el-button :disabled="busy" @click="readDelegations">{{
            t("oauth.refresh")
          }}</el-button>
        </div>
        <el-table :data="delegations?.approvers ?? []">
          <el-table-column
            prop="clientId"
            :label="t('oauth.clientId')"
            min-width="185"
            show-overflow-tooltip
          />
          <el-table-column
            prop="approverId"
            :label="t('mcp.approver')"
            min-width="160"
          />
        </el-table>
        <div class="section-head">
          <strong>{{ t("mcp.exceptions") }}</strong>
        </div>
        <el-table :data="delegations?.exemptions ?? []">
          <el-table-column
            prop="clientId"
            :label="t('oauth.clientId')"
            min-width="185"
            show-overflow-tooltip
          />
          <el-table-column
            prop="orgId"
            :label="t('oauth.org')"
            min-width="110"
          />
          <el-table-column :label="t('mcp.exemptPermission')" min-width="206">
            <template #default="{ row }"
              ><span :title="row.permission">{{
                catalog.permission(row.permission).label
              }}</span></template
            >
          </el-table-column>
          <el-table-column :label="t('mcp.grantState')" min-width="136">
            <template #default="{ row }"
              ><el-tag :type="row.enabled ? 'success' : 'info'">{{
                t(row.enabled ? "mcp.on" : "mcp.off")
              }}</el-tag></template
            >
          </el-table-column>
        </el-table>
      </el-tab-pane>
    </el-tabs>
  </el-card>
</template>
<style scoped lang="scss">
.mcp-settings {
  font-size: var(--el-font-size-base);
  color: var(--el-text-color-primary);

  h2 {
    margin: 0 0 12px;
    font-size: 18px;
    font-weight: 600;
  }

  p {
    margin: 6px 0 0;
    font-size: 13px;
    line-height: 1.6;
    color: var(--el-text-color-regular);
  }

  .el-alert {
    margin-bottom: 16px;
  }

  .el-form {
    max-width: 800px;
  }

  .el-form-item {
    margin-bottom: 22px;
  }
}

.switch-row,
.section-head {
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
}

.switch-row {
  padding-bottom: 20px;
  margin: 6px 0 22px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.section-head {
  margin: 24px 0 10px;
}

details {
  margin: -8px 0 24px;

  summary {
    width: fit-content;
    color: var(--el-color-primary);
    cursor: pointer;
  }
}

.defaults {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.grant-fields {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
  column-gap: 16px;
}
</style>
