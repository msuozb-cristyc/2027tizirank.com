<script setup lang="ts">
import { ref, computed } from 'vue'
import { Shuffle, ExternalLink, Copy, Check, ArrowRight, ShieldCheck } from 'lucide-vue-next'
import { BRANDS } from '@data/brands'
import { computeNormalizedScore } from '@/utils/ranking'
import { pickAffiliateUrl, handleAffiliateClick } from '@/utils/affiliate'
import RegionFlag from './RegionFlag.vue'

const featuredBrand = computed(() => BRANDS.find((b) => b.featured))
const featuredScore = computed(() =>
  featuredBrand.value ? computeNormalizedScore(featuredBrand.value.dimensions).score : null
)
const copiedCode = ref<string | null>(null)

async function copyCode(code: string) {
  try {
    await navigator.clipboard.writeText(code)
    copiedCode.value = code
    setTimeout(() => {
      if (copiedCode.value === code) copiedCode.value = null
    }, 1800)
  } catch {
    copiedCode.value = null
  }
}
</script>

<template>
  <div v-if="featuredBrand" class="tz-featured-banner jelly-dark-card">
    <div class="tz-fb-top">
      <div class="tz-fb-brand">
        <img
          v-if="featuredBrand.logo"
          :src="featuredBrand.logo"
          :alt="`${featuredBrand.name} Logo`"
          class="tz-fb-logo"
          width="52"
          height="52"
        />
        <div>
          <div class="tz-fb-badges">
            <span class="tz-fb-tag-light">★ 2027 全站唯一主推</span>
            <span v-if="featuredScore !== null" class="tz-fb-tag-score tz-num">综合评分 {{ featuredScore.toFixed(1) }} / 100</span>
            <span class="tz-fb-tag-ghost">3 入口随机分流防失联</span>
          </div>
          <h3 class="tz-fb-name">
            {{ featuredBrand.name }}
            <span class="tz-fb-en">{{ featuredBrand.englishName }}</span>
          </h3>
        </div>
      </div>

      <div class="tz-fb-actions">
        <a
          :href="pickAffiliateUrl(featuredBrand)"
          target="_blank"
          rel="noopener noreferrer nofollow"
          class="tz-fb-primary-btn"
          @click="handleAffiliateClick(featuredBrand, $event)"
        >
          <Shuffle :size="15" />
          <span>官网直达（随机防失联入口）</span>
          <ExternalLink :size="14" />
        </a>
        <a :href="`/brands/${featuredBrand.slug}/`" class="tz-fb-secondary-btn">
          完整品牌档案
          <ArrowRight :size="14" />
        </a>
      </div>
    </div>

    <p class="tz-fb-desc">{{ featuredBrand.description }}</p>

    <div class="tz-fb-regions" v-if="featuredBrand.regions.length">
      <RegionFlag v-for="reg in featuredBrand.regions" :key="reg" :region="reg" :dark="true" />
    </div>

    <div class="tz-fb-bottom">
      <div class="tz-fb-highlights">
        <span v-for="h in featuredBrand.highlights" :key="h" class="tz-fb-chip">
          <ShieldCheck :size="13" />
          {{ h }}
        </span>
      </div>

      <div class="tz-fb-coupons">
        <button
          v-if="featuredBrand.couponCode"
          type="button"
          class="tz-fb-coupon"
          @click="copyCode(featuredBrand.couponCode)"
        >
          <span>年付/不限时8折码：<strong>{{ featuredBrand.couponCode }}</strong></span>
          <Check v-if="copiedCode === featuredBrand.couponCode" :size="14" />
          <Copy v-else :size="14" />
        </button>
        <button
          type="button"
          class="tz-fb-coupon"
          @click="copyCode('by668')"
        >
          <span>极界标准8折码：<strong>by668</strong></span>
          <Check v-if="copiedCode === 'by668'" :size="14" />
          <Copy v-else :size="14" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tz-featured-banner {
  padding: 28px 30px;
  margin-bottom: 20px;
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(420px 240px at 92% 8%, rgba(212, 175, 106, 0.22), transparent 68%),
    radial-gradient(360px 220px at 10% 100%, rgba(255, 255, 255, 0.08), transparent 65%),
    linear-gradient(145deg, #1E1E1C 0%, #111110 56%, #1C1A16 100%);
}

.tz-fb-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.tz-fb-brand {
  display: flex;
  align-items: center;
  gap: 16px;
}

.tz-fb-logo {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.08);
  padding: 2px;
}

.tz-fb-badges {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}

.tz-fb-tag-light {
  padding: 3px 11px;
  border-radius: 999px;
  background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
  color: #FFFFFF;
  font-size: 0.72rem;
  font-weight: 800;
}

.tz-fb-tag-score {
  padding: 3px 11px;
  border-radius: 999px;
  background: rgba(252, 211, 77, 0.16);
  border: 1px solid rgba(252, 211, 77, 0.45);
  color: #FCD34D;
  font-size: 0.72rem;
  font-weight: 800;
}

.tz-fb-coupons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tz-fb-tag-ghost {
  padding: 3px 11px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.88);
  font-size: 0.72rem;
  font-weight: 600;
}

.tz-fb-name {
  margin: 0;
  font-size: 1.45rem;
  font-weight: 800;
  color: #FFFFFF;
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.tz-fb-en {
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.56);
}

.tz-fb-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.tz-fb-primary-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 22px;
  border-radius: 999px;
  background: #FFFFFF;
  color: #111111;
  font-size: 0.9rem;
  font-weight: 800;
  transition: transform var(--duration-fast) var(--ease-jelly);
}

.tz-fb-primary-btn:hover {
  transform: translateY(-1px);
}

.tz-fb-secondary-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  color: #FFFFFF;
  font-size: 0.875rem;
  font-weight: 650;
}

.tz-fb-desc {
  margin: 18px 0 14px;
  font-size: 0.9375rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.82);
}

.tz-fb-regions {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-bottom: 16px;
}

.tz-fb-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}

.tz-fb-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tz-fb-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.09);
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.78rem;
  font-weight: 600;
}

.tz-fb-coupon {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  background: rgba(254, 252, 232, 0.15);
  color: #FEF08A;
  font-size: 0.82rem;
}

@media (max-width: 640px) {
  .tz-featured-banner {
    padding: 22px 18px;
  }
}
</style>
