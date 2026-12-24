<script setup lang="ts">
import { computed, shallowRef, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter, useRoute } from "vue-router";
import { hasPerms } from "@/utils/auth";
import { permission } from "@/platform/system/resources";
import { generatedCrud } from "@/platform/generated-crud";
import JimFileViewer from "@/components/JimFileViewer/index.vue";
import type { ViewerItem } from "@/components/JimFileViewer/model";
import {
  category,
  describe,
  load,
  locationFor,
  scope,
  useDownload
} from "./viewer";
const route = useRoute(),
  router = useRouter();
const { t } = useI18n();
const { pending, download } = useDownload();
const port = generatedCrud("fileAsset").port;
const id = computed(() => String(route.params.id));
const allowed = computed(
  () =>
    hasPerms(permission("fileAssetInfo")) &&
    hasPerms(permission("fileAssetDownload"))
);
const files = shallowRef<ViewerItem[]>([]);
const index = ref(0);
const failed = ref(false);
const valid = (value: unknown): value is string =>
  typeof value === "string" && /^[1-9]\d{0,19}$/.test(value);
watch(
  [id, allowed],
  async ([key, ok], _, cleanup) => {
    files.value = [];
    failed.value = false;
    if (!ok || !valid(key)) {
      failed.value = true;
      return;
    }
    const controller = new AbortController();
    cleanup(() => controller.abort());
    try {
      const item = describe(await port.detail(key, controller.signal));
      if (controller.signal.aborted) return;
      if (item.id !== key || category(item) !== "document") throw Error();
      // 路由仅保留同一列表页的编号。每次翻页均重新获取授权元数据。
      const state = history.state;
      const list = state?.fileScope === scope() ? state.documents : null;
      const ids: string[] =
        Array.isArray(list) &&
        list.length <= 100 &&
        list.every(valid) &&
        list.includes(key)
          ? list
          : [key];
      index.value = ids.indexOf(key);
      files.value = ids.map(value =>
        value === key ? item : { id: value, mime: "", name: "", bytes: 0 }
      );
    } catch {
      if (!controller.signal.aborted) failed.value = true;
    }
  },
  { immediate: true }
);
function change(next: number) {
  const item = files.value[next];
  if (item)
    void router.replace({
      ...locationFor(item.id),
      state: { documents: files.value.map(f => f.id), fileScope: scope() }
    });
}
function close() {
  if (history.state?.back?.split("?")[0] === "/file/asset") router.back();
  else
    void router.replace(
      hasPerms(permission("fileAssetPage")) ? "/file/asset" : "/welcome"
    );
}
</script>
<template>
  <JimFileViewer
    v-if="files.length && allowed"
    page
    :index="index"
    :items="files"
    :load="load"
    :downloading="!!pending"
    @update:index="change"
    @close="close"
    @download="download"
  />
  <el-result
    v-else-if="failed"
    icon="warning"
    :title="t('fileCenter.unavailable')"
    ><template #extra
      ><el-button @click="close">{{
        t("fileCenter.exitViewer")
      }}</el-button></template
    ></el-result
  >
  <el-skeleton v-else animated :rows="8" />
</template>
