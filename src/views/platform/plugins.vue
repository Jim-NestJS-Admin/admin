<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { ElMessage } from "element-plus";
import Refresh from "~icons/ri/refresh-line";
import Upload from "~icons/ri/upload-cloud-2-line";
import Search from "~icons/ri/search-line";
import Apps from "~icons/ri/apps-2-line";
import { permission } from "@/platform/system/resources";
import {
  label,
  packages,
  stateOf,
  usePluginManager,
  type Action
} from "./plugin-manager";

const { t, locale } = useI18n();
const {
  operations,
  allowed,
  busy,
  error,
  data,
  sampled,
  current,
  action,
  version,
  acknowledged,
  file,
  options,
  target,
  activeLabel,
  can,
  actions,
  ready,
  close,
  refresh,
  open,
  choose,
  apply
} = usePluginManager();
const keyword = ref("");
const filter = ref("all");
const picker = ref<HTMLInputElement>();
const filters = ["all", "running", "absent", "installed", "fault", "missing"];
const states = computed(() =>
  filters
    .map(name => ({
      name,
      count:
        data.value?.items.filter(row => name === "all" || stateOf(row) === name)
          .length ?? 0
    }))
    .filter(tab => tab.count || tab.name === "all" || tab.name === filter.value)
);
const rows = computed(
  () =>
    data.value?.items.filter(
      row =>
        (filter.value === "all" || stateOf(row) === filter.value) &&
        [row.id, row.title].some(value =>
          value.toLowerCase().includes(keyword.value.trim().toLowerCase())
        )
    ) ?? []
);
const text = (key: string) => t("pluginManager." + key);
const danger = (type: Action) => type === "uninstall" || type === "disable";
function clearFilters() {
  filter.value = "all";
  keyword.value = "";
}
watch(sampled, value => {
  if (!value) clearFilters();
});
async function submit() {
  if (!activeLabel.value) return;
  const title = text(activeLabel.value);
  if (await apply()) {
    clearFilters();
    ElMessage.success(t("pluginManager.done", { action: title }));
  }
}
</script>

<template>
  <section class="page-panel plugin-manager" :aria-busy="busy">
    <header>
      <div>
        <h2>{{ text("title") }}</h2>
        <p>{{ text("note") }}</p>
      </div>
      <div v-if="allowed" class="tools">
        <el-button
          v-if="can('upload')"
          v-perm="permission(operations.upload)"
          type="primary"
          :icon="Upload"
          :disabled="busy"
          @click="open('upload')"
          >{{ text("upload") }}</el-button
        >
        <el-button
          v-perm="permission('platformPluginsList')"
          :icon="Refresh"
          :loading="busy && !action"
          :disabled="busy"
          @click="refresh"
          >{{ text("refresh") }}</el-button
        >
      </div>
    </header>
    <el-alert
      v-if="!allowed"
      type="warning"
      :closable="false"
      :title="t('pageStatus.denied')"
    />
    <el-alert
      v-else-if="!action && error"
      type="error"
      :closable="false"
      :title="t(error)"
    />
    <el-skeleton v-else-if="!data && busy" animated :rows="4" />
    <el-alert
      v-else-if="!data"
      type="info"
      :closable="false"
      :title="text('cleared')"
    />
    <el-alert
      v-else-if="!data.configured"
      type="info"
      show-icon
      :closable="false"
      :title="text('configured')"
      :description="text('setup')"
    />
    <template v-else>
      <div class="filters">
        <div role="group" class="states" :aria-label="text('state')">
          <button
            v-for="tab in states"
            :key="tab.name"
            type="button"
            :aria-pressed="tab.name === filter"
            @click="filter = tab.name"
          >
            {{ text(tab.name) }} <span>{{ tab.count }}</span>
          </button>
        </div>
        <el-input
          v-model="keyword"
          :prefix-icon="Search"
          :aria-label="text('search')"
          :placeholder="text('search')"
          clearable
        />
      </div>
      <el-empty
        v-if="!rows.length"
        :description="text(data.items.length ? 'noMatch' : 'empty')"
      />
      <div v-else class="inventory">
        <div class="row headings" aria-hidden="true">
          <span
            v-for="name in ['plugin', 'state', 'version', 'package', 'actions']"
            :key="name"
            >{{ text(name) }}</span
          >
        </div>
        <article
          v-for="item in rows"
          :key="item.id"
          class="row"
          :aria-label="item.id"
        >
          <div class="identity">
            <el-icon :size="20"><Apps /></el-icon>
            <div>
              <h3>{{ item.title || item.id }}</h3>
              <p>{{ item.id }}</p>
            </div>
          </div>
          <div class="state">
            <el-tag
              effect="plain"
              :type="
                item.state === 'running'
                  ? 'success'
                  : item.state === 'fault'
                    ? 'danger'
                    : stateOf(item) === 'absent'
                      ? 'warning'
                      : 'info'
              "
            >
              {{ text(stateOf(item)) }}
            </el-tag>
          </div>
          <div class="version">
            <small>{{ text("version") }}</small>
            <strong>{{ item.version || "—" }}</strong>
            <p v-if="item.previous && item.state === 'running'">
              {{ t("pluginManager.previous", { version: item.previous }) }}
            </p>
            <p v-else>
              {{
                t("pluginManager.resources", {
                  count:
                    (
                      item.packages.find(pkg => pkg.version === item.version) ??
                      item.packages[0]
                    )?.manifest?.resources.length ?? 0
                })
              }}
            </p>
          </div>
          <div class="packages">
            <small>{{ text("package") }}</small>
            <strong>{{ packages(item, "install")[0]?.version || "—" }}</strong>
            <p>
              {{ t("pluginManager.packages", { count: item.packages.length }) }}
            </p>
          </div>
          <div class="actions">
            <div class="tools">
              <el-button
                v-for="(type, index) in actions(item)"
                :key="type"
                v-perm="permission(operations[type])"
                :type="danger(type) ? 'danger' : 'primary'"
                :link="index > 0 || danger(type)"
                :plain="index === 0 && !danger(type)"
                :disabled="busy"
                :data-action="type"
                @click="open(type, item)"
                >{{ text(label(type, item)) }}</el-button
              >
              <p v-if="!actions(item).length">{{ text("noAction") }}</p>
            </div>
          </div>
        </article>
      </div>
      <footer v-if="sampled">
        {{
          t("pluginManager.sampled", {
            time: sampled.toLocaleTimeString(locale)
          })
        }}
      </footer>
    </template>
    <el-dialog
      v-if="action && activeLabel"
      :model-value="true"
      append-to-body
      width="min(510px, calc(100vw - 28px))"
      align-center
      :title="text(activeLabel)"
      :show-close="!busy"
      :close-on-click-modal="false"
      :close-on-press-escape="!busy"
      @close="close"
    >
      <section class="plugin-confirm" :aria-busy="busy">
        <div v-if="action === 'upload'" class="upload">
          <input
            ref="picker"
            hidden
            type="file"
            accept=".jim"
            @change="choose"
          />
          <el-button :icon="Upload" :disabled="busy" @click="picker?.click()">{{
            text(file ? "replace" : "choose")
          }}</el-button>
          <strong v-if="file"
            >{{ file.name }} · {{ Math.ceil(file.size / 1024) }} KiB</strong
          >
          <span>{{ text("fileHint") }}</span>
        </div>
        <dl v-else-if="current">
          <dt>{{ text("plugin") }}</dt>
          <dd>
            <strong>{{ current.id }}</strong> ·
            {{ current.title }}
          </dd>
          <dt>{{ text("state") }}</dt>
          <dd>
            {{ text(stateOf(current)) }}
          </dd>
          <dt>{{ text("version") }}</dt>
          <dd>{{ current.version || "—" }}</dd>
          <template v-if="['install', 'upgrade', 'rollback'].includes(action)">
            <dt>{{ text("target") }}</dt>
            <dd>
              <el-select
                v-if="options.length > 1"
                v-model="version"
                :aria-label="text('target')"
                :disabled="busy"
                @change="error = ''"
              >
                <el-option
                  v-for="option in options"
                  :key="option.version"
                  :value="option.version"
                />
              </el-select>
              <strong v-else>{{ version }}</strong>
            </dd>
          </template>
          <dt>{{ text("digest") }}</dt>
          <dd class="digest">{{ target?.digest }}</dd>
          <template v-if="target?.manifest">
            <dt>{{ text("resourcesLabel") }}</dt>
            <dd>
              <div
                v-for="resource in target.manifest.resources"
                :key="resource.key"
              >
                <strong>{{ resource.title }}</strong> · {{ resource.key }}
                <el-tag v-if="resource.page" type="warning" size="small">{{
                  text("custom")
                }}</el-tag>
                <el-tag v-if="resource.validate" type="warning" size="small">{{
                  text("validator")
                }}</el-tag>
                <p>
                  {{ resource.fields.map(field => field.title).join(" · ") }}
                </p>
              </div>
            </dd>
          </template>
        </dl>
        <el-alert
          :closable="false"
          show-icon
          :type="danger(action) ? 'warning' : 'info'"
          :title="text('impact')"
          :description="text('notice.' + activeLabel)"
        />
        <el-checkbox
          v-if="action === 'uninstall'"
          v-model="acknowledged"
          :disabled="busy"
          >{{ text("acknowledge") }}</el-checkbox
        >
        <el-alert
          v-if="error"
          type="error"
          :closable="false"
          :title="t(error)"
        />
      </section>
      <template #footer>
        <el-button :disabled="busy" @click="close">{{
          text("cancel")
        }}</el-button>
        <el-button
          v-perm="permission(operations[action])"
          :type="danger(action) ? 'danger' : 'primary'"
          :loading="busy"
          :disabled="!ready"
          @click="submit"
        >
          {{ t("pluginManager.confirm", { action: text(activeLabel) }) }}
        </el-button>
      </template>
    </el-dialog>
  </section>
</template>

<style scoped lang="scss">
.plugin-manager {
  @container (max-width: 820px) {
    .row.headings {
      display: none;
    }

    .row:not(.headings) {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 12px;
      padding: 16px 0;
      border-top: 1px solid var(--el-border-color-lighter);
      border-bottom: none;
    }

    .identity {
      grid-column: 1/-1;
    }

    .state {
      display: flex;
      grid-column: 1/-1;
      gap: 8px;
      align-items: center;
    }

    .row .actions {
      grid-column: 1/-1;
      text-align: left;
    }

    .row .actions .tools {
      justify-content: flex-start;
    }

    .row small {
      display: block;
      margin: 0 0 4px;
    }
  }

  padding: clamp(14px, 2vw, 24px);
  container-type: inline-size;
  color: var(--el-text-color-primary);

  header,
  .filters,
  .tools,
  .states,
  .identity {
    display: flex;
    gap: 10px;
    align-items: center;
  }

  header,
  .filters {
    flex-wrap: wrap;
    justify-content: space-between;
    margin-bottom: 20px;
  }

  .tools,
  .states {
    flex-wrap: wrap;
  }

  .tools .el-button {
    margin: 0;
  }

  .states {
    gap: 4px;

    button {
      padding: 6px 10px;
      font-size: 14px;
      color: var(--el-text-color-regular);
      cursor: pointer;
      background: transparent;
      border: none;
      border-radius: var(--el-border-radius-base);

      &:hover,
      &[aria-pressed="true"] {
        color: var(--el-color-primary);
        background: var(--el-color-primary-light-9);
      }

      span {
        margin-left: 4px;
        font-size: 12px;
        font-weight: 600;
      }
    }
  }

  .filters .el-input {
    width: min(100%, 300px);
  }

  h2,
  h3,
  p {
    margin: 0;
    line-height: 1.5;
  }

  h2,
  h3 {
    font-weight: 600;
  }

  h2 {
    font-size: 18px;
  }

  h3 {
    font-size: 14px;
  }

  p,
  footer,
  small {
    margin-top: 4px;
    font-size: 13px;
    color: var(--el-text-color-secondary);
  }

  .row {
    display: grid;
    grid-template-columns: minmax(180px, 1.7fr) 1fr 1fr 1fr minmax(210px, 1.4fr);
    gap: 14px;
    align-items: center;
    padding: 18px 14px;
    font-size: 14px;
    overflow-wrap: anywhere;
    border-bottom: 1px solid var(--el-border-color-lighter);
  }

  .headings {
    padding-block: 12px;
    font-size: 13px;
    font-weight: 600;
    color: var(--el-text-color-regular);
    background: var(--el-fill-color-light);
    border-radius: 6px 6px 0 0;
  }

  .identity .el-icon {
    flex: none;
    width: 36px;
    height: 36px;
    color: var(--el-color-primary);
    background: var(--el-color-primary-light-9);
    border-radius: 8px;
  }

  .actions,
  .headings span:last-child {
    text-align: right;
  }

  .actions .tools {
    justify-content: flex-end;
  }

  small {
    display: none;
  }

  footer {
    margin-top: 14px;
  }
}

.plugin-confirm {
  display: grid;
  gap: 16px;
  max-height: 60vh;
  overflow: auto;
  overflow-wrap: anywhere;

  .upload {
    display: grid;
    gap: 10px;
    justify-items: center;
    padding: 20px 12px;
    text-align: center;
    background: var(--el-fill-color-lighter);
    border: 1px dashed var(--el-border-color);
    border-radius: 8px;
  }

  dl {
    display: grid;
    grid-template-columns: minmax(74px, 26%) minmax(0, 1fr);
    gap: 12px;
    align-items: baseline;
    margin: 0;
  }

  dt {
    color: var(--el-text-color-secondary);
  }

  dd {
    margin: 0;
  }

  .digest {
    font-family: monospace;
    font-size: 13px;
  }

  .el-checkbox {
    height: auto;
    white-space: normal;
  }
}
</style>
