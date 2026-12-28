<script setup lang="ts">
import { computed } from 'vue'
import type { RatingDimensionValue } from '@/types'

const props = defineProps<{
  dimensions: RatingDimensionValue[]
  size?: number
}>()

const chartSize = computed(() => props.size ?? 280)
const center = computed(() => chartSize.value / 2)
const radius = computed(() => chartSize.value * 0.34)

const validDims = computed(() =>
  props.dimensions.filter((d) => typeof d.score === 'number' && d.score >= 0 && d.score <= 100 && Boolean(d.sourceId))
)

const canRenderPolygon = computed(() => validDims.value.length >= 4)

function getPoint(index: number, total: number, ratio: number) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2
  const x = center.value + Math.cos(angle) * radius.value * ratio
  const y = center.value + Math.sin(angle) * radius.value * ratio
  return { x, y }
}

const gridRings = computed(() => {
  const total = validDims.value.length
  return [0.25, 0.5, 0.75, 1].map((ratio) => {
    const pts = Array.from({ length: total }, (_, i) => {
      const p = getPoint(i, total, ratio)
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
    })
    return pts.join(' ')
  })
})

const dataPolygon = computed(() => {
  const total = validDims.value.length
  return validDims.value
    .map((d, i) => {
      const p = getPoint(i, total, (d.score as number) / 100)
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
    })
    .join(' ')
})

const labelPoints = computed(() => {
  const total = validDims.value.length
  return validDims.value.map((d, i) => {
    const p = getPoint(i, total, 1.24)
    return {
      label: d.label,
      score: d.score as number,
      x: p.x,
      y: p.y
    }
  })
})
</script>

<template>
  <div class="tz-radar-wrap">
    <!-- 4, 5, or 6 valid dimensions -> Dynamic Polygon Radar -->
    <svg
      v-if="canRenderPolygon"
      :viewBox="`0 0 ${chartSize} ${chartSize}`"
      :width="chartSize"
      :height="chartSize"
      class="tz-radar-svg"
      role="img"
      :aria-label="`${validDims.length} 维评分雷达图`"
    >
      <!-- Soft Concentric Polygons -->
      <polygon
        v-for="(ring, idx) in gridRings"
        :key="idx"
        :points="ring"
        fill="none"
        stroke="rgba(17, 17, 17, 0.08)"
        stroke-width="1"
      />

      <!-- Data Polygon -->
      <polygon
        :points="dataPolygon"
        fill="rgba(17, 17, 17, 0.12)"
        stroke="#171717"
        stroke-width="2"
        stroke-linejoin="round"
      />

      <!-- Labels -->
      <text
        v-for="pt in labelPoints"
        :key="pt.label"
        :x="pt.x"
        :y="pt.y"
        text-anchor="middle"
        dominant-baseline="middle"
        class="tz-radar-label"
      >
        {{ pt.label }} {{ pt.score }}
      </text>
    </svg>

    <!-- 3 or fewer valid dimensions -> Clean Monochrome Score List (Never fabricate missing dimensions) -->
    <div v-else class="tz-radar-fallback">
      <div v-if="validDims.length === 0" class="tz-radar-empty">
        暂无具备实测证据的评分维度
      </div>
      <div v-for="d in validDims" :key="d.key" class="tz-radar-row">
        <div class="tz-radar-row-head">
          <span>{{ d.label }}</span>
          <strong class="tz-num">{{ d.score }} / 100</strong>
        </div>
        <div class="tz-radar-bar">
          <div class="tz-radar-bar-fill" :style="{ width: `${d.score}%` }"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tz-radar-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
}

.tz-radar-svg {
  max-width: 100%;
  height: auto;
}

.tz-radar-label {
  font-size: 11px;
  font-weight: 600;
  fill: #444444;
}

.tz-radar-fallback {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tz-radar-row-head {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: var(--color-secondary);
  margin-bottom: 5px;
}

.tz-radar-bar {
  height: 8px;
  border-radius: 999px;
  background: var(--color-surface-soft);
  overflow: hidden;
}

.tz-radar-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--color-dark);
}

.tz-radar-empty {
  font-size: 0.875rem;
  color: var(--color-muted);
  text-align: center;
  padding: 16px;
}
</style>
