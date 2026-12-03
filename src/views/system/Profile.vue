<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import { api, type OperationResponse } from "@/api/client";
import Avatar from "@/assets/user.jpg";
import { useUserStoreHook } from "@/store/modules/user";
import { useRequestScope } from "../workflow/model";
import PasswordDialog from "./PasswordDialog.vue";

const { t } = useI18n();
const user = useUserStoreHook();
const { run, busy, error } = useRequestScope();
const account = ref<OperationResponse<"systemUserMe">["data"]>();
const avatarInput = ref("");
const avatarError = ref("");
const imageFailed = ref(false);
const passwordOpen = ref(false);
const organization = computed(
  () => user.organizations.find(org => org.id === user.organizationId)?.name
);

function applyAccount(data: NonNullable<typeof account.value>) {
  account.value = data;
  if (data.avatar !== undefined) user.avatar = data.avatar ?? "";
  avatarInput.value = user.avatar;
  imageFailed.value = false;
}

async function loadAccount() {
  const data = await run(
    async signal => (await api.systemUserMe({}, { signal })).data
  );
  if (data) applyAccount(data);
}

async function saveAvatar() {
  if (!account.value || busy.value) return;
  avatarError.value = "";
  const avatar = avatarInput.value.trim() || null;
  const body = { version: account.value.version, avatar };
  const data = await run(
    async (signal, key) =>
      (
        await api.systemUserChangeAvatar(
          { body },
          { signal, headers: { "Idempotency-Key": key(body) } }
        )
      ).data
  );
  if (!data) return;
  user.avatar = data.avatar ?? "";
  applyAccount(data);
  ElMessage.success(t("profile.avatarSaved"));
}

function submitAvatar() {
  const value = avatarInput.value.trim();
  if (value && !/^https:\/\/\S+$/i.test(value)) {
    avatarError.value = t("profile.avatarInvalid");
    return;
  }
  void saveAvatar();
}

watch(
  () => user.epoch,
  () => {
    account.value = undefined;
    avatarInput.value = "";
    avatarError.value = "";
    passwordOpen.value = false;
    if (user.isAuthenticated) void loadAccount();
  },
  { immediate: true }
);
</script>

<template>
  <main class="mx-auto flex w-full max-w-5xl flex-col gap-4">
    <el-card shadow="never">
      <div class="flex flex-wrap items-center gap-4">
        <img
          :src="!imageFailed && user.avatar ? user.avatar : Avatar"
          referrerpolicy="no-referrer"
          alt=""
          class="size-16 rounded-full object-cover"
          @error="imageFailed = true"
        />
        <div>
          <h1 class="text-xl font-semibold">{{ t("profile.title") }}</h1>
          <p class="mt-1 text-sm text-[var(--el-text-color-regular)]">
            {{ account?.nickname || user.nickname || user.username }}
          </p>
        </div>
      </div>
      <dl
        class="mt-5 grid gap-3 border-t border-[var(--el-border-color-lighter)] pt-4 text-sm sm:grid-cols-3"
      >
        <div>
          <dt class="text-[var(--el-text-color-secondary)]">
            {{ t("profile.username") }}
          </dt>
          <dd class="mt-1 break-all">
            {{ account?.username || user.username }}
          </dd>
        </div>
        <div v-if="user.tenant">
          <dt class="text-[var(--el-text-color-secondary)]">
            {{ t("profile.tenant") }}
          </dt>
          <dd class="mt-1">{{ user.tenant.name }}</dd>
        </div>
        <div v-if="organization">
          <dt class="text-[var(--el-text-color-secondary)]">
            {{ t("profile.organization") }}
          </dt>
          <dd class="mt-1">{{ organization }}</dd>
        </div>
      </dl>
    </el-card>

    <el-card shadow="never">
      <template #header>
        <h2 class="font-semibold">{{ t("profile.avatar") }}</h2>
      </template>
      <el-alert
        v-if="error"
        class="mb-4"
        :title="t(error)"
        type="error"
        :closable="false"
      />
      <el-form label-position="top" @submit.prevent="submitAvatar">
        <el-form-item :label="t('profile.avatarUrl')" :error="avatarError">
          <el-input
            v-model="avatarInput"
            class="!max-w-xl"
            inputmode="url"
            maxlength="500"
            :aria-describedby="'profile-avatar-help'"
            :disabled="busy || !account"
            @input="avatarError = ''"
          />
          <p
            id="profile-avatar-help"
            class="mt-1 text-sm text-[var(--el-text-color-regular)]"
          >
            {{ t("profile.avatarHelp") }}
          </p>
        </el-form-item>
        <el-button
          type="primary"
          native-type="submit"
          :loading="busy"
          :disabled="
            !account ||
            (avatarInput.trim() || null) === (account.avatar ?? null)
          "
        >
          {{ t("profile.saveAvatar") }}
        </el-button>
        <el-button v-if="error" :disabled="busy" @click="loadAccount">
          {{ t("oauth.refresh") }}
        </el-button>
      </el-form>
    </el-card>

    <el-card shadow="never">
      <template #header>
        <h2 class="font-semibold">{{ t("profile.security") }}</h2>
      </template>
      <div class="flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-[var(--el-text-color-regular)]">
          {{ t("profile.passwordHelp") }}
        </p>
        <el-button @click="passwordOpen = true">{{
          t("system.changePassword")
        }}</el-button>
      </div>
    </el-card>
    <PasswordDialog v-model="passwordOpen" />
  </main>
</template>
