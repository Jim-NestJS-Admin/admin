<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import ProfileIcon from "~icons/ri/file-list-3-line";
import HistoryIcon from "~icons/ri/history-line";

interface DetailItem {
  field: string;
  label: string;
  dict?: string;
  type?: string;
  wide: boolean;
}
const props = defineProps<{ items: DetailItem[] }>();
const { t } = useI18n();
const metadata = new Set([
  "id",
  "version",
  "createdAt",
  "createdBy",
  "updatedAt",
  "updatedBy",
  "deletedAt",
  "deletedBy"
]);
// 仅对调用方已按字段权限筛过的可见项分组，保持各组内的配置顺序。
const groups = computed(() =>
  [
    {
      title: "crud.basicInfo",
      icon: ProfileIcon,
      items: props.items.filter(item => !metadata.has(item.field))
    },
    {
      title: "crud.recordInfo",
      icon: HistoryIcon,
      items: props.items.filter(item => metadata.has(item.field))
    }
  ].filter(group => group.items.length)
);
</script>

<template>
  <div class="record-details">
    <section v-for="group in groups" :key="group.title">
      <h3>
        <component :is="group.icon" aria-hidden="true" />{{ t(group.title) }}
      </h3>
      <dl>
        <div
          v-for="item in group.items"
          :key="item.field"
          :class="{ wide: item.wide }"
        >
          <dt>{{ item.label }}</dt>
          <dd><slot :item="item" /></dd>
        </div>
      </dl>
    </section>
    <el-empty v-if="!groups.length" :image-size="72" />
  </div>
</template>

<style scoped lang="scss">
.record-details {
  padding-block: 4px 12px;
  container-type: inline-size;
  overflow-wrap: anywhere;
}

section + section {
  padding-top: 20px;
  margin-top: 22px;
  border-top: 1px solid var(--el-border-color-lighter);
}

h3 {
  display: flex;
  gap: 8px;
  align-items: center;
  margin: 0 0 16px;
  font-size: 15px;
  font-weight: 600;
  color: var(--el-text-color-primary);

  svg {
    flex: none;
    font-size: 18px;
    color: var(--nav-tab-text, var(--el-color-primary));
  }
}

dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px 28px;
  margin: 0;
}

dl > div {
  min-width: 0;
}

.wide {
  grid-column: 1 / -1;
}

dt {
  margin-bottom: 4px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--el-text-color-regular);
}

dd {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--el-text-color-primary);
  white-space: pre-wrap;
}

dd :deep(.el-space__item) {
  max-width: 100%;
}

dd :deep(.el-space__item .el-tag) {
  max-width: 100%;
  height: auto;
  min-height: 24px;
  line-height: 1.5;
  overflow-wrap: anywhere;
  white-space: normal;
}

@container (width < 460px) {
  dl {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
}
</style>
