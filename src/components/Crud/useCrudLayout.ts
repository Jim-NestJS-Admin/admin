import { computed, nextTick, onBeforeUnmount, ref, watch } from "vue";
import { useElementSize, useMediaQuery } from "@vueuse/core";
import { useLockscreen, useZIndex } from "element-plus";
import { onSessionReset } from "@/platform/lifecycle";
import { useFillHeight } from "./useFillHeight";
import { useHeadStyle } from "./useHeadStyle";

export function useCrudLayout() {
  const pageEl = ref<HTMLElement>();
  const fillHeight = useFillHeight(pageEl);
  const headStyle = useHeadStyle();
  const treePaneSize = "220px";
  const mobile = useMediaQuery("(max-width: 760px)");
  /** 平板及更窄时左侧树收进「分类筛选」抽屉，让表格占满宽度 */
  const tablet = useMediaQuery("(max-width: 1024px)");
  const { width: pageWidth } = useElementSize(pageEl);
  const treeInDrawer = computed(
    () => tablet.value || (pageWidth.value > 0 && pageWidth.value < 760)
  );
  /** 列表区本身变窄（窗口窄、左侧面板拉宽）时按紧凑排版：搜索整行、分页精简 */
  const tableEl = ref<HTMLElement>();
  const { width: tableWidth } = useElementSize(tableEl);
  const compact = computed(
    () => mobile.value || (tableWidth.value > 0 && tableWidth.value < 640)
  );
  const treeOpen = ref(false);
  watch(treeInDrawer, inDrawer => {
    if (!inDrawer) treeOpen.value = false;
  });

  const keywordDraft = ref("");
  const advancedReset = ref(0);
  const resultFullscreen = ref(false);
  const fullscreenButton = ref<HTMLButtonElement>();
  const fullscreenZIndex = ref<number>();
  const { nextZIndex } = useZIndex();
  const densityOptions = ["large", "default", "small"] as const;
  useLockscreen(resultFullscreen);
  async function setResultFullscreen(value: boolean) {
    if (value === resultFullscreen.value) return;
    if (value) fullscreenZIndex.value = nextZIndex();
    resultFullscreen.value = value;
    await nextTick();
    fullscreenButton.value?.focus({ preventScroll: true });
  }
  const stopReset = onSessionReset(() => {
    treeOpen.value = false;
    resultFullscreen.value = false;
    keywordDraft.value = "";
    advancedReset.value++;
  });
  onBeforeUnmount(stopReset);

  return {
    pageEl,
    fillHeight,
    headStyle,
    treePaneSize,
    mobile,
    treeInDrawer,
    tableEl,
    tableWidth,
    compact,
    treeOpen,
    keywordDraft,
    advancedReset,
    resultFullscreen,
    fullscreenButton,
    fullscreenZIndex,
    densityOptions,
    setResultFullscreen
  };
}
