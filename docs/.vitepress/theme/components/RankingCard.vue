<script setup lang="ts">
import { ref, computed } from 'vue'
import { ArrowUpRight, ExternalLink, Copy, Check, Shuffle } from 'lucide-vue-next'
import type { BrandRecord, PlanRecord } from '@/types'
import { computeNormalizedScore, getBrandLowestMonthlyPrice } from '@/utils/ranking'
import { pickAffiliateUrl, handleAffiliateClick } from '@/utils/affiliate'
import RegionFlag from './RegionFlag.vue'

const props = defineProps<{
  brand: BrandRecord
  rank: number
  plans: PlanRecord[]
}>()

const copied = ref(false)
const scoreInfo = computed(() => computeNormalizedScore(props.brand.dimensions))
const lowestMonthly = computed(() => getBrandLowestMonthlyPrice(props.brand.id, props.plans))
const fallbackHref = computed(() => pickAffiliateUrl(props.brand))
const hasRandomUrls = computed(() => (props.brand.promotionUrls?.length ?? 0) > 1)

const statusLabel = computed(() => {
  switch (props.brand.status) {
    case 'active':
      return { text: '收录正常', cls: 'tz-pill-green' }
    case 'monitoring':
      return { text: '持续观察', cls: 'tz-pill-blue' }
    case 'warning':
      return { text: '风险提醒', cls: 'tz-pill-red' }
    default:
      return { text: '资料核验中', cls: 'tz-pill-neutral' }
  }
})

async function copyCoupon() {
  if (!props.brand.couponCode) return
  try {
    await navigator.clipboard.writeText(props.brand.couponCode)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <article class="tz-rank-card jelly-card jelly-card-hover" :class="{ 'is-featured': brand.featured }">
    <!-- Left Rank & Index Column -->
    <div class="tz-rank-left" :class="{ 'is-top': brand.featured || rank === 1 }">
      <div class="tz-rank-num tz-num">#{{ rank }}</div>
      <div class="tz-rank-score-wrap">
        <span class="tz-rank-score-label">{{ scoreInfo.score !== null ? '综合评分' : (brand.featured ? '全站主推' : '评测状态') }}</span>
        <span class="tz-rank-score tz-num">
          <template v-if="scoreInfo.score !== null">{{ scoreInfo.score.toFixed(1) }}<small class="tz-score-unit">/100</small></template>
          <template v-else>{{ brand.featured ? '主推' : '已收录' }}</template>
        </span>
      </div>
    </div>

    <!-- Middle Brand Info Column -->
    <div class="tz-rank-mid">
      <div class="tz-rank-head">
        <div class="tz-brand-avatar">
          <img v-if="brand.logo" :src="brand.logo" :alt="`${brand.name} Logo`" width="46" height="46" />
          <span v-else>{{ brand.name.slice(0, 1).toUpperCase() }}</span>
        </div>
        <div class="tz-rank-head-text">
          <div class="tz-rank-title-row">
            <h3 class="tz-rank-name">{{ brand.name }}</h3>
            <span v-if="brand.englishName" class="tz-rank-en">{{ brand.englishName }}</span>
            <span v-if="brand.featured" class="tz-pill tz-pill-featured">★ 唯一主推</span>
            <span class="tz-pill" :class="statusLabel.cls">{{ statusLabel.text }}</span>
            <button
              v-if="brand.couponCode"
              type="button"
              class="tz-coupon-pill"
              :title="`点击复制参考优惠码 ${brand.couponCode}`"
              @click="copyCoupon"
            >
              <span>码: {{ brand.couponCode }}</span>
              <Check v-if="copied" :size="12" />
              <Copy v-else :size="12" />
            </button>
          </div>
          <p class="tz-rank-desc">{{ brand.description }}</p>
        </div>
      </div>

      <div class="tz-rank-metrics">
        <div class="tz-metric">
          <span class="tz-metric-label">参考月均</span>
          <span class="tz-metric-val tz-num">
            {{ lowestMonthly !== null ? `¥${lowestMonthly}/月起` : '见官网套餐' }}
          </span>
        </div>
        <div class="tz-metric">
          <span class="tz-metric-label">线路架构</span>
          <span class="tz-metric-val">{{ brand.routes.length ? brand.routes.join(' / ') : '见官网' }}</span>
        </div>
        <div class="tz-metric">
          <span class="tz-metric-label">常用地区</span>
          <span class="tz-metric-val">{{ brand.regions.slice(0, 4).join('·') }}</span>
        </div>
        <div class="tz-metric">
          <span class="tz-metric-label">核验日期</span>
          <span class="tz-metric-val tz-num">{{ brand.lastUpdated }}</span>
        </div>
      </div>

      <div class="tz-rank-regions" v-if="brand.regions.length">
        <span class="tz-regions-label">节点地区</span>
        <div class="tz-regions-list">
          <RegionFlag v-for="reg in brand.regions" :key="reg" :region="reg" />
        </div>
      </div>

      <div class="tz-rank-tags">
        <span v-for="t in brand.tags" :key="t" class="tz-pill tz-pill-neutral">{{ t }}</span>
        <span v-for="p in brand.protocols.slice(0, 3)" :key="p" class="tz-pill tz-pill-blue">{{ p }}</span>
      </div>
    </div>

    <!-- Right Actions Column -->
    <div class="tz-rank-actions">
      <a
        :href="fallbackHref"
        target="_blank"
        rel="noopener noreferrer nofollow"
        class="tz-btn tz-btn-sm"
        :class="brand.featured ? 'tz-btn-featured' : 'tz-btn-primary'"
        @click="handleAffiliateClick(brand, $event)"
      >
        <Shuffle v-if="hasRandomUrls" :size="14" />
        <span>官网直达</span>
        <ExternalLink :size="13" />
      </a>
      <a :href="`/brands/${brand.slug}/`" class="tz-btn tz-btn-soft tz-btn-sm">
        查看品牌档案
        <ArrowUpRight :size="14" />
      </a>
      <a href="/plans/" class="tz-btn tz-btn-secondary tz-btn-sm">
        套餐与计算
      </a>
    </div>
  </article>
</template>

<style scoped>
.tz-rank-card {
  display: grid;
  grid-template-columns: 102px minmax(0, 1fr) 156px;
  gap: 20px;
  padding: 20px;
  align-items: center;
}

.tz-rank-card.is-featured {
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.98) 0%, rgba(254, 243, 199, 0.42) 100%);
  border: 1.5px solid rgba(217, 119, 6, 0.38);
  box-shadow: 0 18px 46px rgba(217, 119, 6, 0.1), var(--shadow-soft);
}

.tz-rank-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px 10px;
  border-radius: 20px;
  background: linear-gradient(160deg, #ECECE7 0%, #E3E2DC 100%);
  color: var(--color-dark);
  text-align: center;
  min-height: 118px;
}

.tz-rank-left.is-top {
  background: linear-gradient(150deg, #1E1912 0%, #111110 62%, #3A270B 100%);
  color: #FCD34D;
  border: 1px solid rgba(245, 158, 11, 0.45);
  box-shadow: 0 12px 28px rgba(217, 119, 6, 0.22);
}

.tz-btn-featured {
  background: linear-gradient(135deg, #F59E0B 0%, #D97706 58%, #B45309 100%);
  color: #FFFFFF;
  box-shadow: 0 8px 22px rgba(217, 119, 6, 0.3);
}

.tz-btn-featured:hover {
  background: linear-gradient(135deg, #FBBF24 0%, #D97706 60%, #92400E 100%);
  transform: translateY(-1px);
  box-shadow: 0 12px 28px rgba(217, 119, 6, 0.38);
}

.tz-rank-num {
  font-size: 1.5rem;
  font-weight: 850;
  line-height: 1.1;
}

.tz-rank-score-wrap {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.tz-rank-score-label {
  font-size: 0.7rem;
  opacity: 0.72;
}

.tz-rank-score {
  font-size: 1.08rem;
  font-weight: 850;
  margin-top: 2px;
  letter-spacing: -0.02em;
}

.tz-score-unit {
  font-size: 0.65rem;
  font-weight: 600;
  opacity: 0.68;
  margin-left: 1px;
}

.tz-rank-head {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 12px;
}

.tz-rank-head-text {
  min-width: 0;
  flex: 1;
}

.tz-brand-avatar {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: var(--color-surface-soft);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  color: var(--color-dark);
  flex-shrink: 0;
  overflow: hidden;
  box-shadow: var(--shadow-xs);
}

.tz-brand-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.tz-rank-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.tz-rank-name {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--color-dark);
}

.tz-rank-en {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-muted);
}

.tz-coupon-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: 999px;
  background: var(--tag-yellow-bg);
  color: var(--tag-yellow-ink);
  font-size: 0.75rem;
  font-weight: 700;
}

.tz-rank-desc {
  margin: 6px 0 0;
  font-size: 0.865rem;
  color: var(--color-secondary);
  line-height: 1.6;
}

.tz-rank-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  padding: 11px 14px;
  border-radius: 16px;
  background: var(--color-bg);
  margin-bottom: 12px;
}

.tz-metric {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.tz-metric-label {
  font-size: 0.7rem;
  color: var(--color-muted);
}

.tz-metric-val {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--color-dark);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tz-rank-regions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}

.tz-regions-label {
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--color-muted);
}

.tz-regions-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tz-rank-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tz-rank-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tz-rank-actions .tz-btn {
  width: 100%;
}

@media (max-width: 900px) {
  .tz-rank-card {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .tz-rank-left {
    flex-direction: row;
    justify-content: space-between;
    min-height: auto;
    padding: 12px 16px;
  }
  .tz-rank-score-wrap {
    margin-top: 0;
    flex-direction: row;
    gap: 8px;
  }
  .tz-rank-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .tz-rank-actions {
    flex-direction: row;
    flex-wrap: wrap;
  }
  .tz-rank-actions .tz-btn {
    flex: 1;
    min-width: 120px;
  }
}
</style>
