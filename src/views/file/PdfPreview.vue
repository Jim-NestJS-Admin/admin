<script setup lang="ts">
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import VuePdfEmbed from "vue-pdf-embed";
import Rotate from "~icons/ri/clockwise-line";
import Download from "~icons/ri/download-2-line";
import Printer from "~icons/ri/printer-line";
const props = defineProps<{ url: string; name: string }>();
defineEmits<{ close: []; download: [] }>();
const { t } = useI18n();
const pdf = ref<InstanceType<typeof VuePdfEmbed>>();
const page = ref(1),
  total = ref(0),
  rotation = ref(0),
  all = ref(false),
  loading = ref(true),
  error = ref("");
function failed(key = "fileCenter.failed") {
  error.value = key;
  loading.value = false;
}
async function print() {
  try {
    await pdf.value?.print(150, props.name, all.value);
  } catch {
    ElMessage.error(t("fileCenter.printFailed"));
  }
}
</script>
<template>
  <el-dialog
    :model-value="true"
    :title="name"
    top="4vh"
    width="min(94vw, 1050px)"
    append-to-body
    @close="$emit('close')"
  >
    <div class="pdf-tools">
      <el-pagination
        v-if="total && !all"
        v-model:current-page="page"
        :page-size="1"
        :total="total"
        layout="prev, pager, next"
        :pager-count="5"
        small
      />
      <span v-else-if="total">{{ t("fileCenter.pageCount", { total }) }}</span>
      <el-button-group v-if="!error">
        <el-button v-if="total > 1 && total <= 50" @click="all = !all">{{
          t(all ? "fileCenter.single" : "fileCenter.all")
        }}</el-button>
        <el-button :icon="Rotate" @click="rotation = (rotation + 90) % 360">{{
          t("fileCenter.rotate")
        }}</el-button>
        <el-button :icon="Printer" :disabled="loading" @click="print">{{
          t("fileCenter.print")
        }}</el-button>
      </el-button-group>
      <el-button type="primary" :icon="Download" @click="$emit('download')">{{
        t("fileCenter.download")
      }}</el-button>
    </div>
    <div v-loading="loading" class="pdf-pages">
      <el-empty v-if="error" :description="t(error)" />
      <VuePdfEmbed
        v-else
        ref="pdf"
        :source="url"
        :page="all ? undefined : page"
        :rotation="rotation"
        @loaded="total = $event.numPages"
        @rendered="loading = false"
        @loading-failed="failed()"
        @rendering-failed="failed()"
        @password-requested="failed('fileCenter.password')"
      />
    </div>
  </el-dialog>
</template>
<style scoped>
.pdf-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin-bottom: 12px;
}

.pdf-pages {
  height: 70vh;
  padding: 12px;
  overflow: auto;
  background: var(--el-fill-color);
}

.pdf-pages :deep(.vue-pdf-embed__page) {
  margin-bottom: 12px;
}
</style>
