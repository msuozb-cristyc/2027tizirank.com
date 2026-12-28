<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  ShieldCheck,
  Database,
  Scale,
  FileCheck2,
  Eye,
  RefreshCw,
  Monitor,
  Smartphone,
  Terminal,
  Router,
  Sparkles,
  BookOpen
} from 'lucide-vue-next'
import HeroSection from './HeroSection.vue'
import GlobalSidebar from './GlobalSidebar.vue'
import RankingBoard from './RankingBoard.vue'
import PlanCalculator from './PlanCalculator.vue'
import FAQAccordion from './FAQAccordion.vue'
import AIToolsDirectory from './AIToolsDirectory.vue'
import { RANKING_CATEGORIES, HOME_FAQS } from '@data/rankings'
import { BRANDS } from '@data/brands'
import { PLANS } from '@data/plans'
import { getBrandLowestMonthlyPrice, getPublishedBrands } from '@/utils/ranking'
import { AI_TOPICS } from '@data/ai'
import { CLIENT_APPS, CLIENT_PLATFORMS } from '@data/clients'
import { ARTICLES } from '@data/articles'
import type { ClientPlatform } from '@/types'

const activePlatform = ref<ClientPlatform>('Windows')

const filteredClients = computed(() =>
  CLIENT_APPS.filter((app) => app.platforms.includes(activePlatform.value))
)

const publishedBrands = computed(() => getPublishedBrands(BRANDS))

const miniPodiums = computed(() => [
  {
    title: '专线主力推荐',
    sub: 'IPLC / IEPL 晚高峰抗拥堵',
    href: '/rankings/dedicated/',
    badge: '专线',
    items: publishedBrands.value.filter((b) => b.categories.includes('dedicated')).slice(0, 4)
  },
  {
    title: '高性价比优选',
    sub: '月均成本与 1x 倍率兼顾',
    href: '/rankings/value/',
    badge: '省钱',
    items: publishedBrands.value.filter((b) => b.categories.includes('value')).slice(0, 4)
  },
  {
    title: 'AI 工具专用榜',
    sub: 'ChatGPT / Claude / Gemini',
    href: '/rankings/ai/',
    badge: 'AI',
    items: publishedBrands.value.filter((b) => b.categories.includes('ai')).slice(0, 4)
  },
  {
    title: '新收录观察队列',
    sub: '近期新增核验品牌档案',
    href: '/rankings/new/',
    badge: '观察',
    items: publishedBrands.value.filter((b) => b.status === 'monitoring' || b.categories.includes('new')).slice(0, 4)
  }
])

const whyPillars = [
  {
    icon: ShieldCheck,
    title: '独立评测方法',
    desc: '六维权重与测试口径全程公开，所有性能分均须附带测试时间、条件与原始记录来源。'
  },
  {
    icon: Database,
    title: '统一数据结构',
    desc: '品牌、套餐、优惠码与榜单共用单一 TypeScript 数据源，更新一次全站自动同步。'
  },
  {
    icon: Scale,
    title: '公开评分规则',
    desc: '采用 100 分制权重归一化算法；有效实测维度不足 4 项的品牌不参与正式综合排名。'
  },
  {
    icon: FileCheck2,
    title: '套餐透明展示',
    desc: '严格区分首付价、续费价、月付/年付周期与节点流量倍率，杜绝跨周期误导对比。'
  },
  {
    icon: Eye,
    title: '商业合作披露',
    desc: '商业合作展示位与独立编辑排名完全隔离，任何赞助均不能购买、干预或修改评分。'
  },
  {
    icon: RefreshCw,
    title: '持续更新机制',
    desc: '建立数据校验、SEO 审计、死链检测与定期核验流程，淘汰失效信息与过期优惠。'
  }
]
</script>

<template>
  <div class="tz-home">
    <!-- Module 01: Hero -->
    <HeroSection />

    <!-- Module 02: 2027 Core Ranking Board + Right Editorial Sidebar (Flush Top Alignment, No Blank Space Above Sidebar) -->
    <section class="tz-section tz-section-rankings" id="top-rankings">
      <div class="tz-container">
        <div class="tz-board-layout">
          <div class="tz-board-main tz-board-shell jelly-card">
            <div class="tz-board-shell-head">
              <div>
                <div class="tz-board-shell-title-row">
                  <span class="tz-trophy-badge">TOP</span>
                  <h2 class="tz-board-shell-title">2027 梯子推荐榜 TOP 榜单</h2>
                </div>
                <p class="tz-board-shell-desc">
                  支持按默认推荐、参考月均与更新时间实时排序，结合价格区间、线路架构、平台与地区快速筛选。
                </p>
              </div>
              <a href="/rankings/" class="tz-btn tz-btn-soft tz-btn-sm">
                进入总排行榜
                <ArrowRight :size="15" />
              </a>
            </div>

            <RankingBoard :compact="true" :embedded="true" />
          </div>

          <GlobalSidebar />
        </div>
      </div>
    </section>

    <!-- Module 02.5: 4-Column Mini Podium Boards (Rich Density) -->
    <section class="tz-section" id="mini-podiums">
      <div class="tz-container">
        <div class="tz-podium-grid">
          <div v-for="pod in miniPodiums" :key="pod.title" class="tz-podium-card jelly-card">
            <div class="tz-podium-head">
              <div>
                <h3 class="tz-podium-title">{{ pod.title }}</h3>
                <p class="tz-podium-sub">{{ pod.sub }}</p>
              </div>
              <a :href="pod.href" class="tz-pill tz-pill-neutral">{{ pod.badge }} →</a>
            </div>
            <div class="tz-podium-list">
              <a
                v-for="(b, i) in pod.items"
                :key="b.id"
                :href="`/brands/${b.slug}/`"
                class="tz-podium-row"
              >
                <span class="tz-podium-idx tz-num" :class="{ 'is-gold': b.featured }">{{ i + 1 }}</span>
                <img v-if="b.logo" :src="b.logo" :alt="b.name" width="26" height="26" loading="lazy" />
                <span class="tz-podium-name">{{ b.name }}</span>
                <span class="tz-podium-price tz-num">
                  {{ getBrandLowestMonthlyPrice(b.id, PLANS) !== null ? `¥${getBrandLowestMonthlyPrice(b.id, PLANS)}` : b.routes[0] }}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Module 03: 13 Category Rankings -->
    <section class="tz-section" id="category-rankings">
      <div class="tz-container">
        <div class="tz-section-head">
          <div>
            <div class="tz-eyebrow">CATEGORY RANKINGS · 场景细分</div>
            <h2 class="tz-section-title">13 个独立分类排行榜</h2>
            <p class="tz-section-desc">
              每个细分榜单拥有独立评测侧重点、筛选条件与常见问题，而非简单替换标题的重复页面。
            </p>
          </div>
          <a href="/rankings/" class="tz-btn tz-btn-soft tz-btn-sm">
            全部榜单索引 <ArrowRight :size="15" />
          </a>
        </div>

        <div class="tz-cat-grid">
          <a
            v-for="cat in RANKING_CATEGORIES"
            :key="cat.slug"
            :href="`/rankings/${cat.slug}/`"
            class="tz-cat-card jelly-card jelly-card-hover"
          >
            <div class="tz-cat-top">
              <h3 class="tz-cat-title">{{ cat.title }}</h3>
              <span v-if="cat.badge" class="tz-pill tz-pill-neutral">{{ cat.badge }}</span>
            </div>
            <p class="tz-cat-desc">{{ cat.description }}</p>
            <span class="tz-cat-link">
              进入榜单 <ArrowUpRight :size="14" />
            </span>
          </a>
        </div>
      </div>
    </section>

    <!-- Module 04 & 05: Brand Profiles + Plans & Calculator -->
    <section class="tz-section" id="plans-hub">
      <div class="tz-container">
        <div class="tz-section-head">
          <div>
            <div class="tz-eyebrow">PLANS &amp; PRICING · 套餐与成本核算</div>
            <h2 class="tz-section-title">套餐价格、优惠核验与月均计算</h2>
            <p class="tz-section-desc">
              严格区分月付、年付、不限时流量包与节点倍率。所有优惠活动须经核验来源后公开展示。
            </p>
          </div>
          <div class="tz-head-btns">
            <a href="/plans/" class="tz-btn tz-btn-soft tz-btn-sm">套餐数据库</a>
            <a href="/coupons/" class="tz-btn tz-btn-secondary tz-btn-sm">优惠核验中心</a>
          </div>
        </div>

        <PlanCalculator />

        <div class="tz-plan-links-grid">
          <a href="/rankings/monthly/" class="tz-mini-card jelly-card jelly-card-hover">
            <span class="tz-pill tz-pill-neutral">灵活低风险</span>
            <h3>热门月付方案</h3>
            <p>按月付费、随时切换，适合初次验证线路稳定性。</p>
          </a>
          <a href="/rankings/yearly/" class="tz-mini-card jelly-card jelly-card-hover">
            <span class="tz-pill tz-pill-yellow">长周期折算</span>
            <h3>年付方案参考</h3>
            <p>同步展示年付总价与折算月均价，拒绝虚假低价。</p>
          </a>
          <a href="/rankings/cheap/" class="tz-mini-card jelly-card jelly-card-hover">
            <span class="tz-pill tz-pill-green">预算友好</span>
            <h3>低预算入门方案</h3>
            <p>聚焦 10–20 元区间，清晰标注流量与晚高峰边界。</p>
          </a>
          <a href="/brands/" class="tz-mini-card jelly-card jelly-card-hover">
            <span class="tz-pill tz-pill-blue">深度档案</span>
            <h3>品牌评测档案库</h3>
            <p>查阅 20 项标准化品牌评测维度的独立深度报告。</p>
          </a>
        </div>
      </div>
    </section>

    <!-- Module 06: AI Topic Center -->
    <section class="tz-section" id="ai-center">
      <div class="tz-container">
        <div class="tz-section-head">
          <div>
            <div class="tz-eyebrow">AI KNOWLEDGE HUB · 36 款主流 AI 官方直达</div>
            <h2 class="tz-section-title">AI 专题中心与官方导航</h2>
            <p class="tz-section-desc">
              涵盖对话大模型、AI 编程开发、图像视频与音频效率 36 款主流工具，全部配备真实官方 Logo、官网直达入口与网络分流要点。
            </p>
          </div>
          <a href="/ai/" class="tz-btn tz-btn-secondary tz-btn-sm">
            查看全部 36 款 AI 工具 <ArrowRight :size="15" />
          </a>
        </div>

        <AIToolsDirectory :limit="9" />
      </div>
    </section>

    <!-- Module 07: Client Resource Center -->
    <section class="tz-section" id="clients-center">
      <div class="tz-container">
        <div class="tz-section-head">
          <div>
            <div class="tz-eyebrow">CLIENT RESOURCES · 官方渠道核验</div>
            <h2 class="tz-section-title">全平台客户端资源中心</h2>
            <p class="tz-section-desc">
              优先指向官方网站、App Store 与 Google Play，按系统平台快速查看维护活跃的代理客户端。
            </p>
          </div>
          <a href="/clients/" class="tz-btn tz-btn-secondary tz-btn-sm">
            全部客户端与教程 <ArrowRight :size="15" />
          </a>
        </div>

        <!-- Platform Pill Switcher -->
        <div class="tz-platform-tabs" role="tablist" aria-label="按操作系统筛选客户端">
          <button
            v-for="plat in CLIENT_PLATFORMS"
            :key="plat.id"
            type="button"
            role="tab"
            :aria-selected="activePlatform === plat.id"
            class="tz-platform-tab"
            :class="{ 'is-active': activePlatform === plat.id }"
            @click="activePlatform = plat.id"
          >
            <Monitor v-if="plat.id === 'Windows' || plat.id === 'macOS'" :size="15" />
            <Smartphone v-else-if="plat.id === 'iOS' || plat.id === 'Android'" :size="15" />
            <Terminal v-else-if="plat.id === 'Linux'" :size="15" />
            <Router v-else :size="15" />
            <span>{{ plat.label }}</span>
          </button>
        </div>

        <div class="tz-client-grid">
          <article
            v-for="app in filteredClients"
            :key="app.id"
            class="tz-client-card jelly-card jelly-card-hover"
          >
            <div class="tz-client-top">
              <div class="tz-client-badge">
                <img v-if="app.logo" :src="app.logo" :alt="`${app.name} Logo`" width="46" height="46" loading="lazy" />
                <span v-else>{{ app.name.slice(0, 2).toUpperCase() }}</span>
              </div>
              <div class="tz-client-meta">
                <h3 class="tz-client-name">{{ app.name }}</h3>
                <div class="tz-client-pills">
                  <span class="tz-pill" :class="app.isFree ? 'tz-pill-green' : 'tz-pill-yellow'">
                    {{ app.isFree ? '开源 / 免费' : '付费软件' }}
                  </span>
                  <span class="tz-pill tz-pill-neutral">{{ app.platforms.join(' · ') }}</span>
                </div>
              </div>
            </div>

            <p class="tz-client-desc">{{ app.summary }}</p>

            <div class="tz-client-protocols">
              <span v-for="proto in app.protocols.slice(0, 5)" :key="proto" class="tz-proto-tag">{{ proto }}</span>
            </div>

            <div class="tz-client-actions">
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
                使用指南
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Module 08: Latest Magazine Articles -->
    <section class="tz-section" id="latest-articles">
      <div class="tz-container">
        <div class="tz-section-head">
          <div>
            <div class="tz-eyebrow">EDITORIAL &amp; GUIDES · 知识精选</div>
            <h2 class="tz-section-title">最新深度指南与技术文章</h2>
            <p class="tz-section-desc">
              结构化原创内容，覆盖榜单选购方法、客户端配置、AI 网络排障与线路技术解析。
            </p>
          </div>
          <a href="/guides/" class="tz-btn tz-btn-secondary tz-btn-sm">
            浏览知识中心 <ArrowRight :size="15" />
          </a>
        </div>

        <div class="tz-article-grid">
          <a
            v-for="(art, idx) in ARTICLES"
            :key="art.id"
            :href="art.url"
            class="tz-article-card jelly-card jelly-card-hover"
          >
            <!-- Soft Editorial Monochrome Cover -->
            <div class="tz-article-cover">
              <span class="tz-article-index tz-num">0{{ idx + 1 }}</span>
              <span class="tz-pill tz-pill-neutral">{{ art.categoryLabel }}</span>
            </div>
            <div class="tz-article-body">
              <h3 class="tz-article-title">{{ art.title }}</h3>
              <p class="tz-article-summary">{{ art.summary }}</p>
              <div class="tz-article-foot">
                <span class="tz-num">更新于 {{ art.updatedAt }}</span>
                <span><BookOpen :size="13" style="display:inline;vertical-align:-2px;margin-right:4px" />约 {{ art.readingMinutes }} 分钟</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Module 09: Why 2027 TiziRank -->
    <section class="tz-section" id="why-us">
      <div class="tz-container">
        <div class="tz-section-head">
          <div>
            <div class="tz-eyebrow">CORE PRINCIPLES · 为什么选择我们</div>
            <h2 class="tz-section-title">为什么选择 2027 梯子推荐榜</h2>
            <p class="tz-section-desc">
              以数据工程与公开证据重构中文网络服务评测，让每一次选择都有据可查。
            </p>
          </div>
        </div>

        <div class="tz-why-grid">
          <div v-for="item in whyPillars" :key="item.title" class="tz-why-card jelly-card">
            <div class="tz-why-icon">
              <component :is="item.icon" :size="20" />
            </div>
            <h3 class="tz-why-title">{{ item.title }}</h3>
            <p class="tz-why-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Module 10: FAQ -->
    <section class="tz-section" id="faq">
      <div class="tz-container">
        <div class="tz-section-head">
          <div>
            <div class="tz-eyebrow">FAQ · 常见问题</div>
            <h2 class="tz-section-title">关于榜单、评分与使用的常见问题</h2>
          </div>
        </div>
        <FAQAccordion :items="HOME_FAQS" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.tz-section-rankings {
  padding-top: 14px;
}

.tz-board-shell {
  padding: 24px 24px 26px;
}

.tz-board-shell-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 16px;
  margin-bottom: 16px;
  background: linear-gradient(to right, rgba(17, 17, 16, 0.07), rgba(17, 17, 16, 0.02)) bottom / 100% 1px no-repeat;
}

@media (max-width: 720px) {
  .tz-board-shell-head {
    flex-direction: column;
    align-items: flex-start;
  }
}

/* 4-Column Mini Podiums */
.tz-podium-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.tz-podium-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.tz-podium-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.tz-podium-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 800;
  color: var(--color-dark);
}

.tz-podium-sub {
  margin: 3px 0 0;
  font-size: 0.76rem;
  color: var(--color-muted);
}

.tz-podium-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tz-podium-row {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 10px;
  border-radius: 13px;
  background: var(--color-bg);
  transition: background-color var(--duration-fast) ease, transform var(--duration-fast) var(--ease-jelly);
}

.tz-podium-row:hover {
  background: var(--color-surface-soft);
  transform: translateX(2px);
}

.tz-podium-idx {
  width: 20px;
  height: 20px;
  border-radius: 7px;
  background: var(--color-surface-soft);
  color: var(--color-secondary);
  font-size: 0.74rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tz-podium-idx.is-gold {
  background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
  color: #FFFFFF;
}

.tz-podium-row img {
  border-radius: 8px;
  flex-shrink: 0;
  object-fit: cover;
}

.tz-podium-name {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--color-dark);
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tz-podium-price {
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--color-muted);
}

@media (max-width: 1080px) {
  .tz-podium-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .tz-podium-grid {
    grid-template-columns: 1fr;
  }
}

.tz-board-shell-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.tz-trophy-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 3px 9px;
  border-radius: 9px;
  background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
  color: #FFFFFF;
  font-size: 0.72rem;
  font-weight: 850;
  letter-spacing: 0.04em;
}

.tz-board-shell-title {
  margin: 0;
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--color-dark);
}

.tz-board-shell-desc {
  margin: 6px 0 0;
  font-size: 0.875rem;
  color: var(--color-secondary);
}

@media (max-width: 640px) {
  .tz-board-shell {
    padding: 18px 14px 20px;
  }
}

/* Board + Sidebar Layout */
.tz-board-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 330px;
  gap: 24px;
  align-items: start;
}

.tz-board-side {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.tz-side-dark {
  padding: 26px;
}

.tz-side-kicker {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.58);
  margin-bottom: 10px;
}

.tz-side-dark-title {
  margin: 0 0 10px;
  font-size: 1.2rem;
  font-weight: 750;
  color: #FFFFFF;
}

.tz-side-dark-desc {
  margin: 0 0 20px;
  font-size: 0.875rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.78);
}

.tz-side-dark-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  background: #FFFFFF;
  color: var(--color-dark);
  font-size: 0.875rem;
  font-weight: 700;
}

.tz-side-card {
  padding: 22px;
}

.tz-side-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
}

.tz-side-card-title {
  font-size: 0.96rem;
  font-weight: 750;
  color: var(--color-dark);
}

.tz-side-card-text {
  margin: 0 0 14px;
  font-size: 0.855rem;
  line-height: 1.65;
  color: var(--color-secondary);
}

.tz-side-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.855rem;
  font-weight: 700;
  color: var(--color-dark);
}

.tz-side-tools {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tz-tool-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 14px;
  border-radius: 14px;
  background: var(--color-bg);
  font-size: 0.855rem;
  font-weight: 600;
  color: var(--color-primary);
  transition: background-color var(--duration-fast) ease, transform var(--duration-fast) var(--ease-jelly);
}

.tz-tool-row:hover {
  background: var(--color-surface-soft);
  transform: translateX(2px);
}

/* Category Rankings Grid */
.tz-cat-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.tz-cat-card {
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
}

.tz-cat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.tz-cat-title {
  margin: 0;
  font-size: 0.96rem;
  font-weight: 750;
  color: var(--color-dark);
  line-height: 1.35;
}

.tz-cat-desc {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.6;
  color: var(--color-secondary);
}

.tz-cat-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--color-dark);
}

/* Plan Mini Grid */
.tz-head-btns {
  display: flex;
  gap: 10px;
}

.tz-plan-links-grid {
  margin-top: 18px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.tz-mini-card {
  padding: 22px;
}

.tz-mini-card h3 {
  margin: 12px 0 6px;
  font-size: 1.02rem;
  font-weight: 750;
  color: var(--color-dark);
}

.tz-mini-card p {
  margin: 0;
  font-size: 0.845rem;
  line-height: 1.6;
  color: var(--color-secondary);
}

/* AI Grid */
.tz-ai-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.tz-ai-card {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tz-ai-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.tz-ai-arrow {
  color: var(--color-muted);
}

.tz-ai-title {
  margin: 2px 0 0;
  font-size: 1.08rem;
  font-weight: 750;
  color: var(--color-dark);
}

.tz-ai-desc {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.65;
  color: var(--color-secondary);
}

/* Client Section */
.tz-platform-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 22px;
}

.tz-platform-tab {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  background: var(--color-surface);
  color: var(--color-secondary);
  font-size: 0.875rem;
  font-weight: 650;
  box-shadow: var(--shadow-xs);
  transition: all var(--duration-fast) var(--ease-jelly);
}

.tz-platform-tab:hover {
  color: var(--color-dark);
  box-shadow: var(--shadow-soft);
}

.tz-platform-tab.is-active {
  background: var(--color-dark);
  color: #FFFFFF;
  box-shadow: var(--shadow-dark);
}

.tz-client-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.tz-client-card {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
  overflow: hidden;
}

.tz-client-meta {
  min-width: 0;
  flex: 1;
}

.tz-client-pills .tz-pill {
  white-space: normal;
  word-break: break-word;
}

.tz-client-top {
  display: flex;
  align-items: center;
  gap: 14px;
}

.tz-client-badge {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: var(--color-bg);
  color: var(--color-dark);
  font-size: 0.9rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
  box-shadow: var(--shadow-xs);
}

.tz-client-badge img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.tz-client-name {
  margin: 0 0 6px;
  font-size: 1.04rem;
  font-weight: 750;
  color: var(--color-dark);
}

.tz-client-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tz-client-desc {
  margin: 0;
  font-size: 0.87rem;
  line-height: 1.65;
  color: var(--color-secondary);
  flex: 1;
}

.tz-client-protocols {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tz-proto-tag {
  font-size: 0.74rem;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 8px;
  background: var(--color-bg);
  color: var(--color-secondary);
}

.tz-client-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

/* Magazine Article Cards */
.tz-article-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.tz-article-card {
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.tz-article-cover {
  height: 122px;
  padding: 20px 22px;
  background: linear-gradient(135deg, #F0EFEA 0%, #E7E4DC 58%, #F3EAD9 100%);
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.tz-article-index {
  font-size: 2.15rem;
  font-weight: 850;
  line-height: 1;
  background: linear-gradient(135deg, rgba(17, 17, 16, 0.26), rgba(168, 131, 70, 0.28));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.tz-article-body {
  padding: 22px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.tz-article-title {
  margin: 0 0 10px;
  font-size: 1.04rem;
  font-weight: 750;
  line-height: 1.45;
  color: var(--color-dark);
}

.tz-article-summary {
  margin: 0 0 18px;
  font-size: 0.87rem;
  line-height: 1.65;
  color: var(--color-secondary);
  flex: 1;
}

.tz-article-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.78rem;
  color: var(--color-muted);
}

/* Why Us Grid */
.tz-why-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.tz-why-card {
  padding: 26px;
}

.tz-why-icon {
  width: 46px;
  height: 46px;
  border-radius: 15px;
  background: linear-gradient(135deg, #F5EFE3 0%, #EAEAE5 100%);
  color: var(--color-dark);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.06);
}

.tz-why-title {
  margin: 0 0 8px;
  font-size: 1.05rem;
  font-weight: 750;
  color: var(--color-dark);
}

.tz-why-desc {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.68;
  color: var(--color-secondary);
}

@media (max-width: 1080px) {
  .tz-board-layout {
    grid-template-columns: 1fr;
  }
  .tz-cat-grid,
  .tz-plan-links-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .tz-ai-grid,
  .tz-client-grid,
  .tz-article-grid,
  .tz-why-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .tz-cat-grid,
  .tz-plan-links-grid,
  .tz-ai-grid,
  .tz-client-grid,
  .tz-article-grid,
  .tz-why-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
