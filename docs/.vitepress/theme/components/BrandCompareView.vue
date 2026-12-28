<script setup lang="ts">
import { ref, computed } from 'vue'
import { ExternalLink, Shuffle } from 'lucide-vue-next'
import { BRANDS } from '@data/brands'
import { PLANS } from '@data/plans'
import { getBrandLowestMonthlyPrice, getPublishedBrands } from '@/utils/ranking'
import { pickAffiliateUrl, handleAffiliateClick } from '@/utils/affiliate'

const allBrands = computed(() => getPublishedBrands(BRANDS))
const selectedSlugs = ref<string[]>(['edgenova', 'jilianyun', 'guangnianti'])

const selectedBrands = computed(() =>
  selectedSlugs.value
    .map((s) => allBrands.value.find((b) => b.slug === s))
    .filter((b): b is NonNullable<typeof b> => Boolean(b))
)

function toggleBrand(slug: string) {
  if (selectedSlugs.value.includes(slug)) {
    if (selectedSlugs.value.length <= 2) return
    selectedSlugs.value = selectedSlugs.value.filter((s) => s !== slug)
  } else {
    if (selectedSlugs.value.length >= 4) {
      selectedSlugs.value = [...selectedSlugs.value.slice(1), slug]
    } else {
      selectedSlugs.value = [...selectedSlugs.value, slug]
    }
  }
}
</script>

<template>
  <div class="tz-cmp">
    <div class="tz-cmp-picker jelly-panel">
      <div class="tz-cmp-picker-head">
        <strong>选择对比品牌（2–4 家，当前已选 {{ selectedBrands.length }} 家）</strong>
      </div>
      <div class="tz-cmp-pills">
        <button
          v-for="b in allBrands"
          :key="b.slug"
          type="button"
          class="tz-cmp-pill"
          :class="{ 'is-selected': selectedSlugs.includes(b.slug) }"
          @click="toggleBrand(b.slug)"
        >
          {{ b.name }}
        </button>
      </div>
    </div>

    <div class="tz-cmp-table-wrap">
      <table class="tz-cmp-table">
        <thead>
          <tr>
            <th>对比维度</th>
            <th v-for="b in selectedBrands" :key="b.id">
              <div class="tz-cmp-th-brand">
                <img v-if="b.logo" :src="b.logo" :alt="b.name" width="28" height="28" />
                <span>{{ b.name }}</span>
                <span v-if="b.featured" class="tz-pill tz-pill-dark">主推</span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>参考月均起价</strong></td>
            <td v-for="b in selectedBrands" :key="b.id" class="tz-num">
              {{ getBrandLowestMonthlyPrice(b.id, PLANS) !== null ? `¥${getBrandLowestMonthlyPrice(b.id, PLANS)}/月起` : '以官网为准' }}
            </td>
          </tr>
          <tr>
            <td><strong>线路架构</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.routes.join(' / ') }}</td>
          </tr>
          <tr>
            <td><strong>支持协议</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.protocols.join(' · ') }}</td>
          </tr>
          <tr>
            <td><strong>支持平台</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.clients.join(' · ') }}</td>
          </tr>
          <tr>
            <td><strong>常用地区</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.regions.join('、') }}</td>
          </tr>
          <tr>
            <td><strong>参考优惠码</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.couponCode || '无公开资料' }}</td>
          </tr>
          <tr>
            <td><strong>核验日期</strong></td>
            <td v-for="b in selectedBrands" :key="b.id" class="tz-num">{{ b.lastUpdated }}</td>
          </tr>
          <tr>
            <td><strong>快捷入口</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">
              <div class="tz-cmp-actions">
                <a
                  :href="pickAffiliateUrl(b)"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  class="tz-btn tz-btn-primary tz-btn-sm"
                  @click="handleAffiliateClick(b, $event)"
                >
                  <Shuffle v-if="(b.promotionUrls?.length ?? 0) > 1" :size="13" />
                  <span>前往官网</span>
                  <ExternalLink :size="12" />
                </a>
                <a :href="`/brands/${b.slug}/`" class="tz-btn tz-btn-soft tz-btn-sm">查看档案</a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.tz-cmp {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 24px 0;
}

.tz-cmp-picker {
  padding: 20px;
}

.tz-cmp-picker-head {
  margin-bottom: 12px;
  font-size: 0.9rem;
}

.tz-cmp-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tz-cmp-pill {
  padding: 6px 14px;
  border-radius: 999px;
  background: var(--color-surface);
  color: var(--color-secondary);
  font-size: 0.84rem;
  font-weight: 600;
  box-shadow: var(--shadow-xs);
}

.tz-cmp-pill.is-selected {
  background: var(--color-dark);
  color: #FFFFFF;
}

.tz-cmp-table-wrap {
  overflow-x: auto;
}

.tz-cmp-th-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.tz-cmp-th-brand img {
  border-radius: 8px;
}

.tz-cmp-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
</style>
