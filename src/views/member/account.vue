<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage, ElMessageBox } from "element-plus";
import { api, type OperationResponse } from "@/api/client";
import { permission } from "@/platform/system/resources";
import CrudPage from "@/components/Crud/CrudPage.vue";
import type { CrudRecord } from "@/components/Crud/types";
import { generatedCrud } from "@/platform/generated-crud";
import { useRequestScope } from "../workflow/model";
import { useMemberPort } from "./index";
defineOptions({ name: "MemberAccount" });
const { t, locale } = useI18n();
const generated = generatedCrud("memberAccount");
const port = useMemberPort(generated.port, "accounts");
const page = ref<InstanceType<typeof CrudPage>>();
const current = ref<CrudRecord>();
const details = ref<OperationResponse<"memberOverview">["data"]>();
const open = ref(false);
const { busy, error, run, reset } = useRequestScope();
async function show(row: CrudRecord) {
  reset();
  current.value = row;
  details.value = undefined;
  open.value = true;
  await run(async signal => {
    const response = await api.memberOverview(
      { body: { id: String(row.id) } },
      { signal }
    );
    if (!signal.aborted) details.value = response.data;
  });
}
async function change(row: CrudRecord, sessionId?: string) {
  const action = sessionId ? "disconnect" : row.enabled ? "disable" : "enable";
  if (
    !(await ElMessageBox.confirm(
      t("members." + action + "Hint"),
      t("members." + action),
      {
        type: "warning",
        confirmButtonText: t("members." + action),
        cancelButtonText: t("members.cancel")
      }
    )
      .then(() => true)
      .catch(() => false))
  )
    return;
  const id = String(row.id);
  const result = await run((signal, key) => {
    const payload = {
      id,
      sessionId,
      version: Number(row.version),
      enabled: !row.enabled
    };
    const options = { signal, headers: { "Idempotency-Key": key(payload) } };
    return sessionId
      ? api.memberRevoke({ body: { id, sessionId } }, options)
      : api.memberState(
          { body: { id, version: payload.version, enabled: payload.enabled } },
          options
        );
  });
  if (result) {
    ElMessage.success(t("members.updated"));
    if (sessionId) await show(row);
    else await page.value?.refresh();
  } else if (error.value && !open.value) ElMessage.error(error.value);
}
</script>
<template>
  <CrudPage
    ref="page"
    :key="locale"
    :port="port"
    :permissions="generated.permissions"
    page-key="member:account"
    :row-actions-width="158"
  >
    <template #cell-enabled="{ value }"
      ><el-tag size="small" :type="value ? 'success' : 'info'">{{
        t(value ? "members.active" : "members.inactive")
      }}</el-tag></template
    >
    <template #row-actions="{ row }">
      <el-button
        v-perm="permission('memberOverview')"
        type="primary"
        link
        @click="show(row)"
        >{{ t("members.details") }}</el-button
      >
      <el-button
        v-if="typeof row.enabled === 'boolean'"
        v-perm="permission('memberState')"
        :type="row.enabled ? 'danger' : 'primary'"
        :disabled="busy"
        link
        @click="change(row)"
        >{{ t(row.enabled ? "members.disable" : "members.enable") }}</el-button
      >
    </template>
  </CrudPage>
  <el-drawer
    v-model="open"
    size="min(460px, 100%)"
    :title="t('members.details')"
    destroy-on-close
    @closed="reset"
  >
    <el-alert v-if="error" type="error" :title="error" :closable="false" />
    <template v-if="current">
      <div class="profile">
        <el-avatar :size="48">{{
          String(current.nickname || "M").slice(0, 1)
        }}</el-avatar>
        <div>
          <strong>{{ current.nickname }}</strong>
          <div class="meta">{{ current.phoneMask }}</div>
        </div>
      </div>
      <el-descriptions :column="1">
        <el-descriptions-item :label="t('members.source')">{{
          current.source
        }}</el-descriptions-item>
        <el-descriptions-item :label="t('members.locale')">{{
          current.locale
        }}</el-descriptions-item>
        <el-descriptions-item :label="t('members.bindings')"
          ><el-space wrap
            ><el-tag
              v-for="item in details?.bindings"
              :key="item"
              size="small"
              type="info"
              >{{
                item === "phone"
                  ? t("members.phoneMask")
                  : item.replace("wechat:", t("members.wechat") + " · ")
              }}</el-tag
            ></el-space
          ></el-descriptions-item
        >
      </el-descriptions>
      <el-divider />
      <h3>{{ t("members.devices") }}</h3>
      <el-skeleton v-if="busy" animated :rows="2" />
      <template v-else-if="details">
        <el-empty
          v-if="!details.devices.length"
          :image-size="64"
          :description="t('members.offline')"
        />
        <div
          v-for="device in details.devices"
          :key="device.sessionId"
          class="device"
        >
          <div>
            {{ device.client }} · {{ t("members." + device.channel) }}
            <div class="meta">
              {{ new Date(device.since).toLocaleString(locale) }}
            </div>
          </div>
          <el-button
            v-perm="permission('memberRevoke')"
            link
            type="danger"
            @click="change(current, device.sessionId)"
            >{{ t("members.disconnect") }}</el-button
          >
        </div>
      </template>
    </template>
  </el-drawer>
</template>
<style scoped>
.profile,
.device {
  display: flex;
  gap: 14px;
  align-items: center;
  padding: 16px 0;
}

.profile {
  padding-top: 0;
}

.device {
  justify-content: space-between;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.meta {
  margin-top: 4px;
  font-size: 13px;
  color: var(--el-text-color-secondary);
}
</style>
