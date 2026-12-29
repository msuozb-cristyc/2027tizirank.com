<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search, HelpCircle, Flame, ArrowUpRight, RotateCcw } from 'lucide-vue-next'
import {
  QUESTION_ARTICLES,
  QUESTION_CATEGORIES,
  type QuestionCategorySlug,
  type QuestionClient,
  type QuestionDevice
} from '@data/questions-keywords'

const props = defineProps<{
  category?: QuestionCategorySlug
}>()

const query = ref('')
const activeCategory = ref<'all' | QuestionCategorySlug>(props.category || 'all')
const activeDevice = ref<'all' | QuestionDevice>('all')
const activeClient = ref<'all' | QuestionClient>('all')

const devices: Array<'all' | QuestionDevice> = ['all', 'Windows', 'macOS', 'iOS', 'Android', '通用']
const clients: Array<'all' | QuestionClient> = [
  'all',
  'Clash Verge Rev',
  'Shadowrocket',
  'v2rayNG',
  '通用'
]

const published = computed(() => QUESTION_ARTICLES.filter((a) => a.status === 'PUBLISHED'))
const hotList = computed(() => published.value.filter((a) => a.isHot).slice(0, 6))

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return published.value.filter((item) => {
    if (props.category) {
      if (item.category !== props.category) return false
    } else if (activeCategory.value !== 'all' && item.category !== activeCategory.value) {
      return false
    }
    if (activeDevice.value !== 'all' && item.device !== activeDevice.value && item.device !== '通用') {
      return false
    }
    if (activeClient.value !== 'all' && item.client !== activeClient.value && item.client !== '通用') {
      return false
    }
    if (q) {
      const hay = `${item.title} ${item.summary} ${item.primaryKeyword} ${item.secondaryKeywords.join(' ')} ${item.categoryName} ${item.problemType}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

function resetAll() {
  query.value = ''
  activeCategory.value = props.category || 'all'
  activeDevice.value = 'all'
  activeClient.value = 'all'
}
</script>

<template>
  <div class="tz-qhub">
    <!-- Hot Questions Strip (Hub Home Only) -->
    <div v-if="!props.category && hotList.length" class="tz-qhub-hot">
      <div class="tz-qhub-hot-head">
        <span class="tz-qhub-hot-badge"><Flame :size="13" /> 高频热门问题</span>
        <span class="tz-qhub-hot-sub">直达答案 · 无套话填充</span>
      </div>
      <div class="tz-qhub-hot-grid">
        <a v-for="h in hotList" :key="h.id" :href="h.url" class="tz-qhub-hot-item">
          <span class="tz-qhub-hot-cat">{{ h.categoryName }}</span>
          <span class="tz-qhub-hot-title">{{ h.shortTitle }}</span>
          <ArrowUpRight :size="13" class="tz-qhub-hot-ico" />
        </a>
      </div>
    </div>

    <!-- Search & Multi-Condition Filters -->
    <div class="tz-qhub-controls">
      <div class="tz-qhub-search-row">
        <div class="tz-qhub-search">
          <Search :size="15" class="tz-qhub-search-ico" />
          <input
            v-model="query"
            type="search"
            placeholder="搜索问题关键词（如：免费梯子、香港 ChatGPT、关闭代理断网、订阅泄露）..."
            aria-label="搜索问题库"
          />
        </div>
        <button
          v-if="query || activeDevice !== 'all' || activeClient !== 'all' || (!props.category && activeCategory !== 'all')"
          type="button"
          class="tz-qhub-reset"
          @click="resetAll"
        >
          <RotateCcw :size="13" /> 重置
        </button>
      </div>

      <div v-if="!props.category" class="tz-qhub-row">
        <span class="tz-qhub-lbl">分类</span>
        <div class="tz-qhub-pills">
          <button
            type="button"
            class="tz-qhub-pill"
            :class="{ 'is-active': activeCategory === 'all' }"
            @click="activeCategory = 'all'"
          >
            全部 ({{ published.length }})
          </button>
          <button
            v-for="cat in QUESTION_CATEGORIES"
            :key="cat.slug"
            type="button"
            class="tz-qhub-pill"
            :class="{ 'is-active': activeCategory === cat.slug }"
            @click="activeCategory = cat.slug"
          >
            {{ cat.name }}
          </button>
        </div>
      </div>

      <div class="tz-qhub-row">
        <span class="tz-qhub-lbl">设备</span>
        <div class="tz-qhub-pills">
          <button
            v-for="d in devices"
            :key="d"
            type="button"
            class="tz-qhub-pill"
            :class="{ 'is-active': activeDevice === d }"
            @click="activeDevice = d"
          >
            {{ d === 'all' ? '全部设备' : d }}
          </button>
        </div>
      </div>

      <div class="tz-qhub-row">
        <span class="tz-qhub-lbl">客户端</span>
        <div class="tz-qhub-pills">
          <button
            v-for="c in clients"
            :key="c"
            type="button"
            class="tz-qhub-pill"
            :class="{ 'is-active': activeClient === c }"
            @click="activeClient = c"
          >
            {{ c === 'all' ? '全部客户端' : c }}
          </button>
        </div>
      </div>
    </div>

    <div class="tz-qhub-meta">
      <span>当前匹配 <strong class="tz-num">{{ filtered.length }}</strong> 篇已发布问答（首批精选持续扩充中）</span>
      <a v-if="!props.category" href="/overseas-id/" class="tz-qhub-link">找外区 Apple ID / Google 账号？前往海外 ID 中心 →</a>
      <a v-else href="/questions/" class="tz-qhub-link">返回全部问题库中心 →</a>
    </div>

    <div v-if="filtered.length > 0" class="tz-qhub-grid">
      <a v-for="item in filtered" :key="item.id" :href="item.url" class="tz-qhub-card">
        <div class="tz-qhub-card-top">
          <span class="tz-qhub-tag">{{ item.categoryName }}</span>
          <span class="tz-qhub-dev">{{ item.device }} · {{ item.problemType }}</span>
        </div>
        <h3 class="tz-qhub-title">{{ item.shortTitle }}</h3>
        <p class="tz-qhub-desc">{{ item.summary }}</p>
        <div class="tz-qhub-foot">
          <span class="tz-qhub-kw"># {{ item.primaryKeyword }}</span>
          <span class="tz-qhub-go"><HelpCircle :size="13" /> 查看解答 <ArrowUpRight :size="13" /></span>
        </div>
      </a>
    </div>

    <div v-else class="tz-qhub-empty">
      当前筛选条件下暂无已发布问题，请点击上方「重置」或前往 <a href="/troubleshooting/">故障排查中心</a> 检索。
    </div>
  </div>
</template>

<style scoped>
.tz-qhub {
  margin: 18px 0 28px;
}

.tz-qhub-hot {
  padding: 16px 18px;
  border-radius: 22px;
  background: linear-gradient(145deg, #141413 0%, #1F1E1B 100%);
  color: #F7F7F5;
  margin-bottom: 14px;
}

.tz-qhub-hot-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
}

.tz-qhub-hot-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.78rem;
  font-weight: 800;
  color: #FCD34D;
}

.tz-qhub-hot-sub {
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.58);
}

.tz-qhub-hot-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.tz-qhub-hot-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.09);
  color: #FFFFFF !important;
  text-decoration: none !important;
  font-size: 0.8rem;
  transition: background-color 0.16s ease, transform 0.16s ease;
}

.tz-qhub-hot-item:hover {
  background: rgba(255, 255, 255, 0.14);
  transform: translateY(-1px);
}

.tz-qhub-hot-cat {
  flex-shrink: 0;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(245, 158, 11, 0.22);
  color: #FCD34D;
  font-size: 0.68rem;
  font-weight: 700;
}

.tz-qhub-hot-title {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 600;
}

.tz-qhub-hot-ico {
  flex-shrink: 0;
  opacity: 0.65;
}

.tz-qhub-controls {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  border-radius: 20px;
  background: rgba(242, 242, 239, 0.82);
  border: 1px solid rgba(17, 17, 16, 0.06);
  margin-bottom: 12px;
}

.tz-qhub-search-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tz-qhub-search {
  position: relative;
  flex: 1;
}

.tz-qhub-search-ico {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-muted);
  pointer-events: none;
}

.tz-qhub-search input {
  width: 100%;
  padding: 8px 14px 8px 36px;
  border-radius: 999px;
  border: 1px solid rgba(17, 17, 16, 0.08);
  background: #FFFFFF;
  font-size: 0.82rem;
  color: var(--color-dark);
  outline: none;
}

.tz-qhub-reset {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 12px;
  border-radius: 999px;
  border: 1px solid rgba(17, 17, 16, 0.12);
  background: #FFFFFF;
  font-size: 0.76rem;
  font-weight: 650;
  color: var(--color-dark);
  cursor: pointer;
}

.tz-qhub-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.tz-qhub-lbl {
  flex-shrink: 0;
  width: 42px;
  padding-top: 5px;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--color-muted);
}

.tz-qhub-pills {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.tz-qhub-pill {
  padding: 5px 11px;
  border-radius: 999px;
  border: none;
  background: rgba(255, 255, 255, 0.85);
  color: var(--color-secondary);
  font-size: 0.75rem;
  font-weight: 650;
  cursor: pointer;
  transition: all 0.15s ease;
}

.tz-qhub-pill:hover {
  background: #FFFFFF;
  color: var(--color-dark);
}

.tz-qhub-pill.is-active {
  background: var(--color-dark);
  color: #FFFFFF;
}

.tz-qhub-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 0.8rem;
  color: var(--color-muted);
  margin: 0 4px 14px;
}

.tz-qhub-meta strong {
  color: var(--color-dark);
}

.tz-qhub-link {
  font-weight: 650;
  color: var(--color-dark) !important;
  text-decoration: none !important;
}

.tz-qhub-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.tz-qhub-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 18px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid rgba(17, 17, 16, 0.065);
  box-shadow: 0 8px 22px rgba(17, 17, 16, 0.035);
  text-decoration: none !important;
  transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}

.tz-qhub-card:hover {
  transform: translateY(-2px);
  border-color: rgba(17, 17, 16, 0.16);
  box-shadow: 0 14px 28px rgba(17, 17, 16, 0.07);
}

.tz-qhub-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.tz-qhub-tag {
  padding: 2px 9px;
  border-radius: 999px;
  background: rgba(242, 242, 239, 0.95);
  color: var(--color-dark);
  font-size: 0.7rem;
  font-weight: 700;
}

.tz-qhub-dev {
  font-size: 0.7rem;
  color: var(--color-muted);
}

.tz-qhub-title {
  margin: 0 !important;
  font-size: 0.98rem !important;
  font-weight: 800;
  color: var(--color-dark);
  line-height: 1.38;
}

.tz-qhub-desc {
  margin: 0 !important;
  font-size: 0.82rem;
  line-height: 1.58;
  color: var(--color-secondary);
}

.tz-qhub-foot {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.74rem;
}

.tz-qhub-kw {
  color: var(--color-muted);
}

.tz-qhub-go {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 700;
  color: var(--color-dark);
}

.tz-qhub-empty {
  padding: 32px 18px;
  text-align: center;
  border-radius: 18px;
  background: rgba(242, 242, 239, 0.75);
  color: var(--color-muted);
  font-size: 0.86rem;
}

@media (max-width: 760px) {
  .tz-qhub-hot-grid,
  .tz-qhub-grid {
    grid-template-columns: 1fr;
  }
  .tz-qhub-row {
    flex-direction: column;
    gap: 5px;
  }
}
</style>
