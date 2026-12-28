<script setup lang="ts">
import { ref, computed } from 'vue'
import { ExternalLink, BookOpen } from 'lucide-vue-next'
import { AI_TOOLS } from '@data/ai'
import type { AIToolRecord } from '@/types'

const props = withDefaults(
  defineProps<{
    limit?: number
  }>(),
  {
    limit: 0
  }
)

const activeCategory = ref<'all' | AIToolRecord['category']>('all')

const categories: { id: 'all' | AIToolRecord['category']; label: string }[] = [
  { id: 'all', label: `全部 (${AI_TOOLS.length})` },
  { id: 'chat', label: 'AI 对话与大模型 (11)' },
  { id: 'coding', label: 'AI 编程与开发 (11)' },
  { id: 'media', label: 'AI 图像与视频 (9)' },
  { id: 'audio', label: 'AI 音频与效率 (5)' }
]

const visibleTools = computed(() => {
  const list =
    activeCategory.value === 'all'
      ? AI_TOOLS
      : AI_TOOLS.filter((t) => t.category === activeCategory.value)
  return props.limit > 0 ? list.slice(0, props.limit) : list
})
</script>

<template>
  <div class="tz-ait">
    <div class="tz-ait-tabs" role="tablist" aria-label="按 AI 类别筛选">
      <button
        v-for="cat in categories"
        :key="cat.id"
        type="button"
        role="tab"
        :aria-selected="activeCategory === cat.id"
        class="tz-ait-tab"
        :class="{ 'is-active': activeCategory === cat.id }"
        @click="activeCategory = cat.id"
      >
        {{ cat.label }}
      </button>
    </div>

    <div class="tz-ait-grid">
      <article v-for="tool in visibleTools" :key="tool.id" class="tz-ait-card jelly-card jelly-card-hover">
        <div class="tz-ait-head">
          <div class="tz-ait-logo-box">
            <img :src="tool.logo" :alt="`${tool.name} Logo`" width="34" height="34" loading="lazy" />
          </div>
          <div class="tz-ait-title-wrap">
            <h3 class="tz-ait-name">{{ tool.name }}</h3>
            <span class="tz-pill tz-pill-purple">{{ tool.categoryLabel }}</span>
          </div>
        </div>

        <div class="tz-ait-meta">
          <div><strong>入口：</strong>{{ tool.entryNote }}</div>
          <div><strong>网络：</strong>{{ tool.networkTip }}</div>
        </div>

        <div class="tz-ait-actions">
          <a
            :href="tool.officialUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="tz-btn tz-btn-primary tz-btn-sm"
          >
            官方网站
            <ExternalLink :size="13" />
          </a>
          <a :href="tool.guideUrl" class="tz-btn tz-btn-soft tz-btn-sm">
            <BookOpen :size="13" />
            网络指南
          </a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.tz-ait {
  margin: 20px 0;
}

.tz-ait-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.tz-ait-tab {
  height: 38px;
  padding: 0 16px;
  border-radius: 999px;
  background: var(--color-surface);
  color: var(--color-secondary);
  font-size: 0.84rem;
  font-weight: 650;
  box-shadow: var(--shadow-xs);
  transition: all var(--duration-fast) var(--ease-jelly);
}

.tz-ait-tab.is-active {
  background: var(--color-dark);
  color: #FFFFFF;
}

.tz-ait-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.tz-ait-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.tz-ait-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.tz-ait-logo-box {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: var(--color-bg);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  flex-shrink: 0;
}

.tz-ait-logo-box img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.tz-ait-title-wrap {
  min-width: 0;
}

.tz-ait-name {
  margin: 0 0 4px;
  font-size: 1rem;
  font-weight: 750;
  color: var(--color-dark);
}

.tz-ait-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--color-secondary);
  flex: 1;
}

.tz-ait-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

@media (max-width: 980px) {
  .tz-ait-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .tz-ait-grid {
    grid-template-columns: 1fr;
  }
}
</style>
