<script setup lang="ts">
import { computed, reactive, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { permission } from "@/platform/system/resources";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { useRequestScope } from "@/platform/useRequestScope";

type App = components["schemas"]["SocialAppView"];
type Form = components["schemas"]["SocialConfigBody"];
const open = defineModel<boolean>({ required: true });
const { t } = useI18n();
const { busy, error, run, reset } = useRequestScope();
const list = ref<App[]>([]);
const platforms = ["wecom", "dingtalk", "feishu"] as const;
const form = reactive<Form>({
  platform: "wecom",
  companyId: "",
  clientId: "",
  origin: window.location.origin,
  enabled: false
});
const callbacks = computed(() => {
  const origin = URL.parse(form.origin);
  if (!origin || origin.protocol !== "https:") return [];
  return (["login", "bind"] as const).map(flow => {
    const url = new URL(origin.origin);
    url.searchParams.set("social", form.platform);
    url.searchParams.set("flow", flow);
    return { flow, url: url.href };
  });
});
function select(platform: Form["platform"]) {
  const app = list.value.find(item => item.platform === platform);
  Object.assign(form, {
    platform,
    companyId: app?.companyId ?? "",
    clientId: app?.clientId ?? "",
    origin: app?.origin ?? window.location.origin,
    enabled: app?.enabled ?? false,
    version: app?.version,
    secret: undefined
  });
}
async function load(platform: Form["platform"]) {
  await run(async signal => {
    const response = await api.socialConfigList({}, { signal });
    if (!signal.aborted) {
      list.value = response.data.list;
      select(platform);
    }
  });
}
async function save() {
  const body = { ...form, secret: form.secret || undefined };
  const saved = await run(async signal => {
    await api.socialConfigSave(
      { body },
      { signal, headers: { "Idempotency-Key": crypto.randomUUID() } }
    );
    return true;
  });
  if (!saved) return;
  form.secret = undefined;
  ElMessage.success(t("social.saved"));
  await load(form.platform);
}
watch(open, value => {
  if (value) void load(form.platform);
  else {
    reset();
    form.secret = undefined;
  }
});
</script>

<template>
  <el-dialog
    v-model="open"
    :title="t('social.configuration')"
    width="min(660px, 96vw)"
  >
    <el-alert v-if="error" :title="error" type="error" :closable="false" />
    <el-tabs
      :model-value="form.platform"
      @update:model-value="select($event as Form['platform'])"
    >
      <el-tab-pane
        v-for="platform in platforms"
        :key="platform"
        :name="platform"
        :label="t(`social.${platform}`)"
        :disabled="busy"
      />
    </el-tabs>
    <el-form label-position="top" :disabled="busy" @submit.prevent="save">
      <el-form-item :label="t('social.companyId')"
        ><el-input v-model="form.companyId"
      /></el-form-item>
      <el-form-item :label="t('social.clientId')"
        ><el-input v-model="form.clientId"
      /></el-form-item>
      <el-form-item :label="t('social.secret')">
        <el-input
          v-model="form.secret"
          type="password"
          show-password
          autocomplete="new-password"
        />
      </el-form-item>
      <el-form-item :label="t('social.origin')"
        ><el-input v-model="form.origin"
      /></el-form-item>
      <el-form-item
        v-for="entry in callbacks"
        :key="entry.flow"
        :label="t(`social.callback_${entry.flow}`)"
      >
        <el-input :model-value="entry.url" readonly />
      </el-form-item>
      <el-form-item :label="t('social.enabled')"
        ><el-switch v-model="form.enabled"
      /></el-form-item>
    </el-form>
    <template #footer>
      <el-button
        v-perm="permission('integrationAppSave')"
        type="primary"
        :loading="busy"
        :disabled="!form.companyId || !form.clientId || !form.origin"
        @click="save"
      >
        {{ t("social.verifyAndSave") }}
      </el-button>
    </template>
  </el-dialog>
</template>
