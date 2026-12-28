<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search, SlidersHorizontal, ArrowUpDown, RotateCcw, ChevronDown } from 'lucide-vue-next'
import { BRANDS } from '@data/brands'
import { PLANS } from '@data/plans'
import {
  computeNormalizedScore,
  getBrandLowestMonthlyPrice,
  getPublishedBrands
} from '@/utils/ranking'
import type { ClientPlatform, RouteType } from '@/types'
import RankingCard from './RankingCard.vue'

const props = withDefaults(
  defineProps<{
    categorySlug?: string
    compact?: boolean
    embedded?: boolean
    defaultSort?: 'score' | 'price' | 'updated'
  }>(),
  {
    compact: false,
    embedded: false,
    defaultSort: 'score'
  }
)

const keyword = ref('')
const sortBy = ref<'score' | 'price' | 'updated'>(props.defaultSort)
const priceRange = ref<string>('all')
const selectedRoute = ref<RouteType | 'all'>('all')
const selectedPlatform = ref<ClientPlatform | 'all'>('all')
const selectedRegion = ref<string>('all')
const showFilters = ref(!props.compact)
const showAllCompact = ref(false)

const routeOptions: RouteType[] = ['IEPL', 'IPLC', 'BGP', 'Relay']
const platformOptions: ClientPlatform[] = ['Windows', 'macOS', 'iOS', 'Android', 'Linux', 'Router']
const regionOptions = ['香港', '台湾', '日本', '新加坡', '美国', '韩国']

const publishedBrands = computed(() => getPublishedBrands(BRANDS))

const filteredBrands = computed(() => {
  const matched = publishedBrands.value.filter((brand) => {
    if (props.categorySlug && props.categorySlug !== '2027') {
      if (!brand.categories.includes(props.categorySlug)) return false
    }
    if (keyword.value.trim()) {
      const q = keyword.value.trim().toLowerCase()
      const hay = `${brand.name} ${brand.englishName || ''} ${brand.description} ${brand.tags.join(' ')} ${brand.routes.join(' ')} ${brand.protocols.join(' ')}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    if (selectedRoute.value !== 'all' && !brand.routes.includes(selectedRoute.value)) {
      return false
    }
    if (selectedPlatform.value !== 'all' && !brand.clients.includes(selectedPlatform.value)) {
      return false
    }
    if (selectedRegion.value !== 'all' && !brand.regions.includes(selectedRegion.value)) {
      return false
    }
    if (priceRange.value !== 'all') {
      const price = getBrandLowestMonthlyPrice(brand.id, PLANS)
      if (price === null) return false
      if (priceRange.value === 'under10' && price >= 10) return false
      if (priceRange.value === '10to20' && (price < 10 || price > 20)) return false
      if (priceRange.value === '20to50' && (price <= 20 || price > 50)) return false
      if (priceRange.value === 'over50' && price <= 50) return false
    }
    return true
  })

  if (sortBy.value === 'score') {
    const featured = matched.filter((b) => b.featured)
    const others = matched.filter((b) => !b.featured).sort((a, b) => {
      const sa = computeNormalizedScore(a.dimensions).score ?? -1
      const sb = computeNormalizedScore(b.dimensions).score ?? -1
      return sb - sa
    })
    return [...featured, ...others]
  }

  if (sortBy.value === 'price') {
    const featured = matched.filter((b) => b.featured)
    const others = matched.filter((b) => !b.featured).sort((a, b) => {
      const pa = getBrandLowestMonthlyPrice(a.id, PLANS) ?? Number.MAX_SAFE_INTEGER
      const pb = getBrandLowestMonthlyPrice(b.id, PLANS) ?? Number.MAX_SAFE_INTEGER
      return pa - pb
    })
    return [...featured, ...others]
  }

  const featured = matched.filter((b) => b.featured)
  const others = matched.filter((b) => !b.featured).sort((a, b) => {
    return b.lastUpdated.localeCompare(a.lastUpdated)
  })
  return [...featured, ...others]
})

const visibleBrands = computed(() => {
  if (!props.compact || showAllCompact.value) return filteredBrands.value
  return filteredBrands.value.slice(0, 8)
})

function resetFilters() {
  keyword.value = ''
  priceRange.value = 'all'
  selectedRoute.value = 'all'
  selectedPlatform.value = 'all'
  selectedRegion.value = 'all'
  sortBy.value = props.defaultSort
}
</script>

<template>
  <div class="tz-board">
    <!-- Filter & Sort Control Bar -->
    <div class="tz-board-controls" :class="embedded ? 'jelly-panel' : 'jelly-card'">
      <div class="tz-board-top-row">
        <div class="tz-board-search">
          <Search :size="16" class="tz-board-search-icon" />
          <input
            v-model="keyword"
            type="search"
            class="tz-board-input"
            placeholder="按品牌名称、线路（IEPL/IPLC）、协议或标签筛选…"
          />
        </div>

        <div class="tz-board-sort-group">
          <span class="tz-sort-label"><ArrowUpDown :size="14" /> 排序</span>
          <button
            type="button"
            class="tz-chip"
            :class="{ 'is-active': sortBy === 'score' }"
            @click="sortBy = 'score'"
          >
            默认推荐
          </button>
          <button
            type="button"
            class="tz-chip"
            :class="{ 'is-active': sortBy === 'price' }"
            @click="sortBy = 'price'"
          >
            参考月均
          </button>
          <button
            type="button"
            class="tz-chip"
            :class="{ 'is-active': sortBy === 'updated' }"
            @click="sortBy = 'updated'"
          >
            最近更新
          </button>
          <button
            type="button"
            class="tz-chip"
            :class="{ 'is-active': showFilters }"
            @click="showFilters = !showFilters"
          >
            <SlidersHorizontal :size="14" />
            多条件筛选
          </button>
        </div>
      </div>

      <!-- Expandable Multi-Condition Filters -->
      <div v-if="showFilters" class="tz-filter-drawer">
        <div class="tz-filter-row">
          <span class="tz-filter-key">价格区间</span>
          <div class="tz-filter-pills">
            <button type="button" class="tz-chip" :class="{ 'is-active': priceRange === 'all' }" @click="priceRange = 'all'">全部</button>
            <button type="button" class="tz-chip" :class="{ 'is-active': priceRange === 'under10' }" @click="priceRange = 'under10'">10元以内</button>
            <button type="button" class="tz-chip" :class="{ 'is-active': priceRange === '10to20' }" @click="priceRange = '10to20'">10–20元</button>
            <button type="button" class="tz-chip" :class="{ 'is-active': priceRange === '20to50' }" @click="priceRange = '20to50'">20–50元</button>
            <button type="button" class="tz-chip" :class="{ 'is-active': priceRange === 'over50' }" @click="priceRange = 'over50'">50元以上</button>
          </div>
        </div>

        <div class="tz-filter-row">
          <span class="tz-filter-key">线路类型</span>
          <div class="tz-filter-pills">
            <button type="button" class="tz-chip" :class="{ 'is-active': selectedRoute === 'all' }" @click="selectedRoute = 'all'">全部</button>
            <button
              v-for="r in routeOptions"
              :key="r"
              type="button"
              class="tz-chip"
              :class="{ 'is-active': selectedRoute === r }"
              @click="selectedRoute = r"
            >
              {{ r === 'Relay' ? '中转' : r }}
            </button>
          </div>
        </div>

        <div class="tz-filter-row">
          <span class="tz-filter-key">支持平台</span>
          <div class="tz-filter-pills">
            <button type="button" class="tz-chip" :class="{ 'is-active': selectedPlatform === 'all' }" @click="selectedPlatform = 'all'">全部</button>
            <button
              v-for="p in platformOptions"
              :key="p"
              type="button"
              class="tz-chip"
              :class="{ 'is-active': selectedPlatform === p }"
              @click="selectedPlatform = p"
            >
              {{ p === 'Router' ? '路由器' : p }}
            </button>
          </div>
        </div>

        <div class="tz-filter-row">
          <span class="tz-filter-key">节点地区</span>
          <div class="tz-filter-pills">
            <button type="button" class="tz-chip" :class="{ 'is-active': selectedRegion === 'all' }" @click="selectedRegion = 'all'">全部</button>
            <button
              v-for="reg in regionOptions"
              :key="reg"
              type="button"
              class="tz-chip"
              :class="{ 'is-active': selectedRegion === reg }"
              @click="selectedRegion = reg"
            >
              {{ reg }}
            </button>
            <button type="button" class="tz-reset-btn" @click="resetFilters">
              <RotateCcw :size="13" /> 重置筛选
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Result Count Strip -->
    <div class="tz-board-summary">
      <span>当前匹配 <strong class="tz-num">{{ filteredBrands.length }}</strong> 家收录品牌</span>
      <span class="tz-board-summary-note">全站仅主推「边缘节点」，其余品牌均按公开资料客观展示</span>
    </div>

    <!-- Results List -->
    <div v-if="visibleBrands.length > 0" class="tz-board-list">
      <RankingCard
        v-for="(brand, idx) in visibleBrands"
        :key="brand.id"
        :brand="brand"
        :rank="idx + 1"
        :plans="PLANS"
      />

      <div v-if="compact && !showAllCompact && filteredBrands.length > 8" class="tz-board-more">
        <button type="button" class="tz-btn tz-btn-secondary" @click="showAllCompact = true">
          展开查看全部 {{ filteredBrands.length }} 家收录品牌
          <ChevronDown :size="16" />
        </button>
      </div>
    </div>

    <!-- Empty Filter Result -->
    <div v-else class="tz-board-empty jelly-card">
      <h3 class="tz-empty-title">没有符合当前筛选条件的品牌</h3>
      <p class="tz-empty-desc">
        请尝试放宽价格区间、线路类型或地区条件，或重置全部筛选。
      </p>
      <button type="button" class="tz-btn tz-btn-primary tz-btn-sm" @click="resetFilters">
        重置筛选条件
      </button>
    </div>
  </div>
</template>

<style scoped>
.tz-board {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.tz-board-controls {
  padding: 18px 20px;
}

.tz-board-top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}

.tz-board-search {
  flex: 1;
  min-width: 220px;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 42px;
  padding: 0 16px;
  border-radius: 16px;
  background: var(--color-bg);
}

.tz-board-search-icon {
  color: var(--color-muted);
  flex-shrink: 0;
}

.tz-board-input {
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-size: 0.9rem;
  color: var(--color-dark);
}

.tz-board-sort-group {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.tz-sort-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-muted);
}

.tz-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 34px;
  padding: 0 14px;
  border-radius: 999px;
  background: var(--color-surface-soft);
  color: var(--color-secondary);
  font-size: 0.82rem;
  font-weight: 600;
  transition: background-color var(--duration-fast) ease, color var(--duration-fast) ease;
}

.tz-chip:hover {
  background: var(--color-surface-muted);
  color: var(--color-dark);
}

.tz-chip.is-active {
  background: var(--color-dark);
  color: #FFFFFF;
}

.tz-filter-drawer {
  margin-top: 16px;
  padding-top: 16px;
  background: linear-gradient(to right, rgba(17, 17, 17, 0.05), transparent) top / 100% 1px no-repeat;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tz-filter-row {
  display: grid;
  grid-template-columns: 74px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
}

.tz-filter-key {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--color-muted);
}

.tz-filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  align-items: center;
}

.tz-reset-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-secondary);
  padding: 4px 10px;
  margin-left: auto;
}

.tz-board-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding: 0 6px;
  font-size: 0.84rem;
  color: var(--color-secondary);
}

.tz-board-summary-note {
  font-size: 0.78rem;
  color: var(--color-muted);
}

.tz-board-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.tz-board-more {
  display: flex;
  justify-content: center;
  padding-top: 8px;
}

.tz-board-empty {
  padding: 36px 24px;
  text-align: center;
}

.tz-empty-title {
  margin: 0 0 8px;
  font-size: 1.15rem;
}

.tz-empty-desc {
  margin: 0 0 20px;
  font-size: 0.9rem;
  color: var(--color-secondary);
}

@media (max-width: 640px) {
  .tz-filter-row {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}
</style>
