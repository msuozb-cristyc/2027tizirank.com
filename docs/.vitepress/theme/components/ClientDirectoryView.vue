<script setup lang="ts">
import { ref, computed } from 'vue'
import { ExternalLink, Monitor, Smartphone, Terminal } from 'lucide-vue-next'
import { CLIENT_APPS, CLIENT_PLATFORMS } from '@data/clients'
import type { ClientPlatform } from '@/types'

const activePlatform = ref<'all' | ClientPlatform>('all')

const filteredApps = computed(() =>
  activePlatform.value === 'all'
    ? CLIENT_APPS
    : CLIENT_APPS.filter((a) => a.platforms.includes(activePlatform.value as ClientPlatform))
)
</script>

<template>
  <div class="tz-cd">
    <div class="tz-cd-tabs" role="tablist" aria-label="按操作系统筛选客户端">
      <button
        type="button"
        class="tz-cd-tab"
        :class="{ 'is-active': activePlatform === 'all' }"
        @click="activePlatform = 'all'"
      >
        全部平台 ({{ CLIENT_APPS.length }})
      </button>
      <button
        v-for="p in CLIENT_PLATFORMS"
        :key="p.id"
        type="button"
        class="tz-cd-tab"
        :class="{ 'is-active': activePlatform === p.id }"
        @click="activePlatform = p.id"
      >
        <Monitor v-if="p.id === 'Windows' || p.id === 'macOS'" :size="14" />
        <Smartphone v-else-if="p.id === 'iOS' || p.id === 'Android'" :size="14" />
        <Terminal v-else :size="14" />
        <span>{{ p.label }}</span>
      </button>
    </div>

    <div class="tz-cd-grid">
      <article v-for="app in filteredApps" :key="app.id" class="tz-cd-card jelly-card jelly-card-hover">
        <div class="tz-cd-top">
          <div class="tz-cd-logo">
            <img v-if="app.logo" :src="app.logo" :alt="`${app.name} Logo`" width="46" height="46" loading="lazy" />
          </div>
          <div class="tz-cd-head">
            <div class="tz-cd-title-row">
              <h3 class="tz-cd-name">{{ app.name }}</h3>
              <span v-if="app.badge" class="tz-pill tz-pill-dark">{{ app.badge }}</span>
            </div>
            <div class="tz-cd-sub">
              <span class="tz-pill" :class="app.isFree ? 'tz-pill-green' : 'tz-pill-yellow'">
                {{ app.isFree ? '开源免费' : (app.pricingNote || '付费买断') }}
              </span>
              <span v-if="app.core" class="tz-pill tz-pill-neutral">内核：{{ app.core }}</span>
            </div>
          </div>
        </div>

        <p class="tz-cd-desc">{{ app.summary }}</p>

        <div class="tz-cd-plats">
          <span v-for="plat in app.platforms" :key="plat" class="tz-cd-plat-tag">{{ plat }}</span>
        </div>

        <div class="tz-cd-actions">
          <a
            v-if="app.downloads[0]"
            :href="app.downloads[0].url"
            target="_blank"
            rel="noopener noreferrer"
            class="tz-btn tz-btn-primary tz-btn-sm"
          >
            {{ app.downloads[0].label }}
            <ExternalLink :size="13" />
          </a>
          <a v-if="app.guideUrl" :href="app.guideUrl" class="tz-btn tz-btn-soft tz-btn-sm">
            配置教程
          </a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.tz-cd {
  margin: 20px 0;
}

.tz-cd-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.tz-cd-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 0 16px;
  border-radius: 999px;
  background: var(--color-surface);
  color: var(--color-secondary);
  font-size: 0.84rem;
  font-weight: 650;
  box-shadow: var(--shadow-xs);
}

.tz-cd-tab.is-active {
  background: var(--color-dark);
  color: #FFFFFF;
}

.tz-cd-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.tz-cd-card {
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.tz-cd-top {
  display: flex;
  align-items: center;
  gap: 14px;
}

.tz-cd-logo {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: var(--color-bg);
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: var(--shadow-xs);
}

.tz-cd-logo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.tz-cd-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 5px;
}

.tz-cd-name {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--color-dark);
}

.tz-cd-sub {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tz-cd-desc {
  margin: 0;
  font-size: 0.87rem;
  line-height: 1.65;
  color: var(--color-secondary);
  flex: 1;
}

.tz-cd-plats {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tz-cd-plat-tag {
  font-size: 0.74rem;
  font-weight: 650;
  padding: 3px 9px;
  border-radius: 8px;
  background: var(--color-bg);
  color: var(--color-secondary);
}

.tz-cd-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

@media (max-width: 780px) {
  .tz-cd-grid {
    grid-template-columns: 1fr;
  }
}
</style>
