<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  region: string
  dark?: boolean
}>()

const meta = computed(() => {
  const map: Record<string, { code: string; short: string }> = {
    香港: { code: 'HK', short: '港' },
    台湾: { code: 'TW', short: '台' },
    日本: { code: 'JP', short: '日' },
    新加坡: { code: 'SG', short: '新' },
    美国: { code: 'US', short: '美' },
    韩国: { code: 'KR', short: '韩' },
    菲律宾: { code: 'PH', short: '菲' },
    土耳其: { code: 'TR', short: '土' },
    英国: { code: 'GB', short: '英' },
    德国: { code: 'DE', short: '德' }
  }
  return map[props.region] || { code: 'OTHER', short: props.region }
})
</script>

<template>
  <span class="tz-flag-pill" :class="{ 'is-dark': dark }" :title="region">
    <!-- Crisp inline SVG flags (works on Windows Chrome/Edge where Unicode flag emoji renders as letters) -->
    <svg v-if="meta.code === 'HK'" viewBox="0 0 20 14" width="16" height="11" class="tz-flag-svg" aria-hidden="true">
      <rect width="20" height="14" rx="2" fill="#DE2910"/>
      <g fill="#FFFFFF" transform="translate(10,7)">
        <ellipse cx="0" cy="-3.2" rx="1.1" ry="2.2"/>
        <ellipse cx="3" cy="-1" rx="1.1" ry="2.2" transform="rotate(72 3 -1)"/>
        <ellipse cx="1.9" cy="2.6" rx="1.1" ry="2.2" transform="rotate(144 1.9 2.6)"/>
        <ellipse cx="-1.9" cy="2.6" rx="1.1" ry="2.2" transform="rotate(216 -1.9 2.6)"/>
        <ellipse cx="-3" cy="-1" rx="1.1" ry="2.2" transform="rotate(288 -3 -1)"/>
      </g>
    </svg>

    <svg v-else-if="meta.code === 'JP'" viewBox="0 0 20 14" width="16" height="11" class="tz-flag-svg" aria-hidden="true">
      <rect width="20" height="14" rx="2" fill="#FFFFFF"/>
      <rect x="0.35" y="0.35" width="19.3" height="13.3" rx="1.7" fill="none" stroke="rgba(0,0,0,0.12)" stroke-width="0.7"/>
      <circle cx="10" cy="7" r="3.8" fill="#BC002D"/>
    </svg>

    <svg v-else-if="meta.code === 'SG'" viewBox="0 0 20 14" width="16" height="11" class="tz-flag-svg" aria-hidden="true">
      <rect width="20" height="7" rx="2" fill="#EF3340"/>
      <rect y="7" width="20" height="7" fill="#FFFFFF"/>
      <rect x="0.35" y="0.35" width="19.3" height="13.3" rx="1.7" fill="none" stroke="rgba(0,0,0,0.1)" stroke-width="0.7"/>
      <circle cx="5.2" cy="3.6" r="2.1" fill="#FFFFFF"/>
      <circle cx="6" cy="3.6" r="1.8" fill="#EF3340"/>
      <circle cx="7.4" cy="2.7" r="0.45" fill="#FFFFFF"/>
      <circle cx="8.5" cy="3.6" r="0.45" fill="#FFFFFF"/>
      <circle cx="7.4" cy="4.5" r="0.45" fill="#FFFFFF"/>
    </svg>

    <svg v-else-if="meta.code === 'US'" viewBox="0 0 20 14" width="16" height="11" class="tz-flag-svg" aria-hidden="true">
      <rect width="20" height="14" rx="2" fill="#FFFFFF"/>
      <path d="M0 0h20v1.6H0zM0 3.1h20v1.6H0zM0 6.2h20v1.6H0zM0 9.3h20v1.6H0zM0 12.4h20V14H0z" fill="#B22234"/>
      <rect width="8.6" height="7.8" fill="#3C3B6E"/>
      <circle cx="2.2" cy="2.2" r="0.6" fill="#FFFFFF"/>
      <circle cx="4.3" cy="2.2" r="0.6" fill="#FFFFFF"/>
      <circle cx="6.4" cy="2.2" r="0.6" fill="#FFFFFF"/>
      <circle cx="3.2" cy="4" r="0.6" fill="#FFFFFF"/>
      <circle cx="5.4" cy="4" r="0.6" fill="#FFFFFF"/>
      <circle cx="2.2" cy="5.8" r="0.6" fill="#FFFFFF"/>
      <circle cx="4.3" cy="5.8" r="0.6" fill="#FFFFFF"/>
      <circle cx="6.4" cy="5.8" r="0.6" fill="#FFFFFF"/>
    </svg>

    <svg v-else-if="meta.code === 'TW'" viewBox="0 0 20 14" width="16" height="11" class="tz-flag-svg" aria-hidden="true">
      <rect width="20" height="14" rx="2" fill="#FE0000"/>
      <rect width="9.5" height="7.5" fill="#000095"/>
      <circle cx="4.75" cy="3.75" r="2" fill="#FFFFFF"/>
    </svg>

    <svg v-else-if="meta.code === 'KR'" viewBox="0 0 20 14" width="16" height="11" class="tz-flag-svg" aria-hidden="true">
      <rect width="20" height="14" rx="2" fill="#FFFFFF"/>
      <rect x="0.35" y="0.35" width="19.3" height="13.3" rx="1.7" fill="none" stroke="rgba(0,0,0,0.12)" stroke-width="0.7"/>
      <circle cx="10" cy="7" r="3.2" fill="#CD2E3A"/>
      <path d="M6.8 7a3.2 3.2 0 0 0 6.4 0a1.6 1.6 0 0 1-3.2 0a1.6 1.6 0 0 0-3.2 0z" fill="#0047A0"/>
    </svg>

    <svg v-else-if="meta.code === 'PH'" viewBox="0 0 20 14" width="16" height="11" class="tz-flag-svg" aria-hidden="true">
      <rect width="20" height="7" fill="#0038A8"/>
      <rect y="7" width="20" height="7" fill="#CE1126"/>
      <polygon points="0,0 9,7 0,14" fill="#FFFFFF"/>
      <circle cx="3.1" cy="7" r="1.45" fill="#FCD116"/>
      <circle cx="1.2" cy="2.3" r="0.55" fill="#FCD116"/>
      <circle cx="1.2" cy="11.7" r="0.55" fill="#FCD116"/>
      <circle cx="7.1" cy="7" r="0.55" fill="#FCD116"/>
    </svg>

    <svg v-else-if="meta.code === 'TR'" viewBox="0 0 20 14" width="16" height="11" class="tz-flag-svg" aria-hidden="true">
      <rect width="20" height="14" rx="2" fill="#E30A17"/>
      <circle cx="8.2" cy="7" r="3.4" fill="#FFFFFF"/>
      <circle cx="9.2" cy="7" r="2.75" fill="#E30A17"/>
      <polygon points="12.5,5.3 13.0,6.6 14.4,6.6 13.3,7.4 13.7,8.7 12.5,7.9 11.4,8.7 11.8,7.4 10.7,6.6 12.0,6.6" fill="#FFFFFF"/>
    </svg>

    <svg v-else-if="meta.code === 'GB'" viewBox="0 0 20 14" width="16" height="11" class="tz-flag-svg" aria-hidden="true">
      <rect width="20" height="14" rx="2" fill="#012169"/>
      <path d="M0 0l20 14M20 0L0 14" stroke="#FFFFFF" stroke-width="2.4"/>
      <path d="M0 0l20 14M20 0L0 14" stroke="#C8102E" stroke-width="1.2"/>
      <path d="M10 0v14M0 7h20" stroke="#FFFFFF" stroke-width="3.6"/>
      <path d="M10 0v14M0 7h20" stroke="#C8102E" stroke-width="2.1"/>
    </svg>

    <svg v-else-if="meta.code === 'DE'" viewBox="0 0 20 14" width="16" height="11" class="tz-flag-svg" aria-hidden="true">
      <rect width="20" height="4.7" fill="#111111"/>
      <rect y="4.7" width="20" height="4.6" fill="#DD0000"/>
      <rect y="9.3" width="20" height="4.7" fill="#FFCE00"/>
    </svg>

    <span class="tz-flag-label">{{ meta.short }}</span>
  </span>
</template>

<style scoped>
.tz-flag-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px 3px 7px;
  border-radius: 999px;
  background: var(--color-surface);
  border: 1px solid rgba(17, 17, 16, 0.08);
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--color-primary);
  line-height: 1.3;
  white-space: nowrap;
}

.tz-flag-pill.is-dark {
  background: rgba(255, 255, 255, 0.11);
  border-color: rgba(255, 255, 255, 0.14);
  color: #FFFFFF;
}

.tz-flag-svg {
  border-radius: 2px;
  flex-shrink: 0;
  overflow: hidden;
}
</style>
