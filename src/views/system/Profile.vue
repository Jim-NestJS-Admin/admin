<script setup lang="ts">
import { computed, onBeforeUnmount, reactive, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage, type UploadInstance, type UploadProps } from "element-plus";
import UploadIcon from "~icons/ri/upload-line";
import { api, type OperationBody, type OperationResponse } from "@/api/client";
import DefaultAvatar from "@/assets/user.jpg";
import { useUserStoreHook } from "@/store/modules/user";
import { useRequestScope } from "../workflow/model";

const { t } = useI18n();
const user = useUserStoreHook();
const { run, busy, error } = useRequestScope();
const account = ref<OperationResponse<"systemUserMe">["data"]>();
const form = reactive({ nickname: "", email: "", phone: "", bio: "" });
const uploader = ref<UploadInstance>();
const preview = ref<{ file: File; url: string }>();
const previewOpen = ref(false);
const preparing = ref(false);
const avatarError = ref("");
const imageFailed = ref(false);
let previewSequence = 0;

const ownAvatar = computed(() =>
  user.avatar && !imageFailed.value ? user.avatar : DefaultAvatar
);
const organization = computed(
  () => user.organizations.find(org => org.id === user.organizationId)?.name
);
const draft = computed(() => ({
  nickname: form.nickname.trim(),
  email: form.email.trim() || null,
  phone: form.phone.trim() || null,
  bio: form.bio.trim() || null
}));
const dirty = computed(() => {
  const current = account.value;
  return (
    current &&
    (draft.value.nickname !== current.nickname ||
      draft.value.email !== (current.email ?? null) ||
      draft.value.phone !== (current.phone ?? null) ||
      draft.value.bio !== (current.bio ?? null))
  );
});

function applyProfile(data: NonNullable<typeof account.value>) {
  account.value = data;
  user.nickname = data.nickname;
  form.nickname = data.nickname;
  form.email = data.email ?? "";
  form.phone = data.phone ?? "";
  form.bio = data.bio ?? "";
}

async function loadAccount() {
  const data = await run(
    async signal => (await api.systemUserMe({}, { signal })).data
  );
  if (data) applyProfile(data);
}

async function saveProfile() {
  if (!account.value || busy.value || !dirty.value || !draft.value.nickname)
    return;
  const body: OperationBody<"systemUserUpdateProfile"> = {
    version: account.value.version,
    ...draft.value
  };
  const data = await run(
    async (signal, key) =>
      (
        await api.systemUserUpdateProfile(
          { body },
          { signal, headers: { "Idempotency-Key": key(body) } }
        )
      ).data
  );
  if (!data) return;
  applyProfile(data);
  ElMessage.success(t("profile.infoSaved"));
}

async function prepareImage(file: File) {
  const image = await createImageBitmap(file);
  try {
    const side = Math.min(image.width, image.height);
    const output = document.createElement("canvas");
    output.width = output.height = Math.min(side, 384);
    const context = output.getContext("2d");
    if (!context) throw new Error("profile.avatarInvalidFile");
    context.drawImage(
      image,
      (image.width - side) / 2,
      (image.height - side) / 2,
      side,
      side,
      0,
      0,
      output.width,
      output.height
    );
    const blob = await new Promise<Blob | null>(resolve =>
      output.toBlob(resolve, "image/webp", 0.85)
    );
    if (!blob || blob.size > 256 * 1024)
      throw new Error("profile.avatarInvalidFile");
    const extension = blob.type === "image/webp" ? "webp" : "png";
    return new File([blob], `avatar.${extension}`, { type: blob.type });
  } finally {
    image.close();
  }
}

const selectAvatar: UploadProps["onChange"] = async upload => {
  uploader.value?.clearFiles();
  if (!upload.raw || !account.value || busy.value) return;
  avatarError.value = "";
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(upload.raw.type) ||
    upload.raw.size > 10 * 1024 * 1024
  ) {
    avatarError.value = t("profile.avatarInvalidFile");
    return;
  }
  const sequence = ++previewSequence;
  preparing.value = true;
  try {
    const file = await prepareImage(upload.raw);
    if (sequence !== previewSequence) return;
    closePreview();
    preview.value = { file, url: URL.createObjectURL(file) };
    previewOpen.value = true;
  } catch {
    if (sequence === previewSequence)
      avatarError.value = t("profile.avatarInvalidFile");
  } finally {
    if (sequence === previewSequence) preparing.value = false;
  }
};

function closePreview() {
  if (preview.value) URL.revokeObjectURL(preview.value.url);
  preview.value = undefined;
}

async function saveAvatar() {
  if (!account.value || !preview.value || busy.value) return;
  const { file } = preview.value;
  const body = { version: account.value.version, file };
  const data = await run(
    async signal =>
      (await api.systemUserUploadAvatar({ body }, { signal })).data
  );
  if (!data) return;
  account.value = data;
  user.setAvatar(file);
  imageFailed.value = false;
  previewOpen.value = false;
  ElMessage.success(t("profile.avatarSaved"));
}

async function clearAvatar() {
  if (!account.value?.avatar || busy.value) return;
  const body = { version: account.value.version, avatar: null };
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
  account.value = data;
  user.setAvatar(null);
  ElMessage.success(t("profile.avatarSaved"));
}

function resetPreview() {
  previewSequence++;
  previewOpen.value = false;
  preparing.value = false;
  closePreview();
}

watch(
  () => user.epoch,
  () => {
    account.value = undefined;
    Object.assign(form, { nickname: "", email: "", phone: "", bio: "" });
    avatarError.value = "";
    imageFailed.value = false;
    resetPreview();
    if (user.isAuthenticated) void loadAccount();
  },
  { immediate: true }
);
onBeforeUnmount(resetPreview);
</script>

<template>
  <div class="w-full">
    <el-alert
      v-if="error"
      class="mb-4"
      :title="t(error)"
      type="error"
      :closable="false"
    />
    <el-button v-if="error" class="mb-4" :disabled="busy" @click="loadAccount">
      {{ t("oauth.refresh") }}
    </el-button>

    <section
      class="mb-6 border-b border-[var(--el-border-color-lighter)] pb-6"
      aria-labelledby="profile-avatar-title"
    >
      <h2 id="profile-avatar-title" class="mb-3 text-sm font-semibold">
        {{ t("profile.avatar") }}
      </h2>
      <div class="flex flex-wrap items-center gap-4">
        <img
          :src="ownAvatar"
          referrerpolicy="no-referrer"
          alt=""
          class="size-20 rounded-full object-cover"
          @error="imageFailed = true"
        />
        <div class="flex flex-col items-start gap-2">
          <div class="flex flex-wrap items-center gap-2">
            <el-upload
              ref="uploader"
              accept="image/jpeg,image/png,image/webp"
              :auto-upload="false"
              :show-file-list="false"
              :disabled="!account || busy || preparing"
              :on-change="selectAvatar"
            >
              <el-button :disabled="!account || busy" :loading="preparing">
                <UploadIcon class="mr-1.5" aria-hidden="true" />
                {{ t("profile.chooseAvatar") }}
              </el-button>
            </el-upload>
            <el-button
              v-if="account?.avatar"
              text
              :disabled="busy"
              @click="clearAvatar"
            >
              {{ t("profile.resetAvatar") }}
            </el-button>
          </div>
          <p class="text-xs text-[var(--el-text-color-regular)]">
            {{ t("profile.avatarFileHelp") }}
          </p>
        </div>
      </div>
      <p
        v-if="avatarError"
        role="alert"
        class="mt-2 text-sm text-[var(--el-color-danger)]"
      >
        {{ avatarError }}
      </p>
    </section>

    <el-form
      label-position="top"
      :disabled="busy || !account"
      @submit.prevent="saveProfile"
    >
      <div class="grid gap-x-4 sm:grid-cols-2">
        <el-form-item :label="t('profile.nickname')" required>
          <el-input
            v-model="form.nickname"
            maxlength="100"
            autocomplete="nickname"
          />
        </el-form-item>
        <el-form-item :label="t('profile.username')">
          <el-input
            :model-value="account?.username || user.username"
            readonly
          />
        </el-form-item>
        <el-form-item :label="t('profile.email')">
          <el-input
            v-model="form.email"
            type="email"
            maxlength="254"
            autocomplete="email"
          />
        </el-form-item>
        <el-form-item :label="t('profile.phone')">
          <el-input
            v-model="form.phone"
            type="tel"
            maxlength="26"
            autocomplete="tel"
          />
        </el-form-item>
      </div>
      <el-form-item :label="t('profile.bio')">
        <el-input
          v-model="form.bio"
          type="textarea"
          :rows="4"
          maxlength="250"
          show-word-limit
        />
      </el-form-item>
      <dl
        v-if="user.tenant || organization"
        class="mb-5 flex flex-wrap gap-x-8 gap-y-2 text-sm"
      >
        <div v-if="user.tenant">
          <dt class="text-[var(--el-text-color-regular)]">
            {{ t("profile.tenant") }}
          </dt>
          <dd>{{ user.tenant.name }}</dd>
        </div>
        <div v-if="organization">
          <dt class="text-[var(--el-text-color-regular)]">
            {{ t("profile.organization") }}
          </dt>
          <dd>{{ organization }}</dd>
        </div>
      </dl>
      <el-button
        type="primary"
        native-type="submit"
        :disabled="!dirty || !draft.nickname"
        :loading="busy"
      >
        {{ t("profile.saveInfo") }}
      </el-button>
    </el-form>

    <el-dialog
      v-model="previewOpen"
      :title="t('profile.avatarPreview')"
      width="min(400px, 92vw)"
      :show-close="!busy"
      :close-on-click-modal="!busy"
      :close-on-press-escape="!busy"
      @closed="closePreview"
    >
      <el-alert
        v-if="error"
        :title="t(error)"
        type="error"
        :closable="false"
        class="mb-3"
      />
      <img
        v-if="preview"
        :src="preview.url"
        :alt="t('profile.avatarPreview')"
        class="mx-auto size-32 rounded-full object-cover"
      />
      <template #footer>
        <el-button :disabled="busy" @click="previewOpen = false">{{
          t("crud.cancel")
        }}</el-button>
        <el-button type="primary" :loading="busy" @click="saveAvatar">{{
          t("profile.saveAvatar")
        }}</el-button>
      </template>
    </el-dialog>
  </div>
</template>
