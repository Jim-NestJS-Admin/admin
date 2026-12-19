<script setup lang="ts">
import type { CrudRowActions } from "@/components/Crud/types";
import { ref, computed, onBeforeUnmount } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage, ElMessageBox } from "element-plus";
import { PlusForm, type PlusColumn } from "plus-pro-components";
import { api, type OperationBody } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { generatedCrud } from "@/platform/generated-crud";
import { useMediaQuery } from "@vueuse/core";
import { clientBody, clientIssue } from "./config";
import { hasPerms } from "@/utils/auth";
import { onSessionReset } from "@/platform/lifecycle";
import CrudPage from "@/components/Crud/CrudPage.vue";
import type { CrudRecord } from "@/components/Crud/types";
import { useRequestScope } from "@/platform/useRequestScope";
import { useMemberPort } from "./index";
defineOptions({ name: "MemberClient" });
const { t, locale } = useI18n();
const generated = generatedCrud("memberClient");
const port = useMemberPort(generated.port, "clients");
const { run, reset, busy, error } = useRequestScope();
const page = ref<InstanceType<typeof CrudPage>>();
const open = ref(false);
const narrow = useMediaQuery("(max-width: 460px)");
type Form = OperationBody<"memberConfigure">;
const blank = (): Form => ({
  name: "",
  code: "",
  channel: "web",
  origin: "",
  enabled: false,
  signup: false,
  appId: ""
});
const form = ref<Form>(blank());
const sites = ref<{ id: string; name: string; domains: string[] }[]>([]);
const origins = computed(
  () =>
    sites.value
      .find(s => s.id === form.value.siteId)
      ?.domains.map(d => "https://" + d) ?? []
);
const fields = computed<PlusColumn[]>(() => [
  { prop: "name", label: t("members.name"), fieldProps: { maxlength: 64 } },
  {
    prop: "code",
    label: t("members.code"),
    fieldProps: {
      disabled: !!form.value.id,
      maxlength: 40,
      placeholder: t("members.codeHint")
    }
  }
]);
function clear() {
  reset();
  form.value = blank();
  sites.value = [];
  open.value = false;
}
const stop = onSessionReset(clear);
onBeforeUnmount(stop);
async function edit(row?: CrudRecord) {
  clear();
  if (row)
    form.value = {
      ...blank(),
      id: String(row.id),
      version: Number(row.version),
      name: String(row.name),
      code: String(row.code),
      channel: row.channel as Form["channel"],
      origin: String(row.origin ?? ""),
      siteId: row.siteId ? String(row.siteId) : undefined,
      appId: String(row.appId ?? ""),
      signup: row.signup === true,
      enabled: row.enabled === true
    };
  open.value = true;
  if ((row && row.channel !== "web") || !hasPerms(permission("cmsSitePage")))
    return;
  await run(async signal => {
    for (let index = 1, count = 0; !signal.aborted; index++) {
      const { data } = await api.cmsSitePage(
        { body: { page: index, size: 100 } },
        { signal }
      );
      if (signal.aborted) return;
      for (const s of data.list)
        if (Array.isArray(s.domains))
          sites.value.push({
            id: s.id,
            name: s.name || s.id,
            domains: s.domains
          });
      count += data.list.length;
      if (!data.list.length || count >= data.total) break;
    }
  });
}
function selectSite() {
  form.value.origin = origins.value[0] ?? "";
}
function switchChannel() {
  form.value.siteId = undefined;
  form.value.origin = "";
}
async function save() {
  const f = form.value;
  const issue = clientIssue(f);
  if (issue) {
    ElMessage.warning(t(issue));
    return;
  }
  if (
    f.id &&
    !(await ElMessageBox.confirm(t("members.changed"), t("members.edit"), {
      confirmButtonText: t("members.save"),
      cancelButtonText: t("members.cancel")
    })
      .then(() => true)
      .catch(() => false))
  )
    return;
  const body = clientBody(f);
  const result = await run((signal, key) =>
    api.memberConfigure(
      { body },
      { signal, headers: { "Idempotency-Key": key(body) } }
    )
  );
  if (result) {
    clear();
    ElMessage.success(t("members.saved"));
    await page.value?.refresh();
  }
}
const tableActions: CrudRowActions = row => [
  {
    key: "settings",
    label: t("members.configure"),
    permission: permission("memberConfigure"),
    onClick: () => edit(row)
  }
];
</script>
<template>
  <CrudPage
    ref="page"
    :key="locale"
    :row-actions="tableActions"
    :port="port"
    :permissions="generated.permissions"
    page-key="member:client"
  >
    <template #toolbar
      ><el-button
        v-perm="permission('memberConfigure')"
        type="primary"
        @click="edit()"
        ><span aria-hidden="true">＋&nbsp;</span
        >{{ t("members.new") }}</el-button
      ></template
    >
    <template #cell-channel="{ value }">{{ t("members." + value) }}</template>
    <template #cell-enabled="{ value }"
      ><el-tag size="small" :type="value ? 'success' : 'info'">{{
        t(value ? "members.active" : "members.inactive")
      }}</el-tag></template
    >
  </CrudPage>
  <el-drawer
    v-model="open"
    :title="t(form.id ? 'members.edit' : 'members.new')"
    size="min(570px, 100%)"
    destroy-on-close
    :close-on-click-modal="false"
    @closed="clear"
  >
    <el-alert
      v-if="!form.id"
      :closable="false"
      type="info"
      show-icon
      :title="t('members.newHint')"
    />
    <el-form v-if="narrow" label-position="top" class="channels">
      <el-form-item :label="t('members.channel')">
        <el-select
          v-model="form.channel"
          :disabled="!!form.id"
          @change="switchChannel"
        >
          <el-option
            v-for="k in ['web', 'mini', 'app']"
            :key="k"
            :value="k"
            :label="t('members.' + k)"
          />
        </el-select>
      </el-form-item>
    </el-form>
    <el-radio-group
      v-else
      v-model="form.channel"
      class="channels"
      :disabled="!!form.id"
      :aria-label="t('members.channel')"
      @change="switchChannel"
    >
      <el-radio-button
        v-for="k in ['web', 'mini', 'app']"
        :key="k"
        :value="k"
        >{{ t("members." + k) }}</el-radio-button
      ></el-radio-group
    >
    <PlusForm
      v-model="form"
      :columns="fields"
      :has-footer="false"
      label-position="top"
      label-suffix=""
    />
    <el-form label-position="top" @submit.prevent>
      <template v-if="form.channel === 'web'">
        <el-form-item :label="t('members.siteId')" required>
          <el-select
            v-model="form.siteId"
            filterable
            :disabled="!!form.id"
            :loading="busy"
            :placeholder="t('members.chooseSite')"
            :no-data-text="t('members.emptySite')"
            @change="selectSite"
          >
            <el-option
              v-for="s in sites"
              :key="s.id"
              :value="s.id"
              :label="s.name"
            /> </el-select
        ></el-form-item>
        <el-form-item :label="t('members.origin')" required
          ><el-select
            v-model="form.origin"
            :placeholder="t('members.originHint')"
            ><el-option
              v-for="d in origins"
              :key="d"
              :value="d"
              :label="d" /></el-select
        ></el-form-item>
      </template>
      <p v-else class="hint">{{ t("members.mobileNote") }}</p>
      <div class="toggles">
        <label
          >{{ t("members.enableLogin") }}
          <el-switch v-model="form.enabled" /></label
        ><label
          >{{ t("members.signup") }} <el-switch v-model="form.signup"
        /></label>
      </div>
      <h3>{{ t("members.credentials") }}</h3>
      <p class="hint">
        {{ t(form.id ? "members.secretHint" : "members.smsNote") }}
      </p>
      <el-form-item label="Twilio Account SID"
        ><el-input v-model.trim="form.sid" autocomplete="off" placeholder="AC…"
      /></el-form-item>
      <el-row :gutter="16"
        ><el-col :sm="12"
          ><el-form-item :label="t('members.token')"
            ><el-input
              v-model="form.token"
              type="password"
              autocomplete="new-password"
              show-password /></el-form-item
        ></el-col>
        <el-col :sm="12"
          ><el-form-item :label="t('members.sender')"
            ><el-input
              v-model.trim="form.sender"
              placeholder="+61…" /></el-form-item></el-col
      ></el-row>
      <h3>{{ t("members.optional") }}</h3>
      <el-form-item :label="t('members.appId')"
        ><el-input v-model.trim="form.appId" clearable placeholder="wx…"
      /></el-form-item>
      <el-form-item v-if="form.appId" :label="t('members.appSecret')"
        ><el-input
          v-model="form.appSecret"
          type="password"
          autocomplete="new-password"
          show-password
          :placeholder="form.id ? t('members.keep') : ''"
      /></el-form-item>
      <p v-if="form.appId && form.origin" class="hint">
        {{ t("members.callback") }} · {{ form.origin }}/member/wechat/callback
      </p>
    </el-form>
    <template #footer
      ><el-alert
        v-if="error"
        type="error"
        :title="error"
        :closable="false"
        class="error"
      />
      <el-button @click="clear">{{ t("members.cancel") }}</el-button>
      <el-button type="primary" :loading="busy" @click="save">{{
        t("members.save")
      }}</el-button></template
    >
  </el-drawer>
</template>
<style scoped>
.channels {
  margin: 16px 0 22px;
}

.toggles {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 36px;
}

.toggles label {
  display: flex;
  gap: 10px;
  align-items: center;
}

.hint {
  margin: 0 0 14px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--el-text-color-secondary);
  overflow-wrap: anywhere;
}

h3 {
  padding-top: 18px;
  margin: 18px 0 12px;
  font-size: 15px;
  border-top: 1px solid var(--el-border-color-lighter);
}

.error {
  margin-bottom: 12px;
}
</style>
