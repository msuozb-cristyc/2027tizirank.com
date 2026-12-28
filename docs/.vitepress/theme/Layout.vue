<script setup lang="ts">
import { ref, computed } from 'vue'
import { useData, useRoute } from 'vitepress'
import Header from './components/Header.vue'
import MobileNavigation from './components/MobileNavigation.vue'
import Footer from './components/Footer.vue'
import SearchDialog from './components/SearchDialog.vue'
import HomePage from './components/HomePage.vue'
import Breadcrumb from './components/Breadcrumb.vue'
import GlobalSidebar from './components/GlobalSidebar.vue'
import AmbientBackdrop from './components/AmbientBackdrop.vue'

const { frontmatter, page } = useData()
const route = useRoute()

const searchOpen = ref(false)
const mobileOpen = ref(false)

const isHome = computed(() => frontmatter.value.layout === 'home')
const isNotFound = computed(() => page.value.isNotFound)

const formattedUpdatedAt = computed(() => {
  const raw = frontmatter.value.updatedAt
  if (!raw) return ''
  return String(raw).slice(0, 10)
})

const breadcrumbs = computed(() => {
  const raw = route.path.replace(/^\/|\/$/g, '')
  if (!raw) return []
  const parts = raw.split('/')
  const labelMap: Record<string, string> = {
    rankings: '梯子排行榜',
    brands: '品牌评测',
    compare: '品牌对比',
    plans: '套餐价格',
    coupons: '优惠核验',
    ai: 'AI 专题',
    clients: '客户端资源',
    guides: '使用教程',
    troubleshooting: '故障排查',
    safety: '网络技术与避坑',
    methodology: '评测方法论',
    news: '最新动态',
    about: '关于我们',
    privacy: '隐私政策',
    disclaimer: '风险说明'
  }
  const items: { label: string; href?: string }[] = []
  let acc = ''
  parts.forEach((seg, idx) => {
    acc += `/${seg}`
    const isLast = idx === parts.length - 1
    items.push({
      label: isLast && frontmatter.value.title ? frontmatter.value.title : (labelMap[seg] || seg),
      href: isLast ? undefined : `${acc}/`
    })
  })
  return items
})
</script>

<template>
  <div class="tz-app">
    <AmbientBackdrop />
    <Header @open-search="searchOpen = true" @open-mobile="mobileOpen = true" />

    <main class="tz-main" data-pagefind-body>
      <!-- Flagship Home -->
      <HomePage v-if="isHome" />

      <!-- 404 Page -->
      <section v-else-if="isNotFound" class="tz-section">
        <div class="tz-container">
          <div class="tz-notfound jelly-card">
            <div class="tz-notfound-code tz-num">404</div>
            <h1>未找到该页面</h1>
            <p>您访问的地址可能已移动或尚未收录。请返回首页或查看完整排行榜。</p>
            <div class="tz-notfound-actions">
              <a href="/" class="tz-btn tz-btn-primary">返回首页</a>
              <a href="/rankings/" class="tz-btn tz-btn-soft">查看排行榜</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Editorial / Hub / Ranking Document Page with Sitewide GlobalSidebar -->
      <section v-else class="tz-doc-section">
        <div class="tz-container">
          <div class="tz-doc-grid">
            <div class="tz-doc-shell jelly-card">
              <Breadcrumb :items="breadcrumbs" />

              <div v-if="frontmatter.categoryLabel || formattedUpdatedAt" class="tz-doc-meta">
                <span v-if="frontmatter.categoryLabel" class="tz-pill tz-pill-neutral">
                  {{ frontmatter.categoryLabel }}
                </span>
                <span v-if="formattedUpdatedAt" class="tz-doc-date tz-num">
                  最近核验更新：{{ formattedUpdatedAt }}
                </span>
              </div>

              <div class="tz-prose">
                <Content />
              </div>
            </div>

            <GlobalSidebar />
          </div>
        </div>
      </section>
    </main>

    <Footer />

    <MobileNavigation
      :open="mobileOpen"
      @close="mobileOpen = false"
      @open-search="searchOpen = true"
    />
    <SearchDialog :open="searchOpen" @close="searchOpen = false" />
  </div>
</template>

<style scoped>
.tz-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.tz-main {
  flex: 1;
}

.tz-doc-section {
  padding: 24px 0 40px;
}

.tz-doc-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 316px;
  gap: 24px;
  align-items: start;
}

.tz-doc-shell {
  padding: 36px 40px;
  min-width: 0;
}

@media (max-width: 1080px) {
  .tz-doc-grid {
    grid-template-columns: 1fr;
  }
}

.tz-doc-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.tz-doc-date {
  font-size: 0.84rem;
  color: var(--color-muted);
}

.tz-notfound {
  padding: 64px 28px;
  text-align: center;
  max-width: 580px;
  margin: 40px auto;
}

.tz-notfound-code {
  font-size: 4rem;
  font-weight: 850;
  color: rgba(17, 17, 17, 0.14);
  line-height: 1;
  margin-bottom: 12px;
}

.tz-notfound h1 {
  margin: 0 0 10px;
  font-size: 1.6rem;
}

.tz-notfound p {
  margin: 0 0 24px;
  color: var(--color-secondary);
}

.tz-notfound-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

@media (max-width: 768px) {
  .tz-doc-shell {
    padding: 24px 20px;
    border-radius: 22px;
  }
}
</style>
