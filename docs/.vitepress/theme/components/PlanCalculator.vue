<script setup lang="ts">
import { ref, computed } from 'vue'
import { Calculator } from 'lucide-vue-next'
import type { BillingCycle } from '@/types'

const price = ref<number>(180)
const billingCycle = ref<BillingCycle>('yearly')
const trafficGB = ref<number>(200)
const multiplier = ref<number>(1)

const cycleDivisor: Record<BillingCycle, number | null> = {
  monthly: 1,
  quarterly: 3,
  semiannual: 6,
  yearly: 12,
  onetime: null,
  pay_as_you_go: null
}

const monthlyEquivalent = computed(() => {
  const div = cycleDivisor[billingCycle.value]
  if (!div || price.value <= 0) return null
  return Math.round((price.value / div) * 100) / 100
})

const effectiveTraffic = computed(() => {
  if (!trafficGB.value || trafficGB.value <= 0 || !multiplier.value || multiplier.value <= 0) return null
  return Math.round((trafficGB.value / multiplier.value) * 10) / 10
})

const costPer100GB = computed(() => {
  if (!effectiveTraffic.value || effectiveTraffic.value <= 0 || price.value <= 0) return null
  const base = monthlyEquivalent.value ?? price.value
  return Math.round((base / (effectiveTraffic.value / 100)) * 100) / 100
})
</script>

<template>
  <div class="tz-calc jelly-card">
    <div class="tz-calc-head">
      <div class="tz-calc-icon"><Calculator :size="18" /></div>
      <div>
        <h3 class="tz-calc-title">月均价格与真实流量成本计算器</h3>
        <p class="tz-calc-sub">自动换算不同付费周期与节点倍率，避免跨周期误比</p>
      </div>
    </div>

    <div class="tz-calc-grid">
      <label class="tz-field">
        <span class="tz-field-label">实付价格 (CNY)</span>
        <input v-model.number="price" type="number" min="1" step="1" class="tz-input tz-num" />
      </label>

      <label class="tz-field">
        <span class="tz-field-label">付费周期</span>
        <select v-model="billingCycle" class="tz-input">
          <option value="monthly">月付 (1个月)</option>
          <option value="quarterly">季付 (3个月)</option>
          <option value="semiannual">半年付 (6个月)</option>
          <option value="yearly">年付 (12个月)</option>
          <option value="onetime">不限时流量包</option>
        </select>
      </label>

      <label class="tz-field">
        <span class="tz-field-label">标称流量 (GB)</span>
        <input v-model.number="trafficGB" type="number" min="1" step="10" class="tz-input tz-num" />
      </label>

      <label class="tz-field">
        <span class="tz-field-label">常用节点倍率</span>
        <select v-model.number="multiplier" class="tz-input tz-num">
          <option :value="0.5">0.5x 低倍率</option>
          <option :value="1">1x 标准倍率</option>
          <option :value="1.5">1.5x 倍率</option>
          <option :value="2">2x 高倍率</option>
          <option :value="3">3x 专线高倍率</option>
        </select>
      </label>
    </div>

    <div class="tz-calc-results">
      <div class="tz-calc-stat">
        <span class="tz-calc-stat-label">折算月均成本</span>
        <strong class="tz-calc-stat-val tz-num">
          {{ monthlyEquivalent !== null ? `¥${monthlyEquivalent.toFixed(2)} / 月` : '不限时（按总量计）' }}
        </strong>
      </div>
      <div class="tz-calc-stat">
        <span class="tz-calc-stat-label">倍率折算实际可用流量</span>
        <strong class="tz-calc-stat-val tz-num">
          {{ effectiveTraffic !== null ? `${effectiveTraffic} GB` : '—' }}
        </strong>
      </div>
      <div class="tz-calc-stat">
        <span class="tz-calc-stat-label">每 100GB 真实单价</span>
        <strong class="tz-calc-stat-val tz-num">
          {{ costPer100GB !== null ? `¥${costPer100GB.toFixed(2)}` : '—' }}
        </strong>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tz-calc {
  padding: 26px;
}

.tz-calc-head {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
}

.tz-calc-icon {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: var(--color-dark);
  color: #FFFFFF;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tz-calc-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 750;
  color: var(--color-dark);
}

.tz-calc-sub {
  margin: 3px 0 0;
  font-size: 0.82rem;
  color: var(--color-muted);
}

.tz-calc-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 20px;
}

.tz-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.tz-field-label {
  font-size: 0.78rem;
  font-weight: 650;
  color: var(--color-secondary);
}

.tz-input {
  height: 42px;
  padding: 0 14px;
  border-radius: 14px;
  border: none;
  background: var(--color-bg);
  color: var(--color-dark);
  font-size: 0.925rem;
  font-weight: 600;
  outline: none;
}

.tz-input:focus {
  background: var(--color-surface-soft);
}

.tz-calc-results {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  padding: 18px;
  border-radius: 20px;
  background: var(--color-bg);
}

.tz-calc-stat {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.tz-calc-stat-label {
  font-size: 0.76rem;
  color: var(--color-muted);
}

.tz-calc-stat-val {
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--color-dark);
}

@media (max-width: 820px) {
  .tz-calc-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .tz-calc-results {
    grid-template-columns: 1fr;
  }
}
</style>
