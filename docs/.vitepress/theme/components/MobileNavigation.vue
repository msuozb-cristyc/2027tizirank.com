<script setup lang="ts">
import { X, Search, ArrowRight } from 'lucide-vue-next'
import { RANKING_CATEGORIES } from '@data/rankings'

defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'open-search'): void
}>()

const primaryLinks = [
  { label: '首页', href: '/' },
  { label: '2027 总排行榜', href: '/rankings/' },
  { label: '品牌评测档案', href: '/brands/' },
  { label: '品牌横向对比', href: '/compare/' },
  { label: '套餐价格与计算', href: '/plans/' },
  { label: '优惠活动核验', href: '/coupons/' },
  { label: 'AI 专题中心', href: '/ai/' },
  { label: '客户端资源中心', href: '/clients/' },
  { label: '使用教程中心', href: '/guides/' },
  { label: '故障排查中心', href: '/troubleshooting/' },
  { label: '评测方法论', href: '/methodology/' },
  { label: '最新动态 News', href: '/news/' }
]
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer-fade">
      <div v-if="open" class="tz-drawer-backdrop" @click.self="emit('close')">
        <aside class="tz-drawer" role="dialog" aria-modal="true" aria-label="移动端导航">
          <div class="tz-drawer-head">
            <a href="/" class="tz-drawer-brand" @click="emit('close')">
              <img src="/logo.svg" alt="2027 TiziRank" width="32" height="32" />
              <span>2027梯子推荐榜</span>
            </a>
            <button type="button" class="tz-drawer-close" aria-label="关闭菜单" @click="emit('close')">
              <X :size="20" />
            </button>
          </div>

          <button
            type="button"
            class="tz-drawer-search"
            @click="emit('close'); emit('open-search')"
          >
            <Search :size="16" />
            <span>搜索全站文章、客户端或榜单…</span>
          </button>

          <div class="tz-drawer-section">
            <div class="tz-drawer-label">全站频道</div>
            <div class="tz-drawer-list">
              <a
                v-for="link in primaryLinks"
                :key="link.href"
                :href="link.href"
                class="tz-drawer-link"
                @click="emit('close')"
              >
                <span>{{ link.label }}</span>
                <ArrowRight :size="15" />
              </a>
            </div>
          </div>

          <div class="tz-drawer-section">
            <div class="tz-drawer-label">13 个分类排行榜</div>
            <div class="tz-drawer-pills">
              <a
                v-for="cat in RANKING_CATEGORIES"
                :key="cat.slug"
                :href="`/rankings/${cat.slug}/`"
                class="tz-pill tz-pill-neutral"
                @click="emit('close')"
              >
                {{ cat.shortTitle }}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.tz-drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(17, 17, 17, 0.28);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: flex-end;
}

.tz-drawer {
  width: min(88vw, 360px);
  height: 100%;
  background: var(--color-bg);
  padding: 20px;
  overflow-y: auto;
  box-shadow: -12px 0 40px rgba(0, 0, 0, 0.12);
  border-radius: 28px 0 0 28px;
}

.tz-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.tz-drawer-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  color: var(--color-dark);
}

.tz-drawer-close {
  width: 38px;
  height: 38px;
  border-radius: 14px;
  background: var(--color-surface);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-xs);
}

.tz-drawer-search {
  width: 100%;
  height: 44px;
  padding: 0 16px;
  border-radius: 16px;
  background: var(--color-surface);
  box-shadow: var(--shadow-xs);
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--color-muted);
  font-size: 0.875rem;
  margin-bottom: 22px;
}

.tz-drawer-section {
  margin-bottom: 24px;
}

.tz-drawer-label {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-muted);
  margin-bottom: 10px;
}

.tz-drawer-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tz-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-radius: 16px;
  background: var(--color-surface);
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-primary);
  box-shadow: var(--shadow-xs);
}

.tz-drawer-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 220ms var(--ease-jelly);
}

.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}
</style>
