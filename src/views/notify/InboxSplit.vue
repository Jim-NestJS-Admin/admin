<script setup lang="ts">
import { ElSplitter, ElSplitterPanel } from "element-plus";
defineProps<{ narrow: boolean; reading: boolean; minimum: number }>();
</script>
<template>
  <!-- 不重建面板，避免切换宽度后分栏顺序变化或丢失未提交的审批意见。 -->
  <el-splitter class="inbox-split" :class="{ single: narrow }">
    <el-splitter-panel
      :class="{ concealed: narrow && reading }"
      size="34%"
      :min="minimum"
      max="49%"
      :resizable="!narrow"
    >
      <slot name="list" />
    </el-splitter-panel>
    <el-splitter-panel
      :class="{ concealed: narrow && !reading }"
      :resizable="!narrow"
    >
      <slot name="reader" />
    </el-splitter-panel>
  </el-splitter>
</template>
<style scoped>
.inbox-split :deep(.el-splitter-panel) {
  overflow: hidden;
}

.inbox-split.single {
  display: block;
}

.single :deep(.el-splitter-panel) {
  width: 100%;
  height: 100%;
}

.single :deep(.concealed),
.single :deep(.el-splitter-bar) {
  display: none;
}
</style>
