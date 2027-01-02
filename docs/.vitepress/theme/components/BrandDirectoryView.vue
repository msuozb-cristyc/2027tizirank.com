<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  Search,
  ArrowUpRight,
  ExternalLink,
  Shuffle,
  Copy,
  Check,
  Sparkles,
  BookOpen
} from 'lucide-vue-next'
import { BRANDS } from '@data/brands'
import { PLANS } from '@data/plans'
import { getPublishedBrands, getBrandLowestMonthlyPrice, computeNormalizedScore } from '@/utils/ranking'
import { pickAffiliateUrl, handleAffiliateClick } from '@/utils/affiliate'
import type { BrandRecord } from '@/types'
import RegionFlag from './RegionFlag.vue'

type FilterTab = 'all' | 'dedicated' | 'bgp' | 'onetime' | 'coupon'

const activeTab = ref<FilterTab>('all')
const searchQuery = ref('')
const copiedSlug = ref<string | null>(null)

const allBrands = computed(() => getPublishedBrands(BRANDS))

const brandIdsWithOnetime = computed(() => {
  const set = new Set<string>()
  for (const p of PLANS) {
    if (p.auditStatus === 'PUBLISHED' && p.billingCycle === 'onetime') {
      set.add(p.brandId)
    }
  }
  return set
})

const tabs = computed<{ key: FilterTab; label: string; count: number }[]>(() => [
  { key: 'all', label: '全部品牌', count: allBrands.value.length },
  {
    key: 'dedicated',
    label: 'IPLC / IEPL 专线',
    count: allBrands.value.filter((b) => b.routes.includes('IPLC') || b.routes.includes('IEPL')).length
  },
  {
    key: 'bgp',
    label: 'BGP / 中转',
    count: allBrands.value.filter((b) => b.routes.includes('BGP') || b.routes.includes('中转')).length
  },
  {
    key: 'onetime',
    label: '含不限时包',
    count: allBrands.value.filter((b) => brandIdsWithOnetime.value.has(b.id)).length
  },
  {
    key: 'coupon',
    label: '有优惠码',
    count: allBrands.value.filter((b) => Boolean(b.couponCode)).length
  }
])

const filteredBrands = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return allBrands.value.filter((b) => {
    if (activeTab.value === 'dedicated' && !b.routes.includes('IPLC') && !b.routes.includes('IEPL')) {
      return false
    }
    if (activeTab.value === 'bgp' && !b.routes.includes('BGP') && !b.routes.includes('中转')) {
      return false
    }
    if (activeTab.value === 'onetime' && !brandIdsWithOnetime.value.has(b.id)) {
      return false
    }
    if (activeTab.value === 'coupon' && !b.couponCode) {
      return false
    }
    if (q) {
      const hay = [
        b.name,
        b.englishName || '',
        b.description,
        ...b.routes,
        ...b.protocols,
        ...b.regions,
        ...b.tags
      ]
        .join(' ')
        .toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

function getBrandScore(brand: BrandRecord): string | null {
  const s = computeNormalizedScore(brand.dimensions).score
  return s !== null ? s.toFixed(1) : null
}

function formatStartPrice(brand: BrandRecord): string {
  const low = getBrandLowestMonthlyPrice(brand.id, PLANS)
  if (low !== null) return `¥${low.toFixed(low % 1 === 0 ? 0 : 2)}/月起`
  return '以官网为准'
}

function getPlanCount(brandId: string): number {
  return PLANS.filter((p) => p.brandId === brandId && p.auditStatus === 'PUBLISHED').length
}

function hasRandomUrls(brand: BrandRecord): boolean {
  return (brand.promotionUrls?.length ?? 0) > 1
}

async function copyCoupon(brand: BrandRecord) {
  if (!brand.couponCode || typeof navigator === 'undefined') return
  try {
    await navigator.clipboard.writeText(brand.couponCode)
    copiedSlug.value = brand.slug
    setTimeout(() => {
      if (copiedSlug.value === brand.slug) copiedSlug.value = null
    }, 1800)
  } catch {
    copiedSlug.value = null
  }
}
</script>

<template>
  <div class="tz-brand-lib">
    <!-- Compact Library Filter Toolbar -->
    <div class="tz-lib-toolbar">
      <div class="tz-lib-tabs" role="tablist" aria-label="品牌库分类筛选">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          type="button"
          role="tab"
          :aria-selected="activeTab === tab.key"
          class="tz-lib-tab"
          :class="{ 'is-active': activeTab === tab.key }"
          @click="activeTab = tab.key"
        >
          <span>{{ tab.label }}</span>
          <span class="tz-lib-count tz-num">{{ tab.count }}</span>
        </button>
      </div>

      <div class="tz-lib-search">
        <Search :size="15" class="tz-lib-search-icon" />
        <input
          v-model="searchQuery"
          type="search"
          placeholder="检索品牌名、线路、协议或地区..."
          aria-label="检索品牌库"
        />
      </div>
    </div>

    <div class="tz-lib-meta">
      <span>共收录 <strong class="tz-num">{{ filteredBrands.length }}</strong> 家独立品牌档案</span>
      <a href="/compare/" class="tz-lib-compare-link">进入多品牌同屏对比 →</a>
    </div>

    <!-- Horizontal Cards Flowing Vertically in a 2-Column Grid -->
    <div v-if="filteredBrands.length > 0" class="tz-lib-grid">
      <article
        v-for="brand in filteredBrands"
        :key="brand.id"
        class="tz-lib-card"
        :class="{ 'is-featured': brand.featured }"
      >
        <!-- Card Header: Logo + Identity + Price -->
        <div class="tz-lib-card-head">
          <div class="tz-lib-identity">
            <div class="tz-lib-avatar">
              <img
                v-if="brand.logo"
                :src="brand.logo"
                :alt="`${brand.name} Logo`"
                width="44"
                height="44"
              />
              <span v-else>{{ brand.name.slice(0, 1).toUpperCase() }}</span>
            </div>
            <div class="tz-lib-titles">
              <div class="tz-lib-name-row">
                <a :href="`/brands/${brand.slug}/`" class="tz-lib-name">{{ brand.name }}</a>
                <span v-if="getBrandScore(brand)" class="tz-lib-score-pill tz-num" :class="{ 'is-featured': brand.featured }">
                  {{ getBrandScore(brand) }} 分
                </span>
                <span v-if="brand.featured" class="tz-lib-featured-pill">
                  <Sparkles :size="10" /> 主推
                </span>
                <span v-else-if="brand.status === 'monitoring'" class="tz-lib-obs-pill">
                  持续观察
                </span>
              </div>
              <div class="tz-lib-en">
                <span v-if="brand.englishName">{{ brand.englishName }}</span>
                <span v-if="brand.englishName" class="tz-lib-dot">·</span>
                <span>{{ brand.routes.join(' / ') }}</span>
              </div>
            </div>
          </div>

          <div class="tz-lib-price-box">
            <span class="tz-lib-price tz-num">{{ formatStartPrice(brand) }}</span>
            <span class="tz-lib-plan-sub">
              {{ getPlanCount(brand.id) > 0 ? `${getPlanCount(brand.id)} 档核验套餐` : '官网实时档位' }}
            </span>
          </div>
        </div>

        <!-- Concise Summary -->
        <p class="tz-lib-desc">{{ brand.description }}</p>

        <!-- Flags + Protocols + Coupon Strip -->
        <div class="tz-lib-specs">
          <div class="tz-lib-flags" aria-label="主要节点地区">
            <RegionFlag
              v-for="region in (brand.featured ? brand.regions : brand.regions.slice(0, 5))"
              :key="region"
              :region="region"
              compact
            />
          </div>

          <div class="tz-lib-tags-row">
            <span v-for="proto in brand.protocols.slice(0, 3)" :key="proto" class="tz-lib-proto">
              {{ proto }}
            </span>
            <button
              v-if="brand.couponCode"
              type="button"
              class="tz-lib-coupon"
              @click="copyCoupon(brand)"
            >
              <span>码: {{ brand.couponCode }}</span>
              <Check v-if="copiedSlug === brand.slug" :size="11" />
              <Copy v-else :size="11" />
            </button>
          </div>
        </div>

        <!-- Card Footer Actions -->
        <div class="tz-lib-card-foot">
          <a :href="`/brands/${brand.slug}/`" class="tz-lib-btn tz-lib-btn-archive">
            <BookOpen :size="14" />
            <span>查看品牌档案</span>
            <ArrowUpRight :size="14" />
          </a>

          <a
            v-if="pickAffiliateUrl(brand)"
            :href="pickAffiliateUrl(brand) || '#'"
            target="_blank"
            rel="noopener noreferrer nofollow"
            class="tz-lib-btn"
            :class="brand.featured ? 'tz-lib-btn-gold' : 'tz-lib-btn-ghost'"
            @click="handleAffiliateClick($event, brand)"
          >
            <Shuffle v-if="hasRandomUrls(brand)" :size="13" />
            <ExternalLink v-else :size="13" />
            <span>官网直达</span>
          </a>
        </div>
      </article>
    </div>

    <div v-else class="tz-lib-empty">
      未找到匹配的品牌档案，请尝试清空检索关键词或切换上方分类。
    </div>
  </div>
</template>

<style scoped>
.tz-brand-lib {
  margin: 20px 0 32px;
}

.tz-lib-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 12px 14px;
  border-radius: 20px;
  background: rgba(242, 242, 239, 0.78);
  border: 1px solid rgba(17, 17, 16, 0.06);
  margin-bottom: 14px;
}

.tz-lib-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.tz-lib-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: rgba(255, 255, 255, 0.75);
  color: var(--color-secondary);
  font-size: 0.78rem;
  font-weight: 650;
  cursor: pointer;
  transition: all var(--duration-fast) var(--ease-jelly);
}

.tz-lib-tab:hover {
  background: #FFFFFF;
  color: var(--color-dark);
}

.tz-lib-tab.is-active {
  background: var(--color-dark);
  color: #FFFFFF;
}

.tz-lib-count {
  font-size: 0.7rem;
  opacity: 0.72;
}

.tz-lib-search {
  position: relative;
  flex: 1 1 210px;
  max-width: 280px;
}

.tz-lib-search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-muted);
  pointer-events: none;
}

.tz-lib-search input {
  width: 100%;
  padding: 7px 12px 7px 34px;
  border-radius: 999px;
  border: 1px solid rgba(17, 17, 16, 0.08);
  background: #FFFFFF;
  font-size: 0.8rem;
  color: var(--color-dark);
  outline: none;
  transition: border-color var(--duration-fast) ease, box-shadow var(--duration-fast) ease;
}

.tz-lib-search input:focus {
  border-color: rgba(17, 17, 16, 0.35);
  box-shadow: 0 0 0 3px rgba(17, 17, 16, 0.06);
}

.tz-lib-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.8rem;
  color: var(--color-muted);
  margin: 0 4px 14px;
}

.tz-lib-meta strong {
  color: var(--color-dark);
}

.tz-lib-compare-link {
  font-weight: 650;
  color: var(--color-dark) !important;
  text-decoration: none !important;
}

.tz-lib-compare-link:hover {
  text-decoration: underline !important;
}

/* 2-Column Horizontal Cards Flowing Vertically */
.tz-lib-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.tz-lib-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 20px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(17, 17, 16, 0.065);
  box-shadow:
    0 10px 26px rgba(17, 17, 16, 0.04),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
  transition: transform var(--duration-normal) var(--ease-jelly),
    box-shadow var(--duration-normal) var(--ease-jelly),
    border-color var(--duration-fast) ease;
  min-width: 0;
}

.tz-lib-card:hover {
  transform: translateY(-2px);
  border-color: rgba(17, 17, 16, 0.14);
  box-shadow: 0 16px 34px rgba(17, 17, 16, 0.075);
}

.tz-lib-card.is-featured {
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.98) 0%, rgba(254, 247, 232, 0.92) 100%);
  border-color: rgba(217, 119, 6, 0.32);
  box-shadow:
    0 12px 30px rgba(217, 119, 6, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.98);
}

.tz-lib-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.tz-lib-identity {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.tz-lib-avatar {
  width: 44px;
  height: 44px;
  border-radius: 13px;
  background: #F4F4F1;
  border: 1px solid rgba(17, 17, 16, 0.07);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-weight: 800;
  color: var(--color-dark);
}

.tz-lib-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.tz-lib-titles {
  min-width: 0;
}

.tz-lib-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.tz-lib-name {
  font-size: 1.04rem;
  font-weight: 800;
  color: var(--color-dark) !important;
  text-decoration: none !important;
  line-height: 1.25;
}

.tz-lib-name:hover {
  text-decoration: underline !important;
}

.tz-lib-featured-pill {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 8px;
  border-radius: 999px;
  background: linear-gradient(135deg, #F59E0B, #D97706);
  color: #FFFFFF;
  font-size: 0.66rem;
  font-weight: 750;
}

.tz-lib-score-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  background: #171717;
  color: #FFFFFF;
  font-size: 0.68rem;
  font-weight: 800;
}

.tz-lib-score-pill.is-featured {
  background: linear-gradient(135deg, #1E1912 0%, #3A270B 100%);
  color: #FCD34D;
  border: 1px solid rgba(245, 158, 11, 0.45);
}

.tz-lib-obs-pill {
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(17, 17, 16, 0.06);
  color: var(--color-secondary);
  font-size: 0.66rem;
  font-weight: 650;
}

.tz-lib-en {
  margin-top: 2px;
  font-size: 0.74rem;
  color: var(--color-muted);
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}

.tz-lib-dot {
  opacity: 0.5;
}

.tz-lib-price-box {
  text-align: right;
  flex-shrink: 0;
}

.tz-lib-price {
  display: block;
  font-size: 0.92rem;
  font-weight: 800;
  color: var(--color-dark);
  line-height: 1.25;
}

.tz-lib-plan-sub {
  display: block;
  font-size: 0.68rem;
  color: var(--color-muted);
  margin-top: 2px;
}

.tz-lib-desc {
  margin: 0 !important;
  font-size: 0.83rem;
  line-height: 1.6;
  color: var(--color-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tz-lib-specs {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(242, 242, 239, 0.72);
}

.tz-lib-flags {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}

.tz-lib-tags-row {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.tz-lib-proto {
  padding: 2px 8px;
  border-radius: 999px;
  background: #FFFFFF;
  color: var(--color-secondary);
  font-size: 0.7rem;
  font-weight: 650;
}

.tz-lib-coupon {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 9px;
  border-radius: 999px;
  border: 1px solid rgba(217, 119, 6, 0.28);
  background: rgba(254, 243, 199, 0.72);
  color: #92400E;
  font-size: 0.7rem;
  font-weight: 700;
  cursor: pointer;
}

.tz-lib-coupon:hover {
  background: #FEF3C7;
}

.tz-lib-card-foot {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 2px;
}

.tz-lib-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
  border: none;
  text-decoration: none !important;
  transition: transform var(--duration-fast) var(--ease-jelly), background-color var(--duration-fast) ease;
}

.tz-lib-btn:hover {
  transform: translateY(-1px);
}

.tz-lib-btn-archive {
  flex: 1;
  background: var(--color-dark);
  color: #FFFFFF !important;
}

.tz-lib-btn-archive:hover {
  background: #2A2A28;
}

.tz-lib-btn-ghost {
  background: rgba(242, 242, 239, 0.95);
  color: var(--color-dark) !important;
}

.tz-lib-btn-ghost:hover {
  background: #E6E5E0;
}

.tz-lib-btn-gold {
  background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
  color: #FFFFFF !important;
  box-shadow: 0 6px 16px rgba(217, 119, 6, 0.25);
}

.tz-lib-empty {
  padding: 36px 20px;
  text-align: center;
  border-radius: 20px;
  background: rgba(242, 242, 239, 0.75);
  color: var(--color-muted);
  font-size: 0.88rem;
}

@media (max-width: 780px) {
  .tz-lib-grid {
    grid-template-columns: 1fr;
  }
  .tz-lib-search {
    max-width: none;
    width: 100%;
  }
}
</style>
