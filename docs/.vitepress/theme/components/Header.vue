<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vitepress'
import { Search, Menu, ChevronDown, ArrowUpRight } from 'lucide-vue-next'
import { RANKING_CATEGORIES } from '@data/rankings'

const emit = defineEmits<{
  (e: 'open-search'): void
  (e: 'open-mobile'): void
}>()

const route = useRoute()
const isMegaOpen = ref(false)
const isScrolled = ref(false)

const navItems = [
  { label: '首页', href: '/' },
  { label: '梯子排行', href: '/rankings/', hasMega: true, hot: true },
  { label: '品牌评测', href: '/brands/' },
  { label: '套餐价格', href: '/plans/' },
  { label: 'AI 专题', href: '/ai/' },
  { label: '客户端', href: '/clients/' },
  { label: '教程中心', href: '/guides/' },
  { label: '故障排查', href: '/troubleshooting/' },
  { label: '问题库', href: '/questions/' },
  { label: '海外 ID', href: '/overseas-id/' }
]

function isActive(href: string): boolean {
  const path = route.path
  if (href === '/') return path === '/' || path === '/index.html'
  return path.startsWith(href)
}

function handleScroll() {
  isScrolled.value = window.scrollY > 12
}

function handleKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    emit('open-search')
  }
  if (e.key === 'Escape') {
    isMegaOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header class="tz-header" :class="{ 'is-scrolled': isScrolled }">
    <div class="tz-container tz-header-inner">
      <!-- Brand Identity -->
      <a href="/" class="tz-brand" aria-label="梯子榜 首页">
        <img src="/logo.svg" alt="梯子榜 2027 TiziRank Logo" class="tz-brand-logo" width="36" height="36" />
        <span class="tz-brand-text">
          <span class="tz-brand-cn">梯子榜</span>
          <span class="tz-brand-en">2027 TiziRank</span>
        </span>
      </a>

      <!-- Desktop Navigation -->
      <nav class="tz-nav" aria-label="主导航">
        <div
          v-for="item in navItems"
          :key="item.href"
          class="tz-nav-item"
          @mouseenter="item.hasMega ? (isMegaOpen = true) : undefined"
          @mouseleave="item.hasMega ? (isMegaOpen = false) : undefined"
        >
          <a
            :href="item.href"
            class="tz-nav-link"
            :class="{ 'is-active': isActive(item.href), 'has-hot': item.hot }"
            :aria-expanded="item.hasMega ? isMegaOpen : undefined"
            @focus="item.hasMega ? (isMegaOpen = true) : undefined"
          >
            <span>{{ item.label }}</span>
            <span v-if="item.hot" class="tz-nav-hot">热门</span>
            <ChevronDown v-if="item.hasMega" :size="14" class="tz-nav-chevron" :class="{ 'is-open': isMegaOpen }" />
          </a>

          <!-- Mega Menu for Rankings -->
          <Transition name="mega-fade">
            <div v-if="item.hasMega && isMegaOpen" class="tz-mega-wrap">
              <div class="tz-mega jelly-glass">
                <div class="tz-mega-head">
                  <div>
                    <div class="tz-mega-eyebrow">RANKING MATRIX · 13 独立榜单</div>
                    <div class="tz-mega-title">按使用场景与评测维度查看榜单</div>
                  </div>
                  <a href="/rankings/" class="tz-btn tz-btn-primary tz-btn-sm" @click="isMegaOpen = false">
                    查看总排行榜
                    <ArrowUpRight :size="15" />
                  </a>
                </div>
                <div class="tz-mega-grid">
                  <a
                    v-for="cat in RANKING_CATEGORIES"
                    :key="cat.slug"
                    :href="`/rankings/${cat.slug}/`"
                    class="tz-mega-card"
                    @click="isMegaOpen = false"
                  >
                    <div class="tz-mega-card-top">
                      <span class="tz-mega-card-name">{{ cat.shortTitle }}</span>
                      <span v-if="cat.badge" class="tz-pill tz-pill-neutral">{{ cat.badge }}</span>
                    </div>
                    <p class="tz-mega-card-desc">{{ cat.description }}</p>
                  </a>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </nav>

      <!-- Right Actions -->
      <div class="tz-header-actions">
        <button
          type="button"
          class="tz-search-trigger"
          aria-label="全站搜索"
          @click="emit('open-search')"
        >
          <Search :size="16" />
          <span class="tz-search-label">搜索文章、客户端或榜单…</span>
          <kbd class="tz-kbd">Ctrl K</kbd>
        </button>

        <a href="/compare/" class="tz-btn tz-btn-primary tz-btn-sm tz-compare-btn">
          品牌对比
        </a>

        <button
          type="button"
          class="tz-mobile-toggle"
          aria-label="打开导航菜单"
          @click="emit('open-mobile')"
        >
          <Menu :size="20" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.tz-header {
  position: sticky;
  top: 0;
  z-index: 60;
  height: var(--header-height);
  display: flex;
  align-items: center;
  background: rgba(245, 245, 242, 0.74);
  backdrop-filter: blur(20px) saturate(135%);
  -webkit-backdrop-filter: blur(20px) saturate(135%);
  border-bottom: 1px solid rgba(17, 17, 16, 0.05);
  transition: background-color var(--duration-base) var(--ease-jelly), box-shadow var(--duration-base) var(--ease-jelly);
}

.tz-header.is-scrolled {
  background: rgba(255, 255, 255, 0.88);
  box-shadow: 0 10px 34px rgba(0, 0, 0, 0.055);
}

.tz-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.tz-brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  flex-shrink: 0;
}

.tz-brand-logo {
  width: 36px;
  height: 36px;
  border-radius: 11px;
  box-shadow: 0 6px 16px rgba(17, 17, 17, 0.14);
}

.tz-brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.tz-brand-cn {
  font-size: 0.98rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-dark);
}

.tz-brand-en {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--color-muted);
}

.tz-nav {
  display: flex;
  align-items: center;
  gap: 2px;
}

.tz-nav-item {
  position: relative;
}

.tz-nav-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  border-radius: 999px;
  font-size: 0.875rem;
  font-weight: 550;
  color: var(--color-secondary);
  white-space: nowrap;
  transition: background-color var(--duration-fast) ease, color var(--duration-fast) ease;
}

.tz-nav-link:hover {
  color: var(--color-dark);
  background: rgba(17, 17, 17, 0.045);
}

.tz-nav-link.is-active {
  color: var(--color-dark);
  font-weight: 700;
  background: var(--color-surface);
  box-shadow: var(--shadow-xs);
}

.tz-nav-chevron {
  transition: transform var(--duration-fast) var(--ease-jelly);
}

.tz-nav-chevron.is-open {
  transform: rotate(180deg);
}

.tz-nav-hot {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 999px;
  background: linear-gradient(135deg, #F59E0B 0%, #EA580C 100%);
  color: #FFFFFF;
  font-size: 0.64rem;
  font-weight: 800;
  line-height: 1.45;
  letter-spacing: 0.02em;
  box-shadow: 0 3px 8px rgba(234, 88, 12, 0.28);
}

/* Mega Menu */
.tz-mega-wrap {
  position: fixed;
  top: var(--header-height);
  left: 0;
  right: 0;
  padding: 12px 24px 0;
  display: flex;
  justify-content: center;
  pointer-events: none;
}

.tz-mega {
  pointer-events: auto;
  width: 100%;
  max-width: 1080px;
  padding: 24px;
  background: rgba(255, 255, 255, 0.94);
  box-shadow: var(--shadow-floating);
}

.tz-mega-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.tz-mega-eyebrow {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--color-muted);
}

.tz-mega-title {
  font-size: 1.05rem;
  font-weight: 750;
  color: var(--color-dark);
}

.tz-mega-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.tz-mega-card {
  display: block;
  padding: 12px 14px;
  border-radius: 16px;
  background: var(--color-bg);
  transition: background-color var(--duration-fast) ease, transform var(--duration-fast) var(--ease-jelly);
}

.tz-mega-card:hover {
  background: var(--color-surface-soft);
  transform: translateY(-1px);
}

.tz-mega-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}

.tz-mega-card-name {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-dark);
}

.tz-mega-card-desc {
  margin: 0;
  font-size: 0.76rem;
  color: var(--color-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.45;
}

/* Header Actions */
.tz-header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.tz-search-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 14px;
  border-radius: 16px;
  background: var(--color-surface);
  color: var(--color-muted);
  box-shadow: var(--shadow-xs);
  font-size: 0.84rem;
  transition: box-shadow var(--duration-fast) ease, color var(--duration-fast) ease;
}

.tz-search-trigger:hover {
  color: var(--color-dark);
  box-shadow: var(--shadow-soft);
}

.tz-kbd {
  font-family: var(--font-sans);
  font-size: 0.7rem;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 6px;
  background: var(--color-surface-soft);
  color: var(--color-secondary);
}

.tz-mobile-toggle {
  display: none;
  width: 40px;
  height: 40px;
  border-radius: 14px;
  background: var(--color-surface);
  box-shadow: var(--shadow-xs);
  align-items: center;
  justify-content: center;
  color: var(--color-dark);
}

.mega-fade-enter-active,
.mega-fade-leave-active {
  transition: opacity 180ms var(--ease-jelly), transform 180ms var(--ease-jelly);
}

.mega-fade-enter-from,
.mega-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 1220px) {
  .tz-search-label,
  .tz-kbd {
    display: none;
  }
  .tz-search-trigger {
    width: 38px;
    padding: 0;
    justify-content: center;
  }
}

@media (max-width: 1040px) {
  .tz-nav,
  .tz-compare-btn {
    display: none;
  }
  .tz-mobile-toggle {
    display: inline-flex;
  }
}
</style>
