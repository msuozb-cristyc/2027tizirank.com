<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search, BookOpen, ArrowUpRight } from 'lucide-vue-next'
import { GUIDE_ARTICLES, GUIDE_CATEGORIES, type GuideArticleMeta } from '@data/guides'

const props = defineProps<{
  category?: GuideArticleMeta['category']
}>()

const activeCategory = ref<'all' | GuideArticleMeta['category']>(props.category || 'all')
const query = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return GUIDE_ARTICLES.filter((item) => {
    if (props.category) {
      if (item.category !== props.category) return false
    } else if (activeCategory.value !== 'all' && item.category !== activeCategory.value) {
      return false
    }
    if (q) {
      const hay = `${item.title} ${item.summary} ${item.primaryKeyword} ${item.categoryName} ${item.platform}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})
</script>

<template>
  <div class="tz-kb-hub">
    <div class="tz-kb-bar">
      <div v-if="!props.category" class="tz-kb-tabs" role="tablist" aria-label="教程分类">
        <button
          type="button"
          class="tz-kb-tab"
          :class="{ 'is-active': activeCategory === 'all' }"
          @click="activeCategory = 'all'"
        >
          全部教程 <span class="tz-kb-cnt tz-num">{{ GUIDE_ARTICLES.length }}</span>
        </button>
        <button
          v-for="cat in GUIDE_CATEGORIES"
          :key="cat.slug"
          type="button"
          class="tz-kb-tab"
          :class="{ 'is-active': activeCategory === cat.slug }"
          @click="activeCategory = cat.slug"
        >
          {{ cat.name }}
        </button>
      </div>

      <div class="tz-kb-search">
        <Search :size="15" class="tz-kb-search-icon" />
        <input
          v-model="query"
          type="search"
          placeholder="搜索系统、软件名（如 Clash / Shadowrocket / sing-box）或主题..."
          aria-label="搜索教程文章"
        />
      </div>
    </div>

    <div class="tz-kb-meta">
      <span>当前匹配 <strong class="tz-num">{{ filtered.length }}</strong> 篇独立实操教程</span>
      <a v-if="!props.category" href="/troubleshooting/" class="tz-kb-switch">遇到报错？前往故障排查中心 →</a>
      <a v-else href="/guides/" class="tz-kb-switch">返回全部教程中心 →</a>
    </div>

    <div v-if="filtered.length > 0" class="tz-kb-grid">
      <a v-for="item in filtered" :key="item.id" :href="item.url" class="tz-kb-card">
        <div class="tz-kb-card-top">
          <span class="tz-kb-pill">{{ item.categoryName }}</span>
          <span class="tz-kb-platform">{{ item.platform }}</span>
        </div>
        <h3 class="tz-kb-title">{{ item.shortTitle }}</h3>
        <p class="tz-kb-desc">{{ item.summary }}</p>
        <div class="tz-kb-foot">
          <span class="tz-kb-kw"># {{ item.primaryKeyword }}</span>
          <span class="tz-kb-go">
            <BookOpen :size="13" /> 阅读教程 <ArrowUpRight :size="13" />
          </span>
        </div>
      </a>
    </div>

    <div v-else class="tz-kb-empty">
      未找到匹配教程，请尝试更换关键词或查看全部教程。
    </div>
  </div>
</template>

<style scoped>
.tz-kb-hub {
  margin: 18px 0 28px;
}

.tz-kb-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 12px 14px;
  border-radius: 20px;
  background: rgba(242, 242, 239, 0.78);
  border: 1px solid rgba(17, 17, 16, 0.06);
  margin-bottom: 12px;
}

.tz-kb-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.tz-kb-tab {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border-radius: 999px;
  border: none;
  background: rgba(255, 255, 255, 0.8);
  color: var(--color-secondary);
  font-size: 0.78rem;
  font-weight: 650;
  cursor: pointer;
  transition: all var(--duration-fast) var(--ease-jelly);
}

.tz-kb-tab:hover {
  background: #FFFFFF;
  color: var(--color-dark);
}

.tz-kb-tab.is-active {
  background: var(--color-dark);
  color: #FFFFFF;
}

.tz-kb-cnt {
  font-size: 0.7rem;
  opacity: 0.72;
}

.tz-kb-search {
  position: relative;
  flex: 1 1 240px;
  max-width: 340px;
}

.tz-kb-search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-muted);
  pointer-events: none;
}

.tz-kb-search input {
  width: 100%;
  padding: 7px 12px 7px 34px;
  border-radius: 999px;
  border: 1px solid rgba(17, 17, 16, 0.08);
  background: #FFFFFF;
  font-size: 0.8rem;
  color: var(--color-dark);
  outline: none;
}

.tz-kb-search input:focus {
  border-color: rgba(17, 17, 16, 0.35);
}

.tz-kb-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 0.8rem;
  color: var(--color-muted);
  margin: 0 4px 14px;
}

.tz-kb-meta strong {
  color: var(--color-dark);
}

.tz-kb-switch {
  font-weight: 650;
  color: var(--color-dark) !important;
  text-decoration: none !important;
}

.tz-kb-switch:hover {
  text-decoration: underline !important;
}

.tz-kb-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.tz-kb-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 18px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(17, 17, 16, 0.065);
  box-shadow: 0 8px 22px rgba(17, 17, 16, 0.035);
  text-decoration: none !important;
  transition: transform var(--duration-fast) var(--ease-jelly),
    border-color var(--duration-fast) ease,
    box-shadow var(--duration-fast) ease;
}

.tz-kb-card:hover {
  transform: translateY(-2px);
  border-color: rgba(17, 17, 16, 0.16);
  box-shadow: 0 14px 28px rgba(17, 17, 16, 0.07);
}

.tz-kb-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.tz-kb-pill {
  padding: 2px 9px;
  border-radius: 999px;
  background: rgba(242, 242, 239, 0.95);
  color: var(--color-dark);
  font-size: 0.7rem;
  font-weight: 700;
}

.tz-kb-platform {
  font-size: 0.7rem;
  font-weight: 650;
  color: var(--color-muted);
}

.tz-kb-title {
  margin: 0 !important;
  font-size: 0.98rem !important;
  font-weight: 800;
  color: var(--color-dark);
  line-height: 1.35;
}

.tz-kb-desc {
  margin: 0 !important;
  font-size: 0.82rem;
  line-height: 1.58;
  color: var(--color-secondary);
}

.tz-kb-foot {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.74rem;
}

.tz-kb-kw {
  color: var(--color-muted);
}

.tz-kb-go {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 700;
  color: var(--color-dark);
}

.tz-kb-empty {
  padding: 32px 18px;
  text-align: center;
  border-radius: 18px;
  background: rgba(242, 242, 239, 0.75);
  color: var(--color-muted);
  font-size: 0.86rem;
}

@media (max-width: 760px) {
  .tz-kb-grid {
    grid-template-columns: 1fr;
  }
  .tz-kb-search {
    max-width: none;
    width: 100%;
  }
}
</style>
