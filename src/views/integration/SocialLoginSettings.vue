<script setup lang="ts">
import { computed, reactive } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { permission } from "@/platform/system/resources";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { useRequestScope } from "@/platform/useRequestScope";

type App = components["schemas"]["SocialAppView"];
type Form = components["schemas"]["SocialConfigBody"];
const props = defineProps<{ platform: Form["platform"]; app?: App }>();
const emit = defineEmits<{ close: []; saved: [] }>();
const { t } = useI18n();
const { busy, error, run } = useRequestScope();
const defaultOrigin =
  window.location.protocol === "https:" ? window.location.origin : "";
const form = reactive<Form>({
  platform: props.platform,
  companyId: props.app?.companyId ?? "",
  clientId: props.app?.clientId ?? "",
  version: props.app?.version,
  origin: props.app?.origin ?? defaultOrigin,
  enabled: props.app?.enabled ?? true
});
const needsSecret = computed(
  () =>
    !props.app ||
    props.app.companyId !== form.companyId ||
    props.app.clientId !== form.clientId
);
const callbacks = computed(() => {
  const origin = URL.parse(form.origin);
  if (
    !origin ||
    origin.protocol !== "https:" ||
    origin.username ||
    origin.password ||
    origin.search ||
    origin.hash ||
    origin.pathname !== "/"
  )
    return [];
  return (["login", "bind"] as const).map(flow => {
    const url = new URL(origin.origin);
    url.searchParams.set("social", form.platform);
    url.searchParams.set("flow", flow);
    return { flow, url: url.href };
  });
});
const valid = computed(() =>
  Boolean(
    form.companyId &&
      form.clientId &&
      callbacks.value.length &&
      (!needsSecret.value || form.secret)
  )
);
async function save() {
  if (!valid.value || busy.value) return;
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
  emit("saved");
}
</script>

<template>
  <el-dialog
    :model-value="true"
    :title="t('social.settingsFor', { name: t('social.' + platform) })"
    :close-on-click-modal="false"
    :close-on-press-escape="!busy"
    :show-close="!busy"
    width="min(660px, 96vw)"
    @close="emit('close')"
  >
    <el-alert v-if="error" :title="error" type="error" :closable="false" />
    <el-alert
      v-if="form.origin && form.origin !== defaultOrigin"
      :title="t('social.originWarning')"
      type="warning"
      :closable="false"
    />
    <el-form label-position="top" :disabled="busy" @submit.prevent="save">
      <el-form-item :label="t('social.companyId')"
        ><el-input v-model.trim="form.companyId"
      /></el-form-item>
      <el-form-item :label="t('social.clientId')"
        ><el-input v-model.trim="form.clientId"
      /></el-form-item>
      <el-form-item :label="t('social.secret')">
        <el-input
          v-model="form.secret"
          :placeholder="
            needsSecret ? t('social.enterSecret') : t('social.keepSecret')
          "
          type="password"
          show-password
          autocomplete="new-password"
        />
      </el-form-item>
      <el-form-item :label="t('social.origin')"
        ><el-input
          v-model.trim="form.origin"
          placeholder="https://admin.example.com"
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
      <el-button :disabled="busy" @click="emit('close')">{{
        t("crud.cancel")
      }}</el-button>
      <el-button
        v-perm="permission('socialConfigSave')"
        type="primary"
        :loading="busy"
        :disabled="!valid"
        @click="save"
      >
        {{ t("social.verifyAndSave") }}
      </el-button>
    </template>
  </el-dialog>
</template>
