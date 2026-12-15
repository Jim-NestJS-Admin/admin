<script setup lang="ts">
import { ref } from "vue";
import { ElMessage } from "element-plus";
import { useI18n } from "vue-i18n";
import { api } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { hasPerms } from "@/utils/auth";
import { mutation, loadAll, showFailure, type Cms } from "./content";
const emit = defineEmits<{ saved: [id: string] }>();
const { t } = useI18n();
const model = ref<Cms["CmsTypeSave"]>();
const forms = ref<Cms["FormDefinitionRow"][]>([]);
const busy = ref(false);
const chooseMode = ref(false);
async function open(
  mode?: Cms["CmsTypeItem"]["mode"],
  item?: Cms["CmsTypeItem"],
  available?: Cms["FormDefinitionRow"][]
) {
  chooseMode.value = !mode;
  model.value = item
    ? { ...item }
    : { code: "", name: "", enabled: true, mode: mode ?? "collection" };
  if (!hasPerms(permission("formDefinitionCurrentPage"))) return;
  try {
    forms.value =
      available ??
      (
        await loadAll(p =>
          api.formDefinitionCurrentPage({ body: { page: p, size: 100 } })
        )
      ).filter(f => !f.archived);
  } catch (e) {
    showFailure(e, t);
  }
}
defineExpose({ open, busy });
async function saveModel() {
  if (busy.value) return;
  busy.value = true;
  try {
    if (!model.value) return;
    const b = model.value;
    if (!b.name.trim() || !/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$/.test(b.code)) {
      ElMessage.warning(t("studio.modelRequired"));
      return;
    }
    const { data } = await api.cmsContentType(
      { body: { ...b, formId: b.formId || undefined } },
      mutation()
    );
    model.value = undefined;

    ElMessage.success(t("studio.saved"));
    emit("saved", data.id);
  } catch (e) {
    showFailure(e, t);
  } finally {
    busy.value = false;
  }
}
</script>
<template>
  <el-dialog
    :model-value="!!model"
    :close-on-click-modal="false"
    :show-close="!busy"
    :close-on-press-escape="!busy"
    :title="t('studio.model')"
    width="min(480px,95vw)"
    @close="model = undefined"
  >
    <el-form v-if="model" label-position="top" :disabled="busy"
      ><p class="hint">{{ t("studio.modelsHint") }}</p>
      <el-form-item required :label="t('studio.name')"
        ><el-input v-model="model.name" maxlength="96"
      /></el-form-item>
      <el-form-item :label="t('studio.mode')"
        ><el-radio-group v-model="model.mode" :disabled="!chooseMode"
          ><el-radio-button value="collection">{{
            t("studio.collection")
          }}</el-radio-button
          ><el-radio-button value="single">{{
            t("studio.single")
          }}</el-radio-button></el-radio-group
        ></el-form-item
      >
      <el-form-item required :label="t('studio.code')"
        ><el-input
          v-model="model.code"
          maxlength="48"
          placeholder="article"
          :disabled="!!model.id"
      /></el-form-item>
      <el-form-item
        v-if="hasPerms(permission('formDefinitionCurrentPage'))"
        :label="t('studio.form')"
        ><el-select
          v-model="model.formId"
          filterable
          clearable
          :placeholder="t('studio.basic')"
          :disabled="!!model.id"
          ><el-option
            v-for="f in forms"
            :key="f.id"
            :label="f.name + ' · v' + f.revision"
            :value="f.id"
        /></el-select>
        <el-button
          v-if="
            !model.id &&
            $router.getRoutes().some(route => route.path === '/form/definition')
          "
          v-perm="permission('formDefinitionPage')"
          link
          type="primary"
          @click="$router.push('/form/definition')"
          >{{ t("studio.design") }}</el-button
        ></el-form-item
      >
      <el-switch v-model="model.enabled" :active-text="t('studio.enabled')" />
    </el-form>
    <template #footer
      ><el-button :disabled="busy" @click="model = undefined">{{
        t("studio.back")
      }}</el-button
      ><el-button
        v-perm="permission('cmsContentType')"
        type="primary"
        :loading="busy"
        @click="saveModel"
        >{{ t("studio.save") }}</el-button
      ></template
    >
  </el-dialog>
</template>
<style scoped>
.hint {
  margin-bottom: 16px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--el-text-color-secondary);
}
</style>
