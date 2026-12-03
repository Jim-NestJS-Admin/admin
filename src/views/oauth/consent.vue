<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { useUserStoreHook } from "@/store/modules/user";
import { onSessionReset } from "@/platform/lifecycle";
import { useRequestScope } from "../workflow/model";
const { t, te } = useI18n(),
  user = useUserStoreHook(),
  route = useRoute(),
  router = useRouter(),
  { busy, error, run, reset } = useRequestScope();
const detail = ref<components["schemas"]["OAuthInteractionResult"]>(),
  selected = ref<string[]>([]);
const organization = computed(() => {
  const id = detail.value?.orgId;
  return (
    user.organizations.find(org => org.id === id)?.name ??
    t("oauth.consentOrganization", { id })
  );
});
const permissions = computed(() =>
  (detail.value?.scopes ?? []).map(code => {
    const [module, action] = code.split(":");
    const titleKey = `oauth.permissionModules.${module}`;
    const detailKey = `oauth.permissionDetails.${module}.${action}`;
    const level =
      action === "read" || action === "write" || action === "risk"
        ? action
        : "other";
    const title = te(titleKey) ? t(titleKey) : t("oauth.permissionUnknown");
    const tag: "danger" | "warning" | "info" =
      level === "risk" ? "danger" : level === "write" ? "warning" : "info";
    return {
      code,
      title,
      tag,
      level: t(`oauth.permissionLevels.${level}`),
      description: te(detailKey)
        ? t(detailKey)
        : t(`oauth.permissionFallback.${level}`, { module: title, code })
    };
  })
);
async function load() {
  const uid = String(route.query.uid ?? "");
  await run(async signal => {
    const response = await api.oauthInteractionDetails(
      { query: { uid } },
      { signal, withCredentials: true }
    );
    if (signal.aborted) return;
    detail.value = response.data;
    selected.value = response.data.scopes.filter(scope =>
      scope.endsWith(":read")
    );
  });
}
async function complete(approve: boolean) {
  if (!detail.value) return;
  await run(async (signal, key) => {
    const body = {
      uid: detail.value!.uid,
      approve,
      scopes: approve ? selected.value : []
    };
    const response = await api.oauthInteractionComplete(
      { body },
      {
        signal,
        withCredentials: true,
        headers: { "Idempotency-Key": key(body) }
      }
    );
    if (signal.aborted) return;
    const target = new URL(response.data.redirectTo);
    if (
      !["http:", "https:"].includes(target.protocol) ||
      !/^\/oauth\/authorize\//.test(target.pathname)
    )
      throw new Error(t("oauth.invalidResume"));
    window.location.assign(target.href);
  });
}
const stop = onSessionReset(() => {
  reset();
  detail.value = undefined;
  selected.value = [];
});
onBeforeUnmount(stop);
onMounted(load);
</script>
<template>
  <main class="consent-page">
    <el-card shadow="never" class="consent-card">
      <header class="consent-header">
        <p class="consent-caption">{{ t("oauth.consent") }}</p>
        <h1>{{ detail?.clientName ?? t("oauth.consent") }}</h1>
        <p v-if="detail">
          {{
            t("oauth.consentContext", {
              tenant: detail.tenantName,
              organization
            })
          }}
        </p>
      </header>

      <el-alert
        v-if="error"
        :title="error"
        type="error"
        :closable="false"
        show-icon
      />
      <p v-if="busy && !detail" role="status">
        {{ t("oauth.consentLoading") }}
      </p>
      <fieldset v-if="detail" class="consent-scopes" :disabled="busy">
        <legend>{{ t("oauth.scopes") }}</legend>
        <p class="consent-hint">{{ t("oauth.consentHint") }}</p>
        <p v-if="!permissions.length">{{ t("oauth.consentEmpty") }}</p>
        <div v-else class="consent-list">
          <label
            v-for="permission in permissions"
            :key="permission.code"
            class="consent-option"
          >
            <input
              v-model="selected"
              type="checkbox"
              :value="permission.code"
            />
            <span class="consent-option-text">
              <strong>{{ permission.title }}</strong>
              <span>{{ permission.description }}</span>
            </span>
            <el-tag :type="permission.tag" size="small" effect="plain">
              {{ permission.level }}
            </el-tag>
          </label>
        </div>
      </fieldset>

      <footer class="consent-footer">
        <div class="consent-links">
          <el-button link @click="router.push('/authorizations')">
            {{ t("oauth.myGrants") }}
          </el-button>
          <el-button v-if="error" link :disabled="busy" @click="load">
            {{ t("oauth.refresh") }}
          </el-button>
        </div>
        <div v-if="detail" class="consent-actions">
          <el-button :disabled="busy" @click="complete(false)">
            {{ t("oauth.deny") }}
          </el-button>
          <el-button
            type="primary"
            :loading="busy"
            :disabled="permissions.length > 0 && !selected.length"
            @click="complete(true)"
          >
            {{ t("oauth.approve") }}
          </el-button>
        </div>
      </footer>
    </el-card>
  </main>
</template>

<style scoped>
.consent-page {
  min-height: 100vh;
  padding: clamp(20px, 6vw, 64px) 16px;
  background: var(--el-bg-color-page);
}

.consent-card {
  --el-card-padding: clamp(18px, 4vw, 32px);

  max-width: 690px;
  margin-inline: auto;
  border-radius: 14px;
}

.consent-header {
  margin-block-end: 24px;
}

.consent-header h1 {
  margin: 5px 0 8px;
  font-size: clamp(24px, 4vw, 32px);
  line-height: 1.25;
  color: var(--el-text-color-primary);
  overflow-wrap: anywhere;
}

.consent-header p,
.consent-hint {
  margin: 0;
  line-height: 1.55;
  color: var(--el-text-color-regular);
}

.consent-header .consent-caption {
  font-size: 13px;
  font-weight: 600;
}

.consent-scopes {
  min-inline-size: 0;
  padding: 0;
  margin: 20px 0 0;
  border: 0;
}

.consent-scopes legend {
  padding: 0;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.consent-hint {
  margin: 6px 0 12px;
  font-size: 14px;
}

.consent-list {
  display: grid;
  border: 1px solid var(--el-border-color);
  border-radius: 10px;
}

.consent-option {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 12px;
  align-items: start;
  padding: 12px 14px;
  cursor: pointer;
  border-radius: 8px;
}

.consent-option + .consent-option {
  border-block-start: 1px solid var(--el-border-color-lighter);
}

.consent-option:hover,
.consent-option:focus-within {
  background: var(--el-fill-color-light);
}

.consent-option:focus-within {
  outline: 2px solid var(--el-color-primary);
  outline-offset: -2px;
}

.consent-option input {
  inline-size: 17px;
  block-size: 17px;
  margin: 2px 0 0;
  accent-color: var(--el-color-primary);
}

.consent-option-text {
  display: grid;
  gap: 3px;
  line-height: 1.45;
  color: var(--el-text-color-primary);
  overflow-wrap: anywhere;
}

.consent-option-text > span {
  font-size: 13px;
  color: var(--el-text-color-regular);
}

.consent-footer,
.consent-actions,
.consent-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.consent-footer {
  justify-content: space-between;
  padding-block-start: 18px;
  margin-block-start: 22px;
  border-block-start: 1px solid var(--el-border-color-lighter);
}

.consent-footer :deep(.el-button + .el-button) {
  margin: 0;
}

@media (width <= 480px) {
  .consent-footer {
    flex-direction: column-reverse;
    align-items: stretch;
  }

  .consent-actions > :deep(.el-button) {
    flex: 1;
  }
}
</style>
