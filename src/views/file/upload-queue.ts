import { ref, shallowRef } from "vue";
import { i18n } from "@/plugins/i18n";
import { hasPerms } from "@/utils/auth";

import { ElMessage } from "element-plus";

import { RequestFailure } from "@/utils/http";
import { api, type OperationResponse } from "@/api/client";
import { permission } from "@/platform/system/resources";
import { onSessionReset } from "@/platform/lifecycle";
import { readableSize } from "./model";
import { fileDigest } from "./file-digest";
const t = i18n.global.t as import("vue-i18n").Composer["t"];
// Keep pending files in this browser session across preview navigation.
const completed = ref(0);
const collapsed = ref(false);
const task = shallowRef<File>();
const pending = shallowRef<File[]>([]);
const policy = shallowRef<OperationResponse<"fileUploadPolicy">["data"]>();
const checking = ref(false);
const rejection = ref("");
let policyRequest: AbortController | undefined;
let digest = "";
async function readPolicy() {
  if (!allowed()) return;
  policyRequest?.abort();
  const controller = (policyRequest = new AbortController());
  try {
    const { data } = await api.fileUploadPolicy(
      {},
      { signal: controller.signal }
    );
    if (!controller.signal.aborted && allowed()) return (policy.value = data);
  } catch {
    if (!controller.signal.aborted) {
      policy.value = undefined;
      if (checking.value) ElMessage.error(t("fileCenter.noPolicy"));
    }
  }
}
function allowed() {
  return hasPerms(permission("fileAssetUpload"));
}
const phase = ref<
  "starting" | "sending" | "paused" | "retry" | "saving" | "declined"
>("starting");
const progress = ref(0);
let uploadId = "";
let finishing = false;

let uploadRequest: AbortController | undefined;
onSessionReset(resetUpload);
function resetUpload() {
  policyRequest?.abort();
  policyRequest = undefined;
  checking.value = false;
  policy.value = undefined;
  collapsed.value = false;
  pending.value = [];
  resetCurrent();
}
function resetCurrent() {
  rejection.value = "";
  digest = "";
  uploadRequest?.abort();
  task.value = undefined;
  uploadId = "";
  finishing = false;
  progress.value = 0;
  phase.value = "starting";
}
async function sha256(part: Blob) {
  const result = await crypto.subtle.digest(
    "SHA-256",
    await part.arrayBuffer()
  );
  return Array.from(new Uint8Array(result), byte =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}
function pause() {
  uploadRequest?.abort();
  phase.value = "paused";
}
async function cancel(skip = false) {
  const id = uploadId;
  if (finishing) {
    if (skip) nextFile();
    else resetUpload();
    ElMessage.warning(t("fileCenter.checkSaved"));
    return;
  }
  const current = task.value;
  if (!skip) resetUpload();
  else {
    uploadRequest?.abort();
    phase.value = "starting";
  }
  if (id) {
    try {
      await api.fileUploadCancel({ body: { uploadId: id } });
    } catch {
      ElMessage.warning(t("fileCenter.cleanup"));
    }
  }
  if (skip && task.value === current) nextFile();
}
async function transfer() {
  const file = task.value;
  if (!file) return;
  const controller = (uploadRequest = new AbortController());
  const { signal } = controller;
  rejection.value = "";
  try {
    if (!finishing) {
      phase.value = "starting";
      if (!digest) {
        const hex = await fileDigest(
          file,
          signal,
          percent => (progress.value = percent)
        );
        if (signal.aborted) return;
        digest = hex;
      }
      if (signal.aborted) return;
      const { data: start } = await api.fileUploadStart(
        {
          body: {
            sha256: digest,
            bytes: file.size,
            extension: extensionOf(file)
          }
        },
        { signal }
      );
      if (signal.aborted) return;
      uploadId = start.uploadId;
      let offset = start.offset;
      phase.value = "sending";
      progress.value = Math.floor((100 * offset) / file.size);
      while (offset < file.size) {
        const part = file.slice(offset, offset + start.partSize);
        const checksum = await sha256(part);
        if (signal.aborted) return;
        const { data: result } = await api.fileUploadPart(
          { query: { uploadId, offset, checksum }, body: { file: part } },
          {
            signal,
            timeout: 120000,
            onUploadProgress: ({ progress: ratio }) => {
              if (!signal.aborted && ratio !== undefined)
                progress.value = Math.min(
                  99,
                  Math.floor((100 * (offset + ratio * part.size)) / file.size)
                );
            }
          }
        );
        if (signal.aborted) return;
        if (result.offset <= offset || result.offset > file.size)
          throw new Error();
        offset = result.offset;
        progress.value = Math.floor((100 * offset) / file.size);
      }
      finishing = true;
    }
    phase.value = "saving";
    await api.fileUploadFinish(
      { body: { uploadId }, headers: { "Idempotency-Key": uploadId } },
      { signal, timeout: 600000 }
    );
    if (signal.aborted) return;
    if (!pending.value.length) ElMessage.success(t("fileCenter.uploaded"));
    nextFile();
    completed.value++;
  } catch (error) {
    if (signal.aborted) return;
    collapsed.value = false;
    if (error instanceof RequestFailure && error.failure.code !== null)
      rejection.value = error.message;
    if (
      finishing &&
      error instanceof RequestFailure &&
      [400, 404, 413].includes(error.failure.status ?? 0)
    )
      finishing = false;
    phase.value =
      error instanceof RequestFailure &&
      [400, 413, 415, 422].includes(error.failure.status ?? 0)
        ? "declined"
        : "retry";
  }
}
function nextFile() {
  resetCurrent();
  if (!allowed()) {
    pending.value = [];
    return;
  }
  const [first, ...rest] = pending.value;
  pending.value = rest;
  task.value = first;
  if (first) void transfer();
}
function extensionOf(file: File) {
  const ext = /\.([a-z0-9]+)$/i.exec(file.name)?.[1]?.toLowerCase();
  return ext === "jpeg" ? "jpg" : ext;
}
async function enqueue(files: File[]) {
  if (!files.length || checking.value || !allowed()) return;
  if (!globalThis.crypto?.subtle) {
    ElMessage.warning(t("fileCenter.secure"));
    return;
  }
  checking.value = true;
  const request = readPolicy();
  const controller = policyRequest;
  const current = await request;
  if (controller !== policyRequest) return;
  checking.value = false;
  if (!current || !allowed()) return;
  const reasons: string[] = [];
  const accepted = files.filter(file => {
    const ext = extensionOf(file);
    const size =
      ext && ["docx", "xlsx", "pptx"].includes(ext)
        ? Math.min(10, current.maxMiB)
        : current.maxMiB;
    const name = file.name;
    if (!file.size) reasons.push(t("fileCenter.emptyFile", { name }));
    else if (!ext || !current.supported.includes(ext))
      reasons.push(t("fileCenter.badFormat", { name }));
    else if (!current.extensions.includes(ext))
      reasons.push(t("fileCenter.disabledFormat", { name }));
    else if (file.size > size * 1024 * 1024)
      reasons.push(
        t("fileCenter.overLimit", {
          name,
          size,
          actual: readableSize(file.size)
        })
      );
    else return true;
    return false;
  });
  if (reasons.length)
    ElMessage.warning({
      message: [
        ...reasons.slice(0, 3),
        ...(reasons.length > 3
          ? [t("fileCenter.skipped", { count: reasons.length - 3 })]
          : [])
      ].join(" · "),
      duration: 6000,
      showClose: true
    });
  if (!accepted.length) return;
  pending.value = [...pending.value, ...accepted];
  collapsed.value = false;
  if (!task.value) nextFile();
}
export function useUploadQueue() {
  return {
    task,
    pending,
    policy,
    checking,
    rejection,
    allowed,
    phase,
    progress,
    collapsed,
    completed,
    pause,
    transfer,
    cancel,
    enqueue,
    get finishing() {
      return finishing;
    },
    preload() {
      if (!checking.value) void readPolicy();
    }
  };
}
