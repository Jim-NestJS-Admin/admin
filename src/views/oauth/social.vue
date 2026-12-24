<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import WeCom from "~icons/ant-design/wechat-work-filled";
import DingTalk from "~icons/ri/dingding-fill";
import Feishu from "~icons/icon-park-solid/lark-one";
import { useUserStoreHook } from "@/store/modules/user";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { permission } from "@/platform/system/resources";
import { onSessionReset } from "@/platform/lifecycle";
import { useRequestScope } from "@/platform/useRequestScope";
import SocialLoginSettings from "../integration/SocialLoginSettings.vue";

type App = components["schemas"]["SocialAppView"];
type Platform = App["platform"];
const { t } = useI18n();
const user = useUserStoreHook();
const { busy, error, run } = useRequestScope();
const icons = { wecom: WeCom, dingtalk: DingTalk, feishu: Feishu };
const list = ref<App[]>();
const editing = ref<Platform>();
const selected = computed(() =>
  list.value?.find(app => app.platform === editing.value)
);
const platforms = computed<Platform[]>(() =>
  user.tenant?.platform ? ["wecom"] : ["wecom", "dingtalk", "feishu"]
);
const rows = computed(() =>
  platforms.value.map(platform => ({
    platform,
    app: list.value?.find(app => app.platform === platform)
  }))
);
const stop = onSessionReset(() => {
  list.value = undefined;
  editing.value = undefined;
});
onBeforeUnmount(stop);

async function load() {
  editing.value = undefined;
  list.value = undefined;
  const response = await run(signal => api.socialConfigList({}, { signal }));
  if (response) list.value = response.data.list;
}
async function toggle(app: App) {
  const { platform, version, companyId, clientId, origin, enabled } = app;
  const saved = await run((signal, key) => {
    const body = {
      platform,
      version,
      companyId,
      clientId,
      origin,
      enabled: !enabled
    };
    return api.socialConfigSave(
      { body },
      { signal, headers: { "Idempotency-Key": key(body) } }
    );
  });
  if (!saved) return;
  ElMessage.success(t("social.saved"));
  await load();
}
onMounted(load);
</script>

<template>
  <div class="social-page">
    <el-card shadow="never" class="page-panel">
      <template #header>
        <div class="social-heading">
          <h2>{{ t("menus.routes.authorization__social") }}</h2>
          <el-button :loading="busy" @click="load">{{
            t("crud.refresh")
          }}</el-button>
        </div>
        <p class="help">
          {{
            t(
              user.tenant?.platform
                ? "social.platformHelp"
                : "social.businessHelp"
            )
          }}
          <router-link to="/profile/security">{{
            t("social.linkAccount")
          }}</router-link>
        </p>
      </template>
      <el-alert v-if="error" :closable="false" type="error" :title="error" />
      <el-skeleton v-if="!list && busy" :rows="3" animated />
      <template v-if="list">
        <section
          v-for="{ platform, app } in rows"
          :key="platform"
          class="provider"
          :aria-label="t('social.' + platform)"
        >
          <div class="social-heading">
            <div class="brand">
              <component
                :is="icons[platform]"
                class="provider-logo"
                aria-hidden="true"
              />
              <h3>{{ t("social." + platform) }}</h3>
              <el-tag :type="app?.enabled ? 'success' : 'info'" effect="light">
                {{
                  t(
                    !app
                      ? "social.missing"
                      : app.enabled
                        ? "social.active"
                        : "social.inactive"
                  )
                }}
              </el-tag>
            </div>
            <div v-perm="permission('socialConfigSave')" class="actions">
              <el-button
                :type="app ? 'default' : 'primary'"
                :disabled="busy"
                @click="editing = platform"
                >{{ t(app ? "crud.edit" : "social.configure") }}</el-button
              >
              <el-popconfirm
                v-if="app"
                width="280"
                :title="
                  t(
                    app.enabled ? 'social.stopConfirm' : 'social.startConfirm',
                    { name: t('social.' + platform) }
                  )
                "
                :confirm-button-text="t('crud.confirm')"
                :cancel-button-text="t('crud.cancel')"
                @confirm="toggle(app)"
              >
                <template #reference>
                  <el-button
                    :type="app.enabled ? 'danger' : 'primary'"
                    plain
                    :disabled="busy"
                    >{{
                      t(app.enabled ? "social.stop" : "social.start")
                    }}</el-button
                  >
                </template>
              </el-popconfirm>
            </div>
          </div>
          <dl v-if="app" class="record">
            <div>
              <dt>{{ t("social.companyId") }}</dt>
              <dd>{{ app.companyId }}</dd>
            </div>
            <div>
              <dt>{{ t("social.clientId") }}</dt>
              <dd>{{ app.clientId }}</dd>
            </div>
            <div class="wide">
              <dt>{{ t("social.callback_login") }}</dt>
              <dd>{{ app.callback }}</dd>
            </div>
            <div class="wide">
              <dt>{{ t("social.callback_bind") }}</dt>
              <dd>{{ app.bindCallback }}</dd>
            </div>
          </dl>
          <p v-else class="help">
            {{ t("social.pendingHint", { name: t("social." + platform) }) }}
          </p>
        </section>
      </template>
    </el-card>
    <SocialLoginSettings
      v-if="editing"
      :platform="editing"
      :app="selected"
      @close="editing = undefined"
      @saved="load"
    />
  </div>
</template>
<style scoped>
.social-page :deep(.el-card__header) {
  display: block;
}

.social-page :deep(.el-card__header .help) {
  font-size: 14px;
  font-weight: 400;
}

.social-page {
  font-size: 14px;
}

.social-heading,
.brand,
.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}

.social-heading {
  gap: 12px;
  justify-content: space-between;
}

.brand {
  gap: 10px;
}

.provider-logo {
  font-size: 26px;
  color: var(--el-color-primary);
}

h2,
h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.help {
  margin: 8px 0 0;
  line-height: 1.7;
  color: var(--el-text-color-regular);
}

.help a {
  color: var(--el-color-primary);
}

.provider + .provider {
  padding-top: 22px;
  margin-top: 22px;
  border-top: 1px solid var(--el-border-color-lighter);
}

.record {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 24px;
  padding: 16px;
  margin: 16px 0 0;
  background: var(--el-fill-color-lighter);
  border-radius: var(--el-border-radius-base);
}

.record div {
  display: flex;
  gap: 8px 14px;
  min-width: 0;
}

.wide {
  grid-column: 1/-1;
}

dt {
  min-width: 9em;
  color: var(--el-text-color-regular);
}

dd {
  margin: 0;
  overflow-wrap: anywhere;
  user-select: all;
}

@media (width <= 860px) {
  .record {
    grid-template-columns: minmax(0, 1fr);
  }

  .record div {
    flex-direction: column;
    gap: 3px;
  }

  dt {
    font-size: 13px;
  }
}
</style>
