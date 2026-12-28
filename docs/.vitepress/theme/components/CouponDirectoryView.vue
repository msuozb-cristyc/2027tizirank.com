<script setup lang="ts">
import { ref, computed } from 'vue'
import { Copy, Check, ExternalLink, Shuffle } from 'lucide-vue-next'
import { BRANDS } from '@data/brands'
import { COUPONS } from '@data/coupons'
import { pickAffiliateUrl, handleAffiliateClick } from '@/utils/affiliate'

const copiedId = ref<string | null>(null)
const brandMap = computed(() => new Map(BRANDS.map((b) => [b.id, b])))
const activeCoupons = computed(() => COUPONS.filter((c) => c.auditStatus === 'PUBLISHED'))

async function copyCode(id: string, code: string) {
  try {
    await navigator.clipboard.writeText(code)
    copiedId.value = id
    setTimeout(() => (copiedId.value = null), 1800)
  } catch {
    copiedId.value = null
  }
}
</script>

<template>
  <div class="tz-cp-grid">
    <article v-for="cp in activeCoupons" :key="cp.couponId" class="tz-cp-card jelly-panel">
      <div class="tz-cp-top">
        <div class="tz-cp-brand">
          <img
            v-if="brandMap.get(cp.brandId)?.logo"
            :src="brandMap.get(cp.brandId)?.logo"
            :alt="brandMap.get(cp.brandId)?.name"
            width="36"
            height="36"
          />
          <div>
            <strong>{{ brandMap.get(cp.brandId)?.name }}</strong>
            <div class="tz-cp-label">{{ cp.discountLabel }}</div>
          </div>
        </div>
        <span v-if="brandMap.get(cp.brandId)?.featured" class="tz-pill tz-pill-dark">主推</span>
      </div>

      <button type="button" class="tz-cp-code-box" @click="copyCode(cp.couponId, cp.code)">
        <span class="tz-cp-code">{{ cp.code }}</span>
        <span class="tz-cp-copy">
          <Check v-if="copiedId === cp.couponId" :size="14" />
          <Copy v-else :size="14" />
          {{ copiedId === cp.couponId ? '已复制' : '复制' }}
        </span>
      </button>

      <p class="tz-cp-scope">{{ cp.scope }}</p>

      <div class="tz-cp-foot" v-if="brandMap.get(cp.brandId)">
        <span class="tz-num">核验：{{ cp.lastVerified }}</span>
        <a
          :href="pickAffiliateUrl(brandMap.get(cp.brandId)!)"
          target="_blank"
          rel="noopener noreferrer nofollow"
          class="tz-btn tz-btn-primary tz-btn-sm"
          @click="handleAffiliateClick(brandMap.get(cp.brandId)!, $event)"
        >
          <Shuffle v-if="(brandMap.get(cp.brandId)?.promotionUrls?.length ?? 0) > 1" :size="13" />
          <span>前往使用</span>
          <ExternalLink :size="12" />
        </a>
      </div>
    </article>
  </div>
</template>

<style scoped>
.tz-cp-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin: 24px 0;
}

.tz-cp-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tz-cp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.tz-cp-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tz-cp-brand img {
  border-radius: 10px;
}

.tz-cp-label {
  font-size: 0.78rem;
  color: var(--color-muted);
}

.tz-cp-code-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  border-radius: 14px;
  background: var(--color-surface);
  box-shadow: var(--shadow-xs);
}

.tz-cp-code {
  font-family: var(--font-mono);
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--color-dark);
}

.tz-cp-copy {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--color-secondary);
}

.tz-cp-scope {
  margin: 0;
  font-size: 0.82rem;
  color: var(--color-secondary);
  line-height: 1.55;
  flex: 1;
}

.tz-cp-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.78rem;
  color: var(--color-muted);
}

@media (max-width: 680px) {
  .tz-cp-grid {
    grid-template-columns: 1fr;
  }
}
</style>
