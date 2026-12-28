<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { BRANDS, LAST_DATA_UPDATED } from '@data/brands'
import { RANKING_CATEGORIES } from '@data/rankings'
import { AI_TOOLS } from '@data/ai'
import { CLIENT_APPS } from '@data/clients'
import { GUIDE_ARTICLES } from '@data/guides'
import { TROUBLE_ARTICLES } from '@data/troubleshooting'
import { getPublishedBrands } from '@/utils/ranking'

const brandCount = computed(() => getPublishedBrands(BRANDS).length)
const kbCount = GUIDE_ARTICLES.length + TROUBLE_ARTICLES.length

const highlights = computed(() => [
  { num: `${brandCount.value}`, label: '核验品牌', href: '/brands/' },
  { num: `${RANKING_CATEGORIES.length}`, label: '独立分类榜', href: '/rankings/' },
  { num: `${AI_TOOLS.length}`, label: 'AI 官方导航', href: '/ai/' },
  { num: `${CLIENT_APPS.length}`, label: '正版客户端', href: '/clients/' },
  { num: `${kbCount}`, label: '教程与排障', href: '/guides/' }
])
</script>

<template>
  <section class="tz-hero-banner-wrap" aria-label="2027梯子推荐榜">
    <div class="tz-hero-wide">
      <div class="tz-hero-banner">
        <!-- Layered studio lighting & modern architectural geometry -->
        <div class="tz-banner-mesh" aria-hidden="true"></div>
        <div class="tz-banner-grid" aria-hidden="true"></div>
        <div class="tz-banner-watermark" aria-hidden="true">TIZIRANK</div>
        <div class="tz-banner-sheen" aria-hidden="true"></div>
        <div class="tz-banner-ring tz-ring-left" aria-hidden="true"></div>
        <div class="tz-banner-ring tz-ring-right" aria-hidden="true"></div>

        <!-- Centered Rich Modern Editorial Typography -->
        <div class="tz-banner-content">
          <div class="tz-banner-eyebrow">
            <span class="tz-eyebrow-dot"></span>
            <span class="tz-eyebrow-brand">2027 TIZIRANK</span>
            <span class="tz-eyebrow-sep">/</span>
            <span>独立榜单与全平台网络知识中心</span>
            <span class="tz-eyebrow-date tz-num">{{ LAST_DATA_UPDATED }} 更新</span>
          </div>

          <div class="tz-title-wrap">
            <span class="tz-title-depth" aria-hidden="true">
              <span class="tz-year-depth">2027</span> 梯子推荐榜
            </span>
            <h1 class="tz-title-main">
              <span class="tz-title-year">2027</span>
              <span class="tz-title-cn">梯子推荐榜</span>
            </h1>
          </div>

          <p class="tz-banner-sub">
            IPLC / IEPL 专线对比 · 透明套餐倍率核算 · ChatGPT / Claude / Gemini 分流指南 · 五大系统客户端实操
          </p>

          <div class="tz-banner-metrics">
            <a
              v-for="item in highlights"
              :key="item.href"
              :href="item.href"
              class="tz-metric-chip"
            >
              <strong class="tz-metric-num">{{ item.num }}</strong>
              <span class="tz-metric-label">{{ item.label }}</span>
              <ArrowUpRight :size="12" class="tz-metric-arrow" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tz-hero-banner-wrap {
  padding: 14px 0 10px;
}

.tz-hero-wide {
  width: min(96vw, 1560px);
  margin-inline: auto;
  padding-inline: 16px;
}

.tz-hero-banner {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 26px 36px 24px;
  border-radius: 30px;
  background: linear-gradient(
    135deg,
    #0E0E0D 0%,
    #191815 44%,
    #121211 76%,
    #1E1A14 100%
  );
  box-shadow:
    0 22px 52px rgba(17, 17, 16, 0.2),
    0 6px 16px rgba(17, 17, 16, 0.12),
    inset 0 1.5px 0 rgba(255, 255, 255, 0.18),
    inset 0 -1px 0 rgba(245, 158, 11, 0.16);
}

/* Volumetric obsidian + champagne ambient lighting */
.tz-banner-mesh {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(680px 240px at 50% 0%, rgba(255, 255, 255, 0.12) 0%, transparent 70%),
    radial-gradient(520px 260px at 50% 62%, rgba(245, 158, 11, 0.16) 0%, transparent 72%),
    radial-gradient(360px 260px at 8% 85%, rgba(255, 255, 255, 0.07) 0%, transparent 70%),
    radial-gradient(380px 260px at 92% 20%, rgba(217, 119, 6, 0.18) 0%, transparent 70%);
  pointer-events: none;
}

/* Fine perspective grid */
.tz-banner-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: radial-gradient(ellipse 84% 92% at 50% 50%, rgba(0, 0, 0, 0.85) 18%, transparent 88%);
  -webkit-mask-image: radial-gradient(ellipse 84% 92% at 50% 50%, rgba(0, 0, 0, 0.85) 18%, transparent 88%);
  pointer-events: none;
}

/* Oversized modern outlined watermark typography */
.tz-banner-watermark {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  font-family: 'Space Grotesk', 'Inter', sans-serif;
  font-size: clamp(5.5rem, 13vw, 11.5rem);
  font-weight: 700;
  letter-spacing: 0.2em;
  text-indent: 0.2em;
  line-height: 1;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.055);
  white-space: nowrap;
  user-select: none;
  pointer-events: none;
}

/* Diagonal soft light sweep */
.tz-banner-sheen {
  position: absolute;
  inset: -40% -25%;
  background: linear-gradient(
    112deg,
    transparent 38%,
    rgba(255, 255, 255, 0.07) 48%,
    rgba(254, 243, 199, 0.11) 51%,
    transparent 62%
  );
  transform: translateX(-42%);
  animation: tzModernSweep 12s ease-in-out infinite alternate;
  pointer-events: none;
}

.tz-banner-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.08);
  pointer-events: none;
}

.tz-ring-left {
  width: 300px;
  height: 300px;
  left: -130px;
  top: 50%;
  transform: translateY(-50%);
}

.tz-ring-right {
  width: 320px;
  height: 320px;
  right: -135px;
  top: 50%;
  transform: translateY(-50%);
  border-color: rgba(245, 158, 11, 0.14);
}

/* Content Layer */
.tz-banner-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 11px;
  max-width: 960px;
}

.tz-banner-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
  padding: 5px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  font-size: 0.74rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.82);
}

.tz-eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #F59E0B;
  box-shadow: 0 0 10px rgba(245, 158, 11, 0.85);
}

.tz-eyebrow-brand {
  font-family: 'Space Grotesk', 'Inter', sans-serif;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #FFFFFF;
}

.tz-eyebrow-sep {
  opacity: 0.35;
}

.tz-eyebrow-date {
  padding-left: 8px;
  border-left: 1px solid rgba(255, 255, 255, 0.16);
  color: #FCD34D;
  font-size: 0.7rem;
}

/* Modern High-Impact Geometric Display Title with Crisp 3D Extrusion */
.tz-title-wrap {
  position: relative;
  display: inline-grid;
  place-items: center;
}

.tz-title-depth,
.tz-title-main {
  grid-area: 1 / 1;
  margin: 0;
  display: inline-flex;
  align-items: baseline;
  justify-content: center;
  gap: 0.22em;
  font-family: 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  font-size: clamp(2.3rem, 4.4vw, 3.75rem);
  font-weight: 900;
  letter-spacing: 0.08em;
  line-height: 1.1;
  white-space: nowrap;
}

.tz-title-depth {
  color: transparent;
  user-select: none;
  pointer-events: none;
  text-shadow:
    0 2px 0 rgba(161, 154, 142, 0.55),
    0 4px 0 rgba(92, 86, 78, 0.65),
    0 6px 0 rgba(36, 33, 29, 0.85),
    0 12px 26px rgba(0, 0, 0, 0.65),
    0 0 36px rgba(245, 158, 11, 0.2);
}

.tz-year-depth {
  font-family: 'Space Grotesk', 'Inter', sans-serif;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.tz-title-year {
  font-family: 'Space Grotesk', 'Inter', sans-serif;
  font-weight: 700;
  letter-spacing: -0.02em;
  background: linear-gradient(180deg, #FEF3C7 0%, #F59E0B 62%, #D97706 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.tz-title-cn {
  background: linear-gradient(180deg, #FFFFFF 0%, #F5F4F0 52%, #CFCBC2 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.tz-banner-sub {
  margin: 0;
  font-size: clamp(0.82rem, 1.15vw, 0.94rem);
  font-weight: 500;
  letter-spacing: 0.03em;
  color: rgba(245, 244, 240, 0.72);
  line-height: 1.55;
}

/* Bottom Sleek Glass Metric Chips */
.tz-banner-metrics {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 2px;
}

.tz-metric-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.065);
  border: 1px solid rgba(255, 255, 255, 0.11);
  color: rgba(255, 255, 255, 0.86);
  font-size: 0.75rem;
  text-decoration: none;
  transition: transform var(--duration-fast) var(--ease-jelly),
    background-color var(--duration-fast) ease,
    border-color var(--duration-fast) ease;
}

.tz-metric-chip:hover {
  transform: translateY(-1px);
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(245, 158, 11, 0.45);
  color: #FFFFFF;
}

.tz-metric-num {
  font-family: 'Space Grotesk', 'Inter', sans-serif;
  font-weight: 700;
  font-size: 0.84rem;
  color: #FCD34D;
}

.tz-metric-label {
  font-weight: 550;
}

.tz-metric-arrow {
  opacity: 0.55;
}

@keyframes tzModernSweep {
  0% {
    transform: translateX(-42%);
  }
  100% {
    transform: translateX(42%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tz-banner-sheen {
    animation: none;
  }
}

@media (max-width: 640px) {
  .tz-hero-banner-wrap {
    padding: 10px 0 8px;
  }
  .tz-hero-banner {
    padding: 20px 16px 18px;
    border-radius: 22px;
  }
  .tz-title-depth,
  .tz-title-main {
    font-size: clamp(1.85rem, 8.2vw, 2.4rem);
    letter-spacing: 0.04em;
  }
  .tz-eyebrow-date {
    display: none;
  }
  .tz-banner-metrics {
    gap: 6px;
  }
  .tz-metric-chip {
    padding: 4px 10px;
    font-size: 0.72rem;
  }
}
</style>
