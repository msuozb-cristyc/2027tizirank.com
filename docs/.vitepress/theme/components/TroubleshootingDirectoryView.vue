<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search, Wrench, ArrowUpRight, RotateCcw } from 'lucide-vue-next'
import {
  TROUBLE_ARTICLES,
  type TroubleArticleMeta,
  type TroubleFaultType,
  type TroublePlatform
} from '@data/troubleshooting'

const props = defineProps<{
  category?: TroubleArticleMeta['category']
}>()

const platforms: Array<'all' | TroublePlatform> = ['all', 'Windows', 'macOS', 'iOS', 'Android', 'Linux', '通用']
const faultTypes: Array<'all' | TroubleFaultType> = [
  'all',
  '无法连接',
  '订阅失败',
  '节点超时',
  '延迟过高',
  '频繁断线',
  'DNS 异常',
  '软件闪退',
  '权限问题',
  '版本兼容',
  '其他问题'
]

const selectedPlatform = ref<'all' | TroublePlatform>('all')
const selectedFault = ref<'all' | TroubleFaultType>('all')
const query = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return TROUBLE_ARTICLES.filter((item) => {
    if (props.category && item.category !== props.category) return false
    if (!props.category && selectedPlatform.value !== 'all') {
      if (item.platform !== selectedPlatform.value && item.platform !== '通用') return false
    }
    if (selectedFault.value !== 'all' && item.faultType !== selectedFault.value) return false
    if (q) {
      const hay = `${item.title} ${item.summary} ${item.primaryKeyword} ${item.categoryName} ${item.platform} ${item.faultType}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

function resetFilters() {
  selectedPlatform.value = 'all'
  selectedFault.value = 'all'
  query.value = ''
}
</script>

<template>
  <div class="tz-tr-hub">
    <!-- Interactive 5-Step Diagnosis Navigation Strip -->
    <div v-if="!props.category" class="tz-tr-flow">
      <div class="tz-tr-flow-title">交互式故障排查导航（无需提供订阅密钥或密码）</div>
      <div class="tz-tr-steps">
        <span class="tz-tr-step"><strong>1</strong> 选择设备</span>
        <span class="tz-tr-arrow">→</span>
        <span class="tz-tr-step"><strong>2</strong> 选择故障类型</span>
        <span class="tz-tr-arrow">→</span>
        <span class="tz-tr-step"><strong>3</strong> 进入对应指南</span>
        <span class="tz-tr-arrow">→</span>
        <span class="tz-tr-step"><strong>4</strong> 分步定位根因</span>
        <span class="tz-tr-arrow">→</span>
        <span class="tz-tr-step"><strong>5</strong> 复测验证</span>
      </div>
    </div>

    <!-- Search + Device + Fault Type Filters -->
    <div class="tz-tr-controls">
      <div class="tz-tr-search-row">
        <div class="tz-tr-search">
          <Search :size="15" class="tz-tr-search-icon" />
          <input
            v-model="query"
            type="search"
            placeholder="输入报错提示、软件名（Shadowrocket / v2rayNG / NekoBox）或现象..."
            aria-label="搜索故障排查文章"
          />
        </div>
        <button
          v-if="selectedPlatform !== 'all' || selectedFault !== 'all' || query"
          type="button"
          class="tz-tr-reset"
          @click="resetFilters"
        >
          <RotateCcw :size="13" /> 重置筛选
        </button>
      </div>

      <div v-if="!props.category" class="tz-tr-filter-group">
        <span class="tz-tr-label">按设备</span>
        <div class="tz-tr-pills">
          <button
            v-for="p in platforms"
            :key="p"
            type="button"
            class="tz-tr-pill"
            :class="{ 'is-active': selectedPlatform === p }"
            @click="selectedPlatform = p"
          >
            {{ p === 'all' ? '全部设备' : p }}
          </button>
        </div>
      </div>

      <div class="tz-tr-filter-group">
        <span class="tz-tr-label">按故障</span>
        <div class="tz-tr-pills">
          <button
            v-for="f in faultTypes"
            :key="f"
            type="button"
            class="tz-tr-pill"
            :class="{ 'is-active': selectedFault === f }"
            @click="selectedFault = f"
          >
            {{ f === 'all' ? '全部类型' : f }}
          </button>
        </div>
      </div>
    </div>

    <div class="tz-tr-meta">
      <span>匹配 <strong class="tz-num">{{ filtered.length }}</strong> 篇独立排障方案</span>
      <a v-if="!props.category" href="/guides/" class="tz-tr-switch">想看完整安装配置步骤？前往教程中心 →</a>
      <a v-else href="/troubleshooting/" class="tz-tr-switch">返回全部故障排查中心 →</a>
    </div>

    <div v-if="filtered.length > 0" class="tz-tr-grid">
      <a v-for="item in filtered" :key="item.id" :href="item.url" class="tz-tr-card">
        <div class="tz-tr-card-top">
          <span class="tz-tr-badge">{{ item.faultType }}</span>
          <span class="tz-tr-plat">{{ item.platform }} · {{ item.categoryName }}</span>
        </div>
        <h3 class="tz-tr-title">{{ item.shortTitle }}</h3>
        <p class="tz-tr-desc">{{ item.summary }}</p>
        <div class="tz-tr-foot">
          <span class="tz-tr-kw"># {{ item.primaryKeyword }}</span>
          <span class="tz-tr-go">
            <Wrench :size="13" /> 查看排查 <ArrowUpRight :size="13" />
          </span>
        </div>
      </a>
    </div>

    <div v-else class="tz-tr-empty">
      当前筛选条件下暂无匹配文章，点击上方「重置筛选」查看全部 30 篇排障指南。
    </div>
  </div>
</template>

<style scoped>
.tz-tr-hub {
  margin: 18px 0 28px;
}

.tz-tr-flow {
  padding: 14px 18px;
  border-radius: 20px;
  background: #141413;
  color: #F7F7F5;
  margin-bottom: 14px;
}

.tz-tr-flow-title {
  font-size: 0.76rem;
  font-weight: 700;
  color: #D6D3CD;
  margin-bottom: 8px;
}

.tz-tr-steps {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 0.8rem;
}

.tz-tr-step {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
}

.tz-tr-step strong {
  color: #F59E0B;
}

.tz-tr-arrow {
  opacity: 0.45;
}

.tz-tr-controls {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 14px 16px;
  border-radius: 20px;
  background: rgba(242, 242, 239, 0.8);
  border: 1px solid rgba(17, 17, 16, 0.06);
  margin-bottom: 12px;
}

.tz-tr-search-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.tz-tr-search {
  position: relative;
  flex: 1 1 260px;
}

.tz-tr-search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-muted);
  pointer-events: none;
}

.tz-tr-search input {
  width: 100%;
  padding: 8px 14px 8px 36px;
  border-radius: 999px;
  border: 1px solid rgba(17, 17, 16, 0.08);
  background: #FFFFFF;
  font-size: 0.82rem;
  color: var(--color-dark);
  outline: none;
}

.tz-tr-reset {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 12px;
  border-radius: 999px;
  border: 1px solid rgba(17, 17, 16, 0.12);
  background: #FFFFFF;
  color: var(--color-dark);
  font-size: 0.76rem;
  font-weight: 650;
  cursor: pointer;
}

.tz-tr-filter-group {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.tz-tr-label {
  flex-shrink: 0;
  padding-top: 5px;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--color-muted);
}

.tz-tr-pills {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.tz-tr-pill {
  padding: 5px 11px;
  border-radius: 999px;
  border: none;
  background: rgba(255, 255, 255, 0.85);
  color: var(--color-secondary);
  font-size: 0.76rem;
  font-weight: 650;
  cursor: pointer;
  transition: all var(--duration-fast) var(--ease-jelly);
}

.tz-tr-pill:hover {
  background: #FFFFFF;
  color: var(--color-dark);
}

.tz-tr-pill.is-active {
  background: var(--color-dark);
  color: #FFFFFF;
}

.tz-tr-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 0.8rem;
  color: var(--color-muted);
  margin: 0 4px 14px;
}

.tz-tr-meta strong {
  color: var(--color-dark);
}

.tz-tr-switch {
  font-weight: 650;
  color: var(--color-dark) !important;
  text-decoration: none !important;
}

.tz-tr-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.tz-tr-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 18px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(17, 17, 16, 0.065);
  box-shadow: 0 8px 22px rgba(17, 17, 16, 0.035);
  text-decoration: none !important;
  transition: transform var(--duration-fast) var(--ease-jelly),
    border-color var(--duration-fast) ease,
    box-shadow var(--duration-fast) ease;
}

.tz-tr-card:hover {
  transform: translateY(-2px);
  border-color: rgba(17, 17, 16, 0.16);
  box-shadow: 0 14px 28px rgba(17, 17, 16, 0.07);
}

.tz-tr-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.tz-tr-badge {
  padding: 2px 9px;
  border-radius: 999px;
  background: #FEF3C7;
  color: #92400E;
  font-size: 0.7rem;
  font-weight: 750;
}

.tz-tr-plat {
  font-size: 0.7rem;
  color: var(--color-muted);
}

.tz-tr-title {
  margin: 0 !important;
  font-size: 0.98rem !important;
  font-weight: 800;
  color: var(--color-dark);
  line-height: 1.35;
}

.tz-tr-desc {
  margin: 0 !important;
  font-size: 0.82rem;
  line-height: 1.58;
  color: var(--color-secondary);
}

.tz-tr-foot {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.74rem;
}

.tz-tr-kw {
  color: var(--color-muted);
}

.tz-tr-go {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 700;
  color: var(--color-dark);
}

.tz-tr-empty {
  padding: 32px 18px;
  text-align: center;
  border-radius: 18px;
  background: rgba(242, 242, 239, 0.75);
  color: var(--color-muted);
  font-size: 0.86rem;
}

@media (max-width: 760px) {
  .tz-tr-grid {
    grid-template-columns: 1fr;
  }
  .tz-tr-filter-group {
    flex-direction: column;
    gap: 6px;
  }
}
</style>
