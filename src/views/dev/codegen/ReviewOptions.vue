<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import {
  type SpecDraft,
  reviewCandidates,
  toggleReview,
  newField
} from "./spec";
const props = defineProps<{ draft: SpecDraft }>();
const emit = defineEmits<{
  addEnabled: [field: SpecDraft["fields"][number]];
}>();
const { t } = useI18n();
const options = computed(() => props.draft.options);
const lines = computed(() => options.value.reviewLines);
const header = computed(() => reviewCandidates(props.draft.fields));
const detail = computed(() =>
  reviewCandidates(props.draft.children[0]?.fields ?? [])
);
const enabled = computed(() =>
  props.draft.fields.find(
    f => f.property === "enabled" || f.column === "enabled"
  )
);
const mappings = ["quantity", "unitPrice"] as const;
function candidates(key: (typeof mappings)[number]) {
  return detail.value.filter(
    f =>
      lines.value?.fields.includes(f.property) &&
      (key === "quantity"
        ? f.type === "int"
        : f.type === "money" && f.scale === 2)
  );
}
function syncMappings(fields: string[]) {
  const mapping = lines.value;
  if (!mapping) return;
  for (const key of mappings) {
    if (!fields.includes(mapping[key] ?? "")) mapping[key] = "";
  }
}
function addEnabled() {
  if (enabled.value) return;
  emit("addEnabled", {
    ...newField("boolean"),
    property: "enabled",
    column: "enabled",
    nullable: false,
    defaultText: "true",
    label: t("codegen.enabled"),
    autoLabel: false
  });
}
</script>
<template>
  <section class="review">
    <div class="review-title">
      <strong>{{ t("codegen.review.title") }}</strong>
      <el-switch
        :aria-label="t('codegen.review.title')"
        :model-value="!!options.reviewFields"
        @change="toggleReview(draft, !!$event)"
      />
    </div>
    <p>{{ t("codegen.review.tip") }}</p>
    <el-form v-if="options.reviewFields" label-position="top">
      <el-alert
        v-if="
          !enabled ||
          enabled.property !== 'enabled' ||
          enabled.nullable ||
          enabled.type !== 'boolean'
        "
        type="warning"
        :closable="false"
        :title="t('codegen.review.needsEnabled')"
      >
        <el-button v-if="!enabled" text type="primary" @click="addEnabled">{{
          t("codegen.review.addEnabled")
        }}</el-button>
      </el-alert>
      <el-form-item :label="t('codegen.review.header')" required>
        <el-select
          v-model="options.reviewFields"
          filterable
          multiple
          :multiple-limit="20"
          :placeholder="t('codegen.review.choose')"
        >
          <el-option
            v-for="f in header"
            :key="f.key"
            :label="f.label || f.property"
            :value="f.property"
          />
        </el-select>
      </el-form-item>
      <template v-if="lines">
        <el-alert
          v-if="draft.children.length !== 1"
          type="warning"
          :closable="false"
          :title="t('codegen.review.oneChild')"
        />
        <template v-else>
          <el-form-item :label="t('codegen.review.detail')" required>
            <el-select
              v-model="lines.fields"
              filterable
              multiple
              :multiple-limit="20"
              :placeholder="t('codegen.review.choose')"
              @change="syncMappings"
            >
              <el-option
                v-for="f in detail"
                :key="f.key"
                :label="f.label || f.property"
                :value="f.property"
              />
            </el-select>
          </el-form-item>
          <div class="mapping">
            <el-form-item
              v-for="key in mappings"
              :key="key"
              :label="t('codegen.review.' + key)"
              :required="!!(lines.quantity || lines.unitPrice)"
            >
              <el-select
                v-model="lines[key]"
                clearable
                :placeholder="t('codegen.review.map')"
                :no-data-text="t('codegen.review.map')"
              >
                <el-option
                  v-for="f in candidates(key)"
                  :key="f.key"
                  :label="f.label || f.property"
                  :value="f.property"
                />
              </el-select>
            </el-form-item>
          </div>
          <small>{{ t("codegen.review.noSelf") }}</small>
        </template>
      </template>
    </el-form>
  </section>
</template>
<style scoped>
.review {
  padding: 16px;
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 6px;
}

.review-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.review p,
.review small {
  font-size: var(--el-font-size-small);
  line-height: 1.6;
  color: var(--el-text-color-regular);
}

.review p {
  margin: 4px 0;
}

.review :deep(.el-form) {
  margin-top: 12px;
}

.mapping {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
  gap: 0 16px;
}
</style>
