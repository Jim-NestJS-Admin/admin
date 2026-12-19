<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRenderIcon } from "@/components/ReIcon/src/hooks";
import AddIcon from "~icons/ri/add-line";
import DeleteIcon from "~icons/ri/delete-bin-line";
import { snake, type ChildDraft } from "./spec";
const { t } = useI18n();
const children = defineModel<ChildDraft[]>({ required: true });
defineProps<{ errorAt: (path: string) => string | undefined }>();
const emit = defineEmits<{ add: []; fields: [index: number] }>();
</script>
<template>
  <h4 class="section-title">{{ t("codegen.childSection") }}</h4>
  <p class="section-tip">{{ t("codegen.childTip") }}</p>
  <div v-if="errorAt('children')" class="form-error">
    {{ errorAt("children") }}
  </div>
  <div class="child-list">
    <div v-for="(child, index) in children" :key="child.key" class="child-row">
      <span class="child-index">{{ index + 1 }}</span>
      <el-form label-position="top" class="child-form">
        <el-form-item
          :label="t('codegen.childTable')"
          :error="errorAt(`children[${index}].tableName`)"
        >
          <el-input v-model="child.tableName" maxlength="48" />
        </el-form-item>
        <el-form-item
          :label="t('codegen.titleLabel')"
          :error="errorAt(`children[${index}].title`)"
        >
          <el-input v-model="child.title" maxlength="30" />
        </el-form-item>
        <el-form-item
          :label="t('codegen.foreignKey')"
          :error="errorAt(`children[${index}].foreignKey`)"
        >
          <el-input v-model="child.foreignKey" maxlength="48">
            <template #append>{{
              child.foreignKey ? snake(child.foreignKey) : "—"
            }}</template>
          </el-input>
        </el-form-item>
        <el-form-item :label="t('codegen.fieldCount')">
          <el-button link type="primary" @click="emit('fields', index)">{{
            t("codegen.childFields", {
              count: child.fields.length
            })
          }}</el-button>
        </el-form-item>
      </el-form>
      <el-button
        link
        type="danger"
        :icon="useRenderIcon(DeleteIcon)"
        :aria-label="t('crud.remove')"
        @click="children.splice(index, 1)"
      />
    </div>
  </div>
  <el-button
    :icon="useRenderIcon(AddIcon)"
    :disabled="children.length >= 5"
    @click="emit('add')"
    >{{ t("codegen.addChild") }}</el-button
  >
</template>
<style scoped>
.section-title {
  margin: 0 0 12px;
  font-size: var(--el-font-size-base);
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.section-tip {
  margin: -4px 0 16px;
  font-size: var(--el-font-size-small);
  color: var(--el-text-color-secondary);
}

.form-error {
  margin: 0 0 8px;
  font-size: var(--el-font-size-small);
  color: var(--el-color-danger);
}

.child-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 12px;
}

.child-row {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 12px 12px 0;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
}

.child-index {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-top: 30px;
  font-size: var(--el-font-size-small);
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
  border-radius: 50%;
}

.child-row > .el-button {
  margin-top: 34px;
}

.child-form {
  display: grid;
  flex: 1;
  grid-template-columns: 1.2fr 1fr 1.4fr 0.6fr;
  gap: 0 12px;
  min-width: 0;
}

@media (width <= 900px) {
  .child-form {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
