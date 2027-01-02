<script setup lang="ts">
import { ref, computed } from 'vue'
import { ExternalLink, Shuffle, Copy, Check, ShieldCheck, AlertCircle, Layers, Globe, Cpu, Laptop } from 'lucide-vue-next'
import { BRANDS } from '@data/brands'
import { PLANS } from '@data/plans'
import {
  computeNormalizedScore,
  computeMonthlyEquivalent,
  computeCostPer100GB,
  formatBillingCycle,
  formatCurrencySymbol
} from '@/utils/ranking'
import { pickAffiliateUrl, handleAffiliateClick } from '@/utils/affiliate'
import RegionFlag from './RegionFlag.vue'
import RadarChart from './RadarChart.vue'

const props = defineProps<{
  slug: string
}>()

const copied = ref(false)
const brand = computed(() => BRANDS.find((b) => b.slug === props.slug))
const brandIndex = computed(() => BRANDS.findIndex((b) => b.slug === props.slug) + 1)
const scoreInfo = computed(() => computeNormalizedScore(brand.value?.dimensions ?? []))
const brandPlans = computed(() => PLANS.filter((p) => p.brandId === brand.value?.id && p.auditStatus === 'PUBLISHED'))
const hasRandomUrls = computed(() => (brand.value?.promotionUrls?.length ?? 0) > 1)

async function copyCoupon() {
  if (!brand.value?.couponCode) return
  try {
    await navigator.clipboard.writeText(brand.value.couponCode)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div v-if="brand" class="tz-bp">
    <!-- Top Brand Summary Card -->
    <div class="tz-bp-hero jelly-panel">
      <div class="tz-bp-head">
        <img v-if="brand.logo" :src="brand.logo" :alt="`${brand.name} Logo`" class="tz-bp-logo" width="64" height="64" />
        <div>
          <div class="tz-bp-badges">
            <span v-if="brand.featured" class="tz-pill tz-pill-featured">★ 2027 全站唯一主推</span>
            <span class="tz-pill tz-pill-green">{{ brand.status === 'monitoring' ? '持续观察收录' : '已核验收录' }}</span>
            <span v-if="hasRandomUrls" class="tz-pill tz-pill-blue">3 入口防失联随机跳转</span>
          </div>
          <div class="tz-bp-title-line">
            <span class="tz-bp-name">{{ brand.name }}</span>
            <span v-if="brand.englishName" class="tz-bp-en">{{ brand.englishName }}</span>
          </div>
        </div>
      </div>

      <p class="tz-bp-desc">{{ brand.description }}</p>

      <div v-if="brand.highlights?.length" class="tz-bp-highlights">
        <span v-for="h in brand.highlights" :key="h" class="tz-pill tz-pill-neutral">{{ h }}</span>
      </div>

      <div class="tz-bp-actions">
        <a
          :href="pickAffiliateUrl(brand)"
          target="_blank"
          rel="noopener noreferrer nofollow"
          class="tz-btn tz-btn-primary"
          @click="handleAffiliateClick(brand, $event)"
        >
          <Shuffle v-if="hasRandomUrls" :size="16" />
          <span>官网直达</span>
          <ExternalLink :size="15" />
        </a>

        <button v-if="brand.couponCode" type="button" class="tz-btn tz-btn-secondary" @click="copyCoupon">
          <span>一键复制优惠码：{{ brand.couponCode }}</span>
          <Check v-if="copied" :size="15" />
          <Copy v-else :size="15" />
        </button>

        <a href="/compare/" class="tz-btn tz-btn-soft">加入横向对比</a>
      </div>
    </div>

    <!-- Six-Dimension Rating & Radar Panel -->
    <section v-if="scoreInfo.score !== null" class="tz-bp-score-panel jelly-panel">
      <div class="tz-bp-score-left">
        <div class="tz-bp-score-header">
          <div>
            <span class="tz-pill tz-pill-dark">六维综合评分</span>
            <h2>综合评定与维度雷达</h2>
          </div>
          <div class="tz-bp-total-badge" :class="{ 'is-featured': brand.featured }">
            <span class="tz-bp-total-rank tz-num">TOP #{{ brandIndex }}</span>
            <strong class="tz-bp-total-num tz-num">{{ scoreInfo.score.toFixed(1) }}</strong>
            <span class="tz-bp-total-max">/ 100 分</span>
          </div>
        </div>

        <div class="tz-bp-dim-list">
          <div v-for="dim in scoreInfo.validDimensions" :key="dim.key" class="tz-bp-dim-item">
            <div class="tz-bp-dim-top">
              <span class="tz-bp-dim-label">{{ dim.label }} <small>权重 {{ Math.round(dim.weight * 100) }}%</small></span>
              <strong class="tz-bp-dim-val tz-num">{{ dim.score }} / 100</strong>
            </div>
            <div class="tz-bp-dim-bar">
              <div
                class="tz-bp-dim-fill"
                :class="{ 'is-featured': brand.featured }"
                :style="{ width: `${dim.score}%` }"
              ></div>
            </div>
          </div>
        </div>

        <p class="tz-bp-score-footnote">
          评定口径：依据 {{ brand.lastUpdated }} 品牌架构规格、套餐周期与性价比、1× 倍率透明性、地区覆盖及客户端生态加权归一化得出（非单次测速跑分）。
        </p>
      </div>

      <div class="tz-bp-score-right">
        <RadarChart :dimensions="brand.dimensions" :size="260" />
      </div>
    </section>

    <!-- Key Specs Matrix -->
    <div class="tz-bp-specs">
      <div class="tz-bp-spec">
        <span class="tz-bp-spec-label"><Layers :size="14" /> 线路传输架构</span>
        <strong>{{ brand.routes.join(' / ') }}</strong>
      </div>
      <div class="tz-bp-spec">
        <span class="tz-bp-spec-label"><Cpu :size="14" /> 支持代理协议</span>
        <strong>{{ brand.protocols.join(' · ') }}</strong>
      </div>
      <div class="tz-bp-spec">
        <span class="tz-bp-spec-label"><Laptop :size="14" /> 兼容客户端平台</span>
        <strong>{{ brand.clients.join(' · ') }}</strong>
      </div>
      <div class="tz-bp-spec">
        <span class="tz-bp-spec-label"><Globe :size="14" /> 常用覆盖地区</span>
        <div class="tz-bp-flags">
          <RegionFlag v-for="reg in brand.regions" :key="reg" :region="reg" />
        </div>
      </div>
    </div>

    <!-- Reference Plans Matrix -->
    <div v-if="brandPlans.length" class="tz-bp-block">
      <h2>参考套餐价格与成本核算</h2>
      <p class="tz-bp-note">
        以下套餐档位核验日期为 {{ brand.lastUpdated }}，系统已自动换算折合月均价与每 100GB 单价（最终实时定价与限时折扣请以 {{ brand.name }} 官网结账页为准）。
      </p>
      <div class="tz-bp-plans">
        <div v-for="plan in brandPlans" :key="plan.planId" class="tz-bp-plan-card jelly-panel">
          <div class="tz-bp-plan-top">
            <span class="tz-pill tz-pill-dark">{{ formatBillingCycle(plan.billingCycle) }}</span>
            <strong>{{ plan.planName }}</strong>
          </div>
          <div class="tz-bp-plan-price tz-num">
            {{ formatCurrencySymbol(plan.currency) }}{{ plan.price }}
            <span v-if="computeMonthlyEquivalent(plan) !== null && plan.billingCycle !== 'monthly'" class="tz-bp-plan-eq">
              折合 ¥{{ computeMonthlyEquivalent(plan) }}/月
            </span>
          </div>
          <ul class="tz-bp-plan-list">
            <li v-if="plan.trafficGB">标称流量：<strong>{{ plan.trafficGB }} GB</strong></li>
            <li v-if="computeCostPer100GB(plan) !== null">每 100GB 折算单价：<strong>约 ¥{{ computeCostPer100GB(plan) }}</strong></li>
            <li>周期与重置：{{ plan.resetRule }}</li>
            <li v-if="plan.multiplier">倍率规则：{{ plan.multiplier }}</li>
            <li v-if="plan.couponCode">参考优惠码：<code>{{ plan.couponCode }}</code></li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Pros & Cons -->
    <div v-if="brand.pros?.length || brand.cons?.length" class="tz-bp-two-col">
      <div class="tz-bp-col jelly-panel">
        <h3><ShieldCheck :size="16" style="display:inline;vertical-align:-3px;margin-right:6px" />核心优势分析</h3>
        <ul>
          <li v-for="p in brand.pros" :key="p">{{ p }}</li>
        </ul>
      </div>
      <div class="tz-bp-col jelly-panel">
        <h3><AlertCircle :size="16" style="display:inline;vertical-align:-3px;margin-right:6px" />潜在不足与注意点</h3>
        <ul>
          <li v-for="c in brand.cons" :key="c">{{ c }}</li>
        </ul>
      </div>
    </div>

    <!-- Audience -->
    <div v-if="brand.suitableFor?.length || brand.notSuitableFor?.length" class="tz-bp-two-col">
      <div class="tz-bp-col jelly-panel">
        <h3>明确适用人群</h3>
        <ul>
          <li v-for="s in brand.suitableFor" :key="s">{{ s }}</li>
        </ul>
      </div>
      <div class="tz-bp-col jelly-panel">
        <h3>不建议选购场景</h3>
        <ul>
          <li v-for="ns in brand.notSuitableFor" :key="ns">{{ ns }}</li>
        </ul>
      </div>
    </div>

    <!-- Disclosure -->
    <div class="tz-bp-disclosure">
      <strong>资料核验与风险提示：</strong>
      {{ brand.disclosure || '本品牌资料基于官方公开公示与登记入口整理，不包含未经连续实测的臆测跑分。初次体验强烈建议优先通过月付档位在本地电信/联通/移动宽带晚高峰（20:00–23:30）亲自验证后再决定是否长期续费。' }}
    </div>
  </div>
</template>

<style scoped>
.tz-bp {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 32px;
}

.tz-bp-hero {
  padding: 28px;
}

.tz-bp-head {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 14px;
}

.tz-bp-logo {
  width: 64px;
  height: 64px;
  border-radius: 18px;
  box-shadow: var(--shadow-xs);
  object-fit: cover;
}

.tz-bp-badges {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}

.tz-bp-title-line {
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}

.tz-bp-name {
  font-size: 1.55rem;
  font-weight: 850;
  color: var(--color-dark);
}

.tz-bp-en {
  font-size: 0.95rem;
  color: var(--color-muted);
  font-weight: 600;
}

.tz-bp-desc {
  margin: 0 0 16px;
  font-size: 0.98rem;
  line-height: 1.78;
  color: var(--color-secondary);
}

.tz-bp-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.tz-bp-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.tz-bp-score-panel {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(240px, 0.85fr);
  gap: 24px;
  padding: 24px 28px;
  align-items: center;
}

.tz-bp-score-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.tz-bp-score-header h2 {
  margin: 8px 0 0 !important;
  font-size: 1.25rem;
}

.tz-bp-total-badge {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 18px;
  background: var(--color-dark);
  color: #FFFFFF;
}

.tz-bp-total-badge.is-featured {
  background: linear-gradient(135deg, #1E1912 0%, #3A270B 100%);
  color: #FCD34D;
  border: 1px solid rgba(245, 158, 11, 0.45);
}

.tz-bp-total-rank {
  font-size: 0.75rem;
  font-weight: 700;
  opacity: 0.8;
}

.tz-bp-total-num {
  font-size: 1.75rem;
  font-weight: 900;
  line-height: 1;
}

.tz-bp-total-max {
  font-size: 0.78rem;
  opacity: 0.78;
}

.tz-bp-dim-list {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.tz-bp-dim-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.84rem;
  margin-bottom: 5px;
}

.tz-bp-dim-label {
  color: var(--color-dark);
  font-weight: 650;
}

.tz-bp-dim-label small {
  color: var(--color-muted);
  font-weight: 500;
  margin-left: 4px;
}

.tz-bp-dim-val {
  font-size: 0.84rem;
  color: var(--color-dark);
}

.tz-bp-dim-bar {
  height: 8px;
  border-radius: 999px;
  background: var(--color-surface-soft);
  overflow: hidden;
}

.tz-bp-dim-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #3A3A38 0%, #111110 100%);
}

.tz-bp-dim-fill.is-featured {
  background: linear-gradient(90deg, #F59E0B 0%, #D97706 100%);
}

.tz-bp-score-footnote {
  margin: 14px 0 0 !important;
  font-size: 0.76rem;
  color: var(--color-muted);
  line-height: 1.6;
}

.tz-bp-score-right {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px;
  border-radius: 20px;
  background: var(--color-bg);
}

@media (max-width: 820px) {
  .tz-bp-score-panel {
    grid-template-columns: 1fr;
    padding: 20px;
  }
}

.tz-bp-specs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.tz-bp-spec {
  padding: 16px 20px;
  border-radius: 18px;
  background: var(--color-bg);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tz-bp-spec-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  color: var(--color-muted);
}

.tz-bp-flags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
}

.tz-bp-note {
  font-size: 0.875rem;
  color: var(--color-muted);
}

.tz-bp-plans {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.tz-bp-plan-card {
  padding: 20px;
}

.tz-bp-plan-top {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.tz-bp-plan-price {
  font-size: 1.5rem;
  font-weight: 850;
  color: var(--color-dark);
  margin-bottom: 10px;
}

.tz-bp-plan-eq {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-muted);
  margin-left: 6px;
}

.tz-bp-plan-list {
  margin: 0;
  padding-left: 18px;
  font-size: 0.88rem;
  line-height: 1.7;
}

.tz-bp-two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.tz-bp-col {
  padding: 20px 22px;
}

.tz-bp-col h3 {
  margin-top: 0;
}

.tz-bp-disclosure {
  padding: 16px 20px;
  border-radius: 18px;
  background: var(--tag-yellow-bg);
  color: var(--tag-yellow-ink);
  font-size: 0.875rem;
  line-height: 1.65;
}

@media (max-width: 720px) {
  .tz-bp-specs,
  .tz-bp-plans,
  .tz-bp-two-col {
    grid-template-columns: 1fr;
  }
}
</style>
