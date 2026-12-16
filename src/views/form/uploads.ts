import type { InjectionKey, Ref } from "vue";
export const formUploads: InjectionKey<Ref<number>> = Symbol("formUploads");
export const formDesignMode: InjectionKey<boolean> = Symbol("formDesignMode");
