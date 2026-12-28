<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'

defineProps<{
  items: { q: string; a: string }[]
}>()

const openIndex = ref<number | null>(0)

function toggle(idx: number) {
  openIndex.value = openIndex.value === idx ? null : idx
}
</script>

<template>
  <div class="tz-faq-list">
    <div
      v-for="(item, idx) in items"
      :key="item.q"
      class="tz-faq-item jelly-card"
      :class="{ 'is-open': openIndex === idx }"
    >
      <button
        type="button"
        class="tz-faq-trigger"
        :aria-expanded="openIndex === idx"
        @click="toggle(idx)"
      >
        <span class="tz-faq-q">{{ item.q }}</span>
        <span class="tz-faq-icon">
          <ChevronDown :size="18" />
        </span>
      </button>
      <div v-show="openIndex === idx" class="tz-faq-body">
        <p class="tz-faq-a">{{ item.a }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tz-faq-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.tz-faq-item {
  border-radius: 22px;
  overflow: hidden;
}

.tz-faq-trigger {
  width: 100%;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  text-align: left;
}

.tz-faq-q {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-dark);
  line-height: 1.45;
}

.tz-faq-icon {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  background: var(--color-surface-soft);
  color: var(--color-dark);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform var(--duration-base) var(--ease-jelly), background-color var(--duration-fast) ease;
}

.tz-faq-item.is-open .tz-faq-icon {
  transform: rotate(180deg);
  background: var(--color-dark);
  color: #FFFFFF;
}

.tz-faq-body {
  padding: 0 24px 22px;
}

.tz-faq-a {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.75;
  color: var(--color-secondary);
}
</style>
