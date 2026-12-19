import { computed, type Ref } from "vue";
import { useElementSize, useMediaQuery } from "@vueuse/core";

/** 同一页面放进侧栏、抽屉或分屏后，按可用宽度切换。 */
export function useSplitLayout(container: Ref<HTMLElement | undefined>) {
  const { width } = useElementSize(container);
  const phone = useMediaQuery("(max-width: 760px)");
  const narrow = computed(
    () => phone.value || (width.value > 0 && width.value < 760)
  );
  const sideSize = computed(() => (narrow.value ? "32%" : "260px"));
  return { narrow, sideSize };
}
