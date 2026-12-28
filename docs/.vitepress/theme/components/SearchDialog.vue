<script setup lang="ts">
import { ref, watch, nextTick, computed } from 'vue'
import { Search, X, ArrowUpRight } from 'lucide-vue-next'
import { RANKING_CATEGORIES } from '@data/rankings'
import { CLIENT_APPS } from '@data/clients'
import { AI_TOPICS } from '@data/ai'
import { ARTICLES } from '@data/articles'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

interface SearchResultItem {
  title: string
  url: string
  category: string
  excerpt: string
}

const query = ref('')
const inputRef = ref<HTMLInputElement | null>(null)
const loading = ref(false)
const pagefindResults = ref<SearchResultItem[]>([])
const usingPagefind = ref(false)

let pagefindModule: any = null

async function loadPagefind() {
  if (pagefindModule) return pagefindModule
  try {
    const path = '/pagefind/pagefind.js'
    pagefindModule = await import(/* @vite-ignore */ path)
    if (pagefindModule?.init) {
      await pagefindModule.init()
    }
    usingPagefind.value = true
    return pagefindModule
  } catch {
    usingPagefind.value = false
    return null
  }
}

// Local structured fallback index (works in VitePress dev mode before Pagefind build)
const localIndex = computed<SearchResultItem[]>(() => {
  const items: SearchResultItem[] = []
  for (const r of RANKING_CATEGORIES) {
    items.push({
      title: r.title,
      url: `/rankings/${r.slug}/`,
      category: '分类排行榜',
      excerpt: r.description
    })
  }
  for (const c of CLIENT_APPS) {
    items.push({
      title: `${c.name} (${c.platforms.join(' / ')})`,
      url: c.guideUrl || '/clients/',
      category: '客户端资源',
      excerpt: c.summary
    })
  }
  for (const a of AI_TOPICS) {
    items.push({
      title: a.name,
      url: a.url,
      category: 'AI 专题',
      excerpt: a.summary
    })
  }
  for (const art of ARTICLES) {
    items.push({
      title: art.title,
      url: art.url,
      category: art.categoryLabel,
      excerpt: art.summary
    })
  }
  return items
})

const displayResults = computed<SearchResultItem[]>(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return localIndex.value.slice(0, 6)
  if (usingPagefind.value && pagefindResults.value.length > 0) {
    return pagefindResults.value
  }
  return localIndex.value
    .filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    )
    .slice(0, 12)
})

watch(
  () => props.open,
  async (val) => {
    if (val) {
      await nextTick()
      inputRef.value?.focus()
      loadPagefind()
    }
  }
)

watch(query, async (val) => {
  const trimmed = val.trim()
  if (!trimmed) {
    pagefindResults.value = []
    return
  }
  const pf = await loadPagefind()
  if (!pf) return
  loading.value = true
  try {
    const search = await pf.search(trimmed)
    const sliced = search.results.slice(0, 10)
    const data = await Promise.all(sliced.map((r: any) => r.data()))
    pagefindResults.value = data.map((d: any) => ({
      title: d.meta?.title || d.url,
      url: d.url,
      category: d.meta?.category || '站内页面',
      excerpt: (d.excerpt || '').replace(/<[^>]+>/g, '')
    }))
  } catch {
    pagefindResults.value = []
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="open" class="tz-search-backdrop" @click.self="emit('close')">
        <div class="tz-search-modal jelly-card" role="dialog" aria-modal="true" aria-label="全站搜索">
          <div class="tz-search-bar">
            <Search :size="18" class="tz-search-icon" />
            <input
              ref="inputRef"
              v-model="query"
              type="search"
              class="tz-search-input"
              placeholder="输入关键词搜索排行榜、客户端、AI 专题或教程…"
              @keydown.esc="emit('close')"
            />
            <button type="button" class="tz-search-close" aria-label="关闭搜索" @click="emit('close')">
              <X :size="18" />
            </button>
          </div>

          <div class="tz-search-body">
            <div class="tz-search-meta">
              <span>{{ query.trim() ? `找到 ${displayResults.length} 条相关内容` : '推荐快捷入口' }}</span>
              <span class="tz-pill tz-pill-neutral">{{ usingPagefind ? 'Pagefind 全文索引' : '结构化实时索引' }}</span>
            </div>

            <div v-if="loading" class="tz-search-empty">正在检索全站索引…</div>

            <div v-else-if="displayResults.length === 0" class="tz-search-empty">
              未找到与「{{ query }}」匹配的页面。您可以尝试搜索「Clash」「IEPL」「ChatGPT」或「稳定性」。
            </div>

            <div v-else class="tz-search-list">
              <a
                v-for="item in displayResults"
                :key="item.url + item.title"
                :href="item.url"
                class="tz-search-item"
                @click="emit('close')"
              >
                <div class="tz-search-item-main">
                  <div class="tz-search-item-head">
                    <span class="tz-search-item-title">{{ item.title }}</span>
                    <span class="tz-pill tz-pill-neutral">{{ item.category }}</span>
                  </div>
                  <p class="tz-search-item-excerpt">{{ item.excerpt }}</p>
                </div>
                <ArrowUpRight :size="16" class="tz-search-arrow" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.tz-search-backdrop {
  position: fixed;
  inset: 0;
  z-index: 110;
  background: rgba(17, 17, 17, 0.32);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 10vh 16px 24px;
}

.tz-search-modal {
  width: 100%;
  max-width: 680px;
  border-radius: var(--radius-modal);
  overflow: hidden;
  box-shadow: var(--shadow-floating);
}

.tz-search-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  background: var(--color-surface);
}

.tz-search-icon {
  color: var(--color-muted);
  flex-shrink: 0;
}

.tz-search-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 1rem;
  color: var(--color-dark);
}

.tz-search-close {
  width: 34px;
  height: 34px;
  border-radius: 12px;
  background: var(--color-surface-soft);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-secondary);
}

.tz-search-body {
  padding: 12px 20px 20px;
  background: var(--color-bg);
  max-height: 62vh;
  overflow-y: auto;
}

.tz-search-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.78rem;
  color: var(--color-muted);
  margin-bottom: 12px;
}

.tz-search-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tz-search-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 18px;
  background: var(--color-surface);
  box-shadow: var(--shadow-xs);
  transition: transform var(--duration-fast) var(--ease-jelly), box-shadow var(--duration-fast) ease;
}

.tz-search-item:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-soft);
}

.tz-search-item-main {
  min-width: 0;
}

.tz-search-item-head {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 4px;
}

.tz-search-item-title {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-dark);
}

.tz-search-item-excerpt {
  margin: 0;
  font-size: 0.8125rem;
  color: var(--color-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tz-search-arrow {
  color: var(--color-muted);
  flex-shrink: 0;
}

.tz-search-empty {
  padding: 28px 16px;
  text-align: center;
  color: var(--color-secondary);
  font-size: 0.9rem;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 180ms var(--ease-jelly);
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>
