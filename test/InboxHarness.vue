<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import InboxPanel from "@/views/notify/InboxPanel.vue";
import type { InboxSource, InboxTab, Message } from "@/views/notify/inbox";
const { locale } = useI18n();
const tab = ref<InboxTab | "all">("all");
const last = ref("");
const allow = ref(true);
const samples = [
  ["task.created", "采购申请等待您审批"],
  ["task.failed", "定时任务执行失败，请查看执行记录"],
  ["instance.approved", "您的差旅报销已审批通过"],
  ["mcp.exempt", "服务账号已执行免确认操作，请检查调用记录"],
  ["task.reminder", "采购申请即将到期，请及时审批"],
  ["task.copied", "新设备采购申请已抄送给您"]
];
const messages = ref<Message[]>(
  Array.from({ length: 24 }, (_, i) => {
    const [event, title] = samples[i % samples.length];
    const stamp = new Date(Date.now() - i * 3900000).toISOString();
    return {
      id: String(100 - i),
      title,
      event,
      instanceId: String(i + 700),
      readAt: i < 4 ? null : stamp,
      createdAt: stamp,
      updatedAt: stamp,
      orgId: null,
      createdBy: null,
      updatedBy: null,
      version: 1
    };
  })
);
const unread = computed(
  () => messages.value.filter(m => m.readAt === null).length
);
const source: InboxSource = {
  async page({ page, size, where, keyword }) {
    const filtered = messages.value.filter(
      item =>
        (!keyword || item.title?.includes(keyword)) &&
        (where?.items ?? []).every(rule => {
          if (!("field" in rule)) return true;
          if (rule.field === "readAt") return item.readAt === null;
          return (
            Array.isArray(rule.value) &&
            rule.value.includes(item.event) === (rule.op === "in")
          );
        })
    );
    return {
      list: filtered.slice((page - 1) * size, page * size),
      page,
      size,
      total: filtered.length
    };
  },
  async info(id) {
    return messages.value.find(m => m.id === id)!;
  },
  async read(id) {
    for (const m of messages.value)
      if ((id === null || id === m.id) && !m.readAt)
        m.readAt = new Date().toISOString();
  }
};
function theme() {
  const root = document.documentElement;
  root.dataset.theme = root.classList.toggle("dark") ? "default" : "light";
}
</script>
<template>
  <main style="padding: 12px">
    <div style="display: flex; gap: 8px; margin-bottom: 12px; flex-wrap: wrap">
      <el-button @click="theme">切换主题</el-button>
      <el-button @click="locale = locale === 'zh' ? 'en' : 'zh'"
        >切换语言</el-button
      >
      <el-button @click="allow = !allow">切换权限</el-button>
      <output>隔离数据 · {{ unread }} 条未读 {{ last }}</output>
    </div>
    <InboxPanel
      :source="source"
      :tab="tab"
      :can-read="allow"
      can-run-info
      :unread="unread"
      @tab="tab = $event"
      @follow="item => (last = item.event)"
    />
  </main>
</template>
