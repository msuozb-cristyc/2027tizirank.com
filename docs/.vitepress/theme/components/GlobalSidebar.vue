<script setup lang="ts">
import { ref, computed } from 'vue'
import { Shuffle, ExternalLink, Copy, Check, ArrowUpRight, ArrowRight, Trophy } from 'lucide-vue-next'
import { BRANDS } from '@data/brands'
import { PLANS } from '@data/plans'
import { COUPONS } from '@data/coupons'
import { getBrandLowestMonthlyPrice, getPublishedBrands } from '@/utils/ranking'
import { pickAffiliateUrl, handleAffiliateClick } from '@/utils/affiliate'
import RegionFlag from './RegionFlag.vue'

const featuredBrand = computed(() => BRANDS.find((b) => b.featured))
const topFive = computed(() => getPublishedBrands(BRANDS).slice(0, 5))
const quickCoupons = computed(() => COUPONS.filter((c) => c.auditStatus === 'PUBLISHED').slice(0, 4))
const brandMap = computed(() => new Map(BRANDS.map((b) => [b.id, b])))
const copied = ref(false)
const copiedQuickId = ref<string | null>(null)

async function copyQuickCoupon(id: string, code: string) {
  try {
    await navigator.clipboard.writeText(code)
    copiedQuickId.value = id
    setTimeout(() => (copiedQuickId.value = null), 1600)
  } catch {
    copiedQuickId.value = null
  }
}

async function copyCode() {
  if (!featuredBrand.value?.couponCode) return
  try {
    await navigator.clipboard.writeText(featuredBrand.value.couponCode)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <aside class="tz-global-side" aria-label="全站主推与快捷榜单">
    <!-- 1. Independent Featured Promo Card (EdgeNova) -->
    <div v-if="featuredBrand" class="tz-side-promo jelly-dark-card">
      <div class="tz-sp-top">
        <span class="tz-sp-badge">2027 全站唯一主推</span>
        <span class="tz-sp-ad-tag">独立推荐位</span>
      </div>

      <div class="tz-sp-brand">
        <img
          v-if="featuredBrand.logo"
          :src="featuredBrand.logo"
          :alt="`${featuredBrand.name} Logo`"
          class="tz-sp-logo"
          width="44"
          height="44"
        />
        <div>
          <div class="tz-sp-name">{{ featuredBrand.name }}</div>
          <div class="tz-sp-en">{{ featuredBrand.englishName }} · 全线 IPLC 1x</div>
        </div>
      </div>

      <p class="tz-sp-desc">
        全节点 1x 透明倍率，不限设备数，兼容 ChatGPT / Claude / Gemini（避开香港）与流媒体，3 组官方入口防失联随机直达。
      </p>

      <div class="tz-sp-flags">
        <RegionFlag v-for="reg in featuredBrand.regions.slice(0, 5)" :key="reg" :region="reg" :dark="true" />
      </div>

      <button
        v-if="featuredBrand.couponCode"
        type="button"
        class="tz-sp-coupon"
        @click="copyCode"
      >
        <span>8折码：<strong>{{ featuredBrand.couponCode }}</strong></span>
        <Check v-if="copied" :size="13" />
        <Copy v-else :size="13" />
      </button>

      <div class="tz-sp-actions">
        <a
          :href="pickAffiliateUrl(featuredBrand)"
          target="_blank"
          rel="noopener noreferrer nofollow"
          class="tz-sp-btn-primary"
          @click="handleAffiliateClick(featuredBrand, $event)"
        >
          <Shuffle :size="14" />
          <span>官网直达</span>
          <ExternalLink :size="13" />
        </a>
        <a :href="`/brands/${featuredBrand.slug}/`" class="tz-sp-btn-ghost">
          深度档案
        </a>
      </div>
    </div>

    <!-- 2. Sitewide Independent TOP 5 Quick Ranking Board -->
    <div class="tz-side-card jelly-card">
      <div class="tz-side-card-head">
        <span class="tz-side-card-title">
          <Trophy :size="15" style="display:inline;vertical-align:-2px;margin-right:5px" />
          2027 TOP 5 独立榜单
        </span>
        <a href="/rankings/" class="tz-side-more">全部 <ArrowRight :size="12" /></a>
      </div>

      <div class="tz-mini-rank-list">
        <div v-for="(brand, idx) in topFive" :key="brand.id" class="tz-mini-rank-row">
          <span class="tz-mini-rank-idx tz-num" :class="{ 'is-top': idx === 0 }">{{ idx + 1 }}</span>
          <img
            v-if="brand.logo"
            :src="brand.logo"
            :alt="brand.name"
            class="tz-mini-rank-logo"
            width="30"
            height="30"
            loading="lazy"
          />
          <div class="tz-mini-rank-info">
            <a :href="`/brands/${brand.slug}/`" class="tz-mini-rank-name">{{ brand.name }}</a>
            <div class="tz-mini-rank-meta tz-num">
              {{ getBrandLowestMonthlyPrice(brand.id, PLANS) !== null ? `¥${getBrandLowestMonthlyPrice(brand.id, PLANS)}/月起` : brand.routes.join('/') }}
            </div>
          </div>
          <a
            :href="pickAffiliateUrl(brand)"
            target="_blank"
            rel="noopener noreferrer nofollow"
            class="tz-mini-go"
            @click="handleAffiliateClick(brand, $event)"
          >
            官网
            <ArrowUpRight :size="12" />
          </a>
        </div>
      </div>
    </div>

    <!-- 3. Quick Verified Coupons Widget -->
    <div class="tz-side-card jelly-card">
      <div class="tz-side-card-head">
        <span class="tz-side-card-title">热门核验优惠码</span>
        <a href="/coupons/" class="tz-side-more">全部 <ArrowRight :size="12" /></a>
      </div>
      <div class="tz-quick-coupons">
        <button
          v-for="cp in quickCoupons"
          :key="cp.couponId"
          type="button"
          class="tz-qc-row"
          @click="copyQuickCoupon(cp.couponId, cp.code)"
        >
          <span class="tz-qc-name">{{ brandMap.get(cp.brandId)?.name }}</span>
          <span class="tz-qc-code">
            <code>{{ cp.code }}</code>
            <Check v-if="copiedQuickId === cp.couponId" :size="12" />
            <Copy v-else :size="12" />
          </span>
        </button>
      </div>
    </div>

    <!-- 4. Quick Utility Links -->
    <div class="tz-side-card jelly-card">
      <div class="tz-side-card-head">
        <span class="tz-side-card-title">高频实用入口</span>
      </div>
      <div class="tz-side-tools">
        <a href="/compare/" class="tz-tool-row">
          <span>品牌同口径横向对比</span>
          <ArrowUpRight :size="14" />
        </a>
        <a href="/clients/" class="tz-tool-row">
          <span>全平台官方客户端下载</span>
          <ArrowUpRight :size="14" />
        </a>
        <a href="/ai/" class="tz-tool-row">
          <span>36 款 AI 工具官方导航</span>
          <ArrowUpRight :size="14" />
        </a>
        <a href="/plans/" class="tz-tool-row">
          <span>套餐价格与倍率计算器</span>
          <ArrowUpRight :size="14" />
        </a>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.tz-global-side {
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: sticky;
  top: calc(var(--header-height) + 18px);
}

/* Featured Promo Card */
.tz-side-promo {
  padding: 20px;
}

.tz-sp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 14px;
}

.tz-sp-badge {
  padding: 3px 11px;
  border-radius: 999px;
  background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
  color: #FFFFFF;
  font-size: 0.72rem;
  font-weight: 800;
  box-shadow: 0 4px 12px rgba(245, 158, 11, 0.32);
}

.tz-sp-ad-tag {
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.56);
}

.tz-sp-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.tz-sp-logo {
  width: 44px;
  height: 44px;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.08);
  flex-shrink: 0;
}

.tz-sp-name {
  font-size: 1.12rem;
  font-weight: 800;
  color: #FFFFFF;
  line-height: 1.2;
}

.tz-sp-en {
  font-size: 0.74rem;
  color: rgba(255, 255, 255, 0.62);
  margin-top: 2px;
}

.tz-sp-desc {
  margin: 0 0 12px;
  font-size: 0.81rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
}

.tz-sp-flags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 12px;
}

.tz-sp-coupon {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 12px;
  border-radius: 12px;
  background: rgba(248, 241, 225, 0.14);
  color: #F3DFB4;
  font-size: 0.79rem;
  margin-bottom: 12px;
}

.tz-sp-actions {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px;
}

.tz-sp-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 38px;
  padding: 0 14px;
  border-radius: 999px;
  background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
  color: #FFFFFF;
  font-size: 0.82rem;
  font-weight: 800;
  box-shadow: 0 6px 18px rgba(245, 158, 11, 0.34);
}

.tz-sp-btn-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 38px;
  padding: 0 13px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  color: #FFFFFF;
  font-size: 0.8rem;
  font-weight: 650;
}

/* TOP 5 Mini Ranking Card */
.tz-side-card {
  padding: 18px 20px;
}

.tz-side-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 14px;
}

.tz-side-card-title {
  font-size: 0.92rem;
  font-weight: 800;
  color: var(--color-dark);
}

.tz-side-more {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--color-muted);
}

.tz-side-more:hover {
  color: var(--color-dark);
}

.tz-mini-rank-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tz-mini-rank-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 14px;
  background: var(--color-bg);
  transition: background-color var(--duration-fast) ease;
}

.tz-mini-rank-row:hover {
  background: var(--color-surface-soft);
}

.tz-mini-rank-idx {
  width: 22px;
  height: 22px;
  border-radius: 8px;
  background: var(--color-surface-soft);
  color: var(--color-secondary);
  font-size: 0.76rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tz-mini-rank-idx.is-top {
  background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
  color: #FFFFFF;
}

.tz-mini-rank-logo {
  width: 30px;
  height: 30px;
  border-radius: 9px;
  flex-shrink: 0;
  object-fit: cover;
}

.tz-mini-rank-info {
  min-width: 0;
  flex: 1;
}

.tz-mini-rank-name {
  display: block;
  font-size: 0.85rem;
  font-weight: 750;
  color: var(--color-dark);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tz-mini-rank-meta {
  font-size: 0.72rem;
  color: var(--color-muted);
}

.tz-mini-go {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 4px 9px;
  border-radius: 999px;
  background: var(--color-surface);
  color: var(--color-dark);
  font-size: 0.74rem;
  font-weight: 700;
  box-shadow: var(--shadow-xs);
  flex-shrink: 0;
}

.tz-mini-go:hover {
  background: var(--color-dark);
  color: #FFFFFF;
}

/* Quick Coupons */
.tz-quick-coupons {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.tz-qc-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-radius: 12px;
  background: var(--color-bg);
  font-size: 0.82rem;
  transition: background-color var(--duration-fast) ease;
}

.tz-qc-row:hover {
  background: var(--color-surface-soft);
}

.tz-qc-name {
  font-weight: 700;
  color: var(--color-dark);
}

.tz-qc-code {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--tag-yellow-bg);
  color: var(--tag-yellow-ink);
  font-weight: 700;
  font-size: 0.76rem;
}

/* Quick Tools */
.tz-side-tools {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tz-tool-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 13px;
  border-radius: 13px;
  background: var(--color-bg);
  font-size: 0.83rem;
  font-weight: 600;
  color: var(--color-primary);
  transition: background-color var(--duration-fast) ease, transform var(--duration-fast) var(--ease-jelly);
}

.tz-tool-row:hover {
  background: var(--color-surface-soft);
  transform: translateX(2px);
}

@media (max-width: 1080px) {
  .tz-global-side {
    position: static;
  }
}
</style>
