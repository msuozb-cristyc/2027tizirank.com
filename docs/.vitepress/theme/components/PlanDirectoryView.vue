<script setup lang="ts">
import { ref, computed } from 'vue'
import { ExternalLink, Shuffle } from 'lucide-vue-next'
import { BRANDS } from '@data/brands'
import { PLANS } from '@data/plans'
import { computeMonthlyEquivalent, computeCostPer100GB, formatBillingCycle, formatCurrencySymbol } from '@/utils/ranking'
import { pickAffiliateUrl, handleAffiliateClick } from '@/utils/affiliate'
import type { BillingCycle } from '@/types'

const cycleFilter = ref<BillingCycle | 'all'>('all')

const brandMap = computed(() => new Map(BRANDS.map((b) => [b.id, b])))

const filteredPlans = computed(() =>
  PLANS.filter((p) => p.auditStatus === 'PUBLISHED').filter((p) =>
    cycleFilter.value === 'all' ? true : p.billingCycle === cycleFilter.value
  )
)
</script>

<template>
  <div class="tz-pd">
    <div class="tz-pd-tabs">
      <button type="button" class="tz-pd-tab" :class="{ 'is-active': cycleFilter === 'all' }" @click="cycleFilter = 'all'">全部周期</button>
      <button type="button" class="tz-pd-tab" :class="{ 'is-active': cycleFilter === 'monthly' }" @click="cycleFilter = 'monthly'">月付套餐</button>
      <button type="button" class="tz-pd-tab" :class="{ 'is-active': cycleFilter === 'yearly' }" @click="cycleFilter = 'yearly'">年付套餐</button>
    </div>

    <div class="tz-pd-grid">
      <article v-for="plan in filteredPlans" :key="plan.planId" class="tz-pd-card jelly-panel">
        <div class="tz-pd-head">
          <div class="tz-pd-brand">
            <img
              v-if="brandMap.get(plan.brandId)?.logo"
              :src="brandMap.get(plan.brandId)?.logo"
              :alt="brandMap.get(plan.brandId)?.name"
              width="34"
              height="34"
            />
            <div>
              <strong>{{ brandMap.get(plan.brandId)?.name }}</strong>
              <div class="tz-pd-plan-name">{{ plan.planName }}</div>
            </div>
          </div>
          <span class="tz-pill tz-pill-neutral">{{ formatBillingCycle(plan.billingCycle) }}</span>
        </div>

        <div class="tz-pd-price tz-num">
          {{ formatCurrencySymbol(plan.currency) }}{{ plan.price }}
          <span v-if="plan.billingCycle === 'yearly' && computeMonthlyEquivalent(plan) !== null" class="tz-pd-eq">
            折合 ¥{{ computeMonthlyEquivalent(plan) }}/月
          </span>
        </div>

        <div class="tz-pd-meta">
          <span v-if="plan.trafficGB">标称流量：{{ plan.trafficGB }} GB</span>
          <span v-if="computeCostPer100GB(plan) !== null">每 100GB 约 ¥{{ computeCostPer100GB(plan) }}</span>
          <span v-if="plan.multiplier">倍率：{{ plan.multiplier }}</span>
          <span v-if="plan.couponCode">参考码：{{ plan.couponCode }}</span>
        </div>

        <div class="tz-pd-actions" v-if="brandMap.get(plan.brandId)">
          <a
            :href="pickAffiliateUrl(brandMap.get(plan.brandId)!)"
            target="_blank"
            rel="noopener noreferrer nofollow"
            class="tz-btn tz-btn-primary tz-btn-sm"
            @click="handleAffiliateClick(brandMap.get(plan.brandId)!, $event)"
          >
            <Shuffle v-if="(brandMap.get(plan.brandId)?.promotionUrls?.length ?? 0) > 1" :size="13" />
            <span>官网核实</span>
            <ExternalLink :size="12" />
          </a>
          <a :href="`/brands/${brandMap.get(plan.brandId)?.slug}/`" class="tz-btn tz-btn-secondary tz-btn-sm">品牌档案</a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.tz-pd {
  margin: 24px 0;
}

.tz-pd-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.tz-pd-tab {
  height: 36px;
  padding: 0 16px;
  border-radius: 999px;
  background: var(--color-surface-soft);
  color: var(--color-secondary);
  font-size: 0.85rem;
  font-weight: 650;
}

.tz-pd-tab.is-active {
  background: var(--color-dark);
  color: #FFFFFF;
}

.tz-pd-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.tz-pd-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tz-pd-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.tz-pd-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tz-pd-brand img {
  border-radius: 10px;
}

.tz-pd-plan-name {
  font-size: 0.78rem;
  color: var(--color-muted);
}

.tz-pd-price {
  font-size: 1.45rem;
  font-weight: 850;
  color: var(--color-dark);
}

.tz-pd-eq {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-muted);
  margin-left: 6px;
}

.tz-pd-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.82rem;
  color: var(--color-secondary);
  flex: 1;
}

.tz-pd-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

@media (max-width: 960px) {
  .tz-pd-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .tz-pd-grid {
    grid-template-columns: 1fr;
  }
}
</style>
