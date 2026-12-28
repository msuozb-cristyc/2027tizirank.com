<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'

defineProps<{
  items: { label: string; href?: string }[]
}>()
</script>

<template>
  <nav class="tz-breadcrumb" aria-label="面包屑导航">
    <ol class="tz-bc-list">
      <li class="tz-bc-item">
        <a href="/" class="tz-bc-link">首页</a>
      </li>
      <li v-for="(item, idx) in items" :key="item.label" class="tz-bc-item">
        <ChevronRight :size="14" class="tz-bc-sep" />
        <a v-if="item.href && idx < items.length - 1" :href="item.href" class="tz-bc-link">
          {{ item.label }}
        </a>
        <span v-else class="tz-bc-current" aria-current="page">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.tz-breadcrumb {
  margin-bottom: 18px;
}

.tz-bc-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 0.84rem;
}

.tz-bc-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.tz-bc-link {
  color: var(--color-muted);
}

.tz-bc-link:hover {
  color: var(--color-dark);
}

.tz-bc-sep {
  color: var(--color-subtle);
}

.tz-bc-current {
  color: var(--color-primary);
  font-weight: 600;
}
</style>
