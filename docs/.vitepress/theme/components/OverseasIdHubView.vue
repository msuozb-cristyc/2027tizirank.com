<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search, ShieldCheck, Globe, ArrowUpRight, ExternalLink } from 'lucide-vue-next'
import {
  OVERSEAS_ID_ARTICLES,
  OVERSEAS_ID_CATEGORIES,
  type OverseasIdCategorySlug
} from '@data/overseas-id-keywords'

const props = defineProps<{
  category?: OverseasIdCategorySlug
}>()

const query = ref('')
const activeCategory = ref<'all' | OverseasIdCategorySlug>(props.category || 'all')

const published = computed(() => OVERSEAS_ID_ARTICLES.filter((a) => a.status === 'PUBLISHED'))

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return published.value.filter((item) => {
    if (props.category) {
      if (item.category !== props.category) return false
    } else if (activeCategory.value !== 'all' && item.category !== activeCategory.value) {
      return false
    }
    if (q) {
      const hay = `${item.title} ${item.summary} ${item.primaryKeyword} ${item.secondaryKeywords.join(' ')} ${item.categoryName} ${item.region}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

const regionCards = [
  { name: '美区 Apple ID', tag: 'US · 全应用最全', desc: 'ChatGPT / Claude / Shadowrocket 首发覆盖，免税州账单规范', href: '/overseas-id/us-apple-id/' },
  { name: '日区 Apple ID', tag: 'JP · 影音与游戏', desc: '日区独占应用与游戏生态，片假名填写与官方礼品卡说明', href: '/overseas-id/jp-apple-id/' },
  { name: '港区 Apple ID', tag: 'HK · 全中文界面', desc: '中文界面友好，清晰对比不支持部分海外 AI 应用的边界', href: '/overseas-id/hk-apple-id/' },
  { name: 'Google 海外账号', tag: 'Google · 跨平台', desc: 'Play 商店地区、Gemini 账号地区关联与 2FA 安全加固', href: '/overseas-id/google-account/' }
]
</script>

<template>
  <div class="tz-oid">
    <!-- Compliance & Safety Banner -->
    <div v-if="!props.category" class="tz-oid-safety">
      <div class="tz-oid-safety-title">
        <ShieldCheck :size="16" /> 合规与安全底线声明
      </div>
      <p class="tz-oid-safety-text">
        本专题仅提供基于 <strong>Apple / Google 官方政策</strong> 的个人独立账号注册、地区设置、双重认证与安全恢复知识；<strong>严禁推广或使用共享账号、出售凭证、低价黑卡或任何违反平台条款的绕过服务</strong>。切勿在系统「iCloud」中登录他人账号以防锁机。
      </p>
    </div>

    <!-- 4 Region Cards (Hub Home Only) -->
    <div v-if="!props.category" class="tz-oid-regions">
      <a v-for="rc in regionCards" :key="rc.href" :href="rc.href" class="tz-oid-region-card">
        <div class="tz-oid-region-top">
          <span class="tz-oid-region-tag"><Globe :size="12" /> {{ rc.tag }}</span>
          <ArrowUpRight :size="14" />
        </div>
        <h3 class="tz-oid-region-name">{{ rc.name }}</h3>
        <p class="tz-oid-region-desc">{{ rc.desc }}</p>
      </a>
    </div>

    <!-- Search & Category Filter -->
    <div class="tz-oid-bar">
      <div v-if="!props.category" class="tz-oid-tabs">
        <button
          type="button"
          class="tz-oid-tab"
          :class="{ 'is-active': activeCategory === 'all' }"
          @click="activeCategory = 'all'"
        >
          全部指南 ({{ published.length }})
        </button>
        <button
          v-for="cat in OVERSEAS_ID_CATEGORIES"
          :key="cat.slug"
          type="button"
          class="tz-oid-tab"
          :class="{ 'is-active': activeCategory === cat.slug }"
          @click="activeCategory = cat.slug"
        >
          {{ cat.name }}
        </button>
      </div>

      <div class="tz-oid-search">
        <Search :size="15" class="tz-oid-search-ico" />
        <input
          v-model="query"
          type="search"
          placeholder="搜索美区 Apple ID、无付款方式、礼品卡、此时无法创建、Google 地区..."
          aria-label="搜索海外 ID 指南"
        />
      </div>
    </div>

    <div class="tz-oid-meta">
      <span>当前匹配 <strong class="tz-num">{{ filtered.length }}</strong> 篇合规专题指南</span>
      <a v-if="!props.category" href="/questions/" class="tz-oid-switch">查看网络与客户端问题库 →</a>
      <a v-else href="/overseas-id/" class="tz-oid-switch">返回海外 ID 专题首页 →</a>
    </div>

    <div v-if="filtered.length > 0" class="tz-oid-grid">
      <a v-for="item in filtered" :key="item.id" :href="item.url" class="tz-oid-card">
        <div class="tz-oid-card-top">
          <span class="tz-oid-badge">{{ item.region }}</span>
          <span class="tz-oid-cat">{{ item.categoryName }}</span>
        </div>
        <h3 class="tz-oid-title">{{ item.shortTitle }}</h3>
        <p class="tz-oid-desc">{{ item.summary }}</p>
        <div class="tz-oid-foot">
          <span class="tz-oid-kw"># {{ item.primaryKeyword }}</span>
          <span class="tz-oid-go">阅读指南 <ArrowUpRight :size="13" /></span>
        </div>
      </a>
    </div>

    <div v-else class="tz-oid-empty">
      未找到匹配文章，请尝试更换关键词。
    </div>

    <!-- Official Policy Reference Strip -->
    <div v-if="!props.category" class="tz-oid-refs">
      <div class="tz-oid-refs-title">官方政策与支持入口直达</div>
      <div class="tz-oid-refs-list">
        <a href="https://account.apple.com/" target="_blank" rel="noopener noreferrer">Apple 账户官网 <ExternalLink :size="11" /></a>
        <a href="https://support.apple.com/zh-cn/118283" target="_blank" rel="noopener noreferrer">Apple 更改国家/地区官方文档 <ExternalLink :size="11" /></a>
        <a href="https://support.apple.com/zh-cn/102660" target="_blank" rel="noopener noreferrer">Apple 双重认证说明 <ExternalLink :size="11" /></a>
        <a href="https://iforgot.apple.com/" target="_blank" rel="noopener noreferrer">Apple 官方账号恢复 <ExternalLink :size="11" /></a>
        <a href="https://myaccount.google.com/" target="_blank" rel="noopener noreferrer">Google 账号管理中心 <ExternalLink :size="11" /></a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tz-oid {
  margin: 18px 0 28px;
}

.tz-oid-safety {
  padding: 15px 18px;
  border-radius: 20px;
  background: linear-gradient(145deg, #141413 0%, #221E18 100%);
  color: #F7F7F5;
  margin-bottom: 14px;
}

.tz-oid-safety-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  font-weight: 800;
  color: #FCD34D;
  margin-bottom: 6px;
}

.tz-oid-safety-text {
  margin: 0 !important;
  font-size: 0.8rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.84);
}

.tz-oid-regions {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 14px;
}

.tz-oid-region-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 16px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid rgba(17, 17, 16, 0.065);
  box-shadow: 0 8px 20px rgba(17, 17, 16, 0.035);
  text-decoration: none !important;
  color: var(--color-dark) !important;
  transition: transform 0.16s ease, border-color 0.16s ease;
}

.tz-oid-region-card:hover {
  transform: translateY(-2px);
  border-color: rgba(17, 17, 16, 0.18);
}

.tz-oid-region-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--color-muted);
}

.tz-oid-region-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.68rem;
  font-weight: 750;
  color: #92400E;
  background: #FEF3C7;
  padding: 2px 8px;
  border-radius: 999px;
}

.tz-oid-region-name {
  margin: 2px 0 0 !important;
  font-size: 0.95rem !important;
  font-weight: 800;
}

.tz-oid-region-desc {
  margin: 0 !important;
  font-size: 0.76rem;
  line-height: 1.5;
  color: var(--color-secondary);
}

.tz-oid-bar {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 13px 15px;
  border-radius: 20px;
  background: rgba(242, 242, 239, 0.8);
  border: 1px solid rgba(17, 17, 16, 0.06);
  margin-bottom: 12px;
}

.tz-oid-tabs {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.tz-oid-tab {
  padding: 5px 11px;
  border-radius: 999px;
  border: none;
  background: rgba(255, 255, 255, 0.85);
  color: var(--color-secondary);
  font-size: 0.76rem;
  font-weight: 650;
  cursor: pointer;
}

.tz-oid-tab.is-active {
  background: var(--color-dark);
  color: #FFFFFF;
}

.tz-oid-search {
  position: relative;
}

.tz-oid-search-ico {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-muted);
  pointer-events: none;
}

.tz-oid-search input {
  width: 100%;
  padding: 8px 14px 8px 36px;
  border-radius: 999px;
  border: 1px solid rgba(17, 17, 16, 0.08);
  background: #FFFFFF;
  font-size: 0.82rem;
  color: var(--color-dark);
  outline: none;
}

.tz-oid-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 0.8rem;
  color: var(--color-muted);
  margin: 0 4px 14px;
}

.tz-oid-meta strong {
  color: var(--color-dark);
}

.tz-oid-switch {
  font-weight: 650;
  color: var(--color-dark) !important;
  text-decoration: none !important;
}

.tz-oid-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.tz-oid-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 18px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid rgba(17, 17, 16, 0.065);
  box-shadow: 0 8px 22px rgba(17, 17, 16, 0.035);
  text-decoration: none !important;
  transition: transform 0.16s ease, border-color 0.16s ease;
}

.tz-oid-card:hover {
  transform: translateY(-2px);
  border-color: rgba(17, 17, 16, 0.16);
}

.tz-oid-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.tz-oid-badge {
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--color-dark);
  color: #FFFFFF;
  font-size: 0.68rem;
  font-weight: 750;
}

.tz-oid-cat {
  font-size: 0.7rem;
  color: var(--color-muted);
}

.tz-oid-title {
  margin: 0 !important;
  font-size: 0.98rem !important;
  font-weight: 800;
  color: var(--color-dark);
  line-height: 1.38;
}

.tz-oid-desc {
  margin: 0 !important;
  font-size: 0.82rem;
  line-height: 1.58;
  color: var(--color-secondary);
}

.tz-oid-foot {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.74rem;
}

.tz-oid-kw {
  color: var(--color-muted);
}

.tz-oid-go {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-weight: 700;
  color: var(--color-dark);
}

.tz-oid-refs {
  margin-top: 18px;
  padding: 14px 16px;
  border-radius: 18px;
  background: rgba(242, 242, 239, 0.78);
}

.tz-oid-refs-title {
  font-size: 0.76rem;
  font-weight: 750;
  color: var(--color-dark);
  margin-bottom: 8px;
}

.tz-oid-refs-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tz-oid-refs-list a {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 11px;
  border-radius: 999px;
  background: #FFFFFF;
  color: var(--color-dark) !important;
  font-size: 0.76rem;
  font-weight: 600;
  text-decoration: none !important;
}

.tz-oid-empty {
  padding: 28px;
  text-align: center;
  border-radius: 18px;
  background: rgba(242, 242, 239, 0.75);
  color: var(--color-muted);
  font-size: 0.86rem;
}

@media (max-width: 960px) {
  .tz-oid-regions {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .tz-oid-regions,
  .tz-oid-grid {
    grid-template-columns: 1fr;
  }
}
</style>
