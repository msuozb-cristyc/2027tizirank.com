<script setup lang="ts">
const columns = [
  {
    title: '榜单与评测',
    links: [
      { label: '梯子推荐选购指南', href: '/recommendations/' },
      { label: '2027 总排行榜', href: '/rankings/' },
      { label: '2027梯子推荐专题', href: '/rankings/2027/' },
      { label: '品牌评测档案', href: '/brands/' },
      { label: '品牌横向对比', href: '/compare/' },
      { label: '套餐价格数据库', href: '/plans/' },
      { label: '排名与评分方法', href: '/methodology/' }
    ]
  },
  {
    title: '专题与资源',
    links: [
      { label: '知识中心', href: '/knowledge/' },
      { label: 'FAQ 60题知识库', href: '/faq/' },
      { label: 'AI 专题中心', href: '/ai/' },
      { label: 'ChatGPT / Claude / Gemini', href: '/ai/chatgpt/' },
      { label: '客户端资源中心', href: '/clients/' },
      { label: '使用教程中心', href: '/guides/' }
    ]
  },
  {
    title: '故障与专题',
    links: [
      { label: '故障排查中心', href: '/troubleshooting/' },
      { label: '问题知识库', href: '/questions/' },
      { label: '海外 ID 专题中心', href: '/overseas-id/' },
      { label: '网络技术与避坑', href: '/safety/' },
      { label: '最新动态 News', href: '/news/' },
      { label: '优惠码核验', href: '/coupons/' }
    ]
  },
  {
    title: '透明与合规',
    links: [
      { label: '关于我们', href: '/about/' },
      { label: '风险说明与免责声明', href: '/disclaimer/' },
      { label: '隐私政策', href: '/privacy/' }
    ]
  }
]
</script>

<template>
  <footer class="tz-footer">
    <div class="tz-container">
      <div class="tz-footer-card jelly-card">
        <div class="tz-footer-top">
          <div class="tz-footer-brand">
            <a href="/" class="tz-footer-logo-row">
              <img src="/logo.svg" alt="2027 TiziRank Logo" width="38" height="38" />
              <div>
                <div class="tz-footer-name">梯子榜</div>
                <div class="tz-footer-sub">2027 TiziRank · 2027tizirank.com</div>
              </div>
            </a>
            <p class="tz-footer-bio">
              独立榜单型博客、品牌资料库与网络知识中心。坚持公开评分口径、证据留痕与商业合作隔离原则，不虚构任何测速、节点数或套餐数据。
            </p>
            <div class="tz-footer-badges">
              <span class="tz-pill tz-pill-neutral">公开评分规则</span>
              <span class="tz-pill tz-pill-neutral">统一数据源</span>
              <span class="tz-pill tz-pill-neutral">独立编辑立场</span>
            </div>
          </div>

          <div class="tz-footer-cols">
            <div v-for="col in columns" :key="col.title" class="tz-footer-col">
              <h3 class="tz-footer-col-title">{{ col.title }}</h3>
              <ul class="tz-footer-list">
                <li v-for="link in col.links" :key="link.href">
                  <a :href="link.href" class="tz-footer-link">{{ link.label }}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="tz-footer-bottom">
          <p class="tz-footer-copy">
            © 2026–2027 梯子榜 (2027 TiziRank). 本站内容仅供网络技术研究、合规跨境办公与信息透明参考，请严格遵守所在国家与地区法律法规。
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.tz-footer {
  padding: 56px 0 36px;
}

.tz-footer-card {
  padding: 44px;
}

.tz-footer-top {
  display: grid;
  grid-template-columns: minmax(260px, 1.2fr) minmax(0, 2fr);
  gap: 48px;
}

.tz-footer-logo-row {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.tz-footer-name {
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--color-dark);
}

.tz-footer-sub {
  font-size: 0.78rem;
  color: var(--color-muted);
}

.tz-footer-bio {
  margin: 0 0 18px;
  font-size: 0.9rem;
  line-height: 1.7;
  color: var(--color-secondary);
}

.tz-footer-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tz-footer-cols {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.tz-footer-col-title {
  margin: 0 0 14px;
  font-size: 0.84rem;
  font-weight: 750;
  color: var(--color-dark);
}

.tz-footer-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.tz-footer-link {
  font-size: 0.875rem;
  color: var(--color-secondary);
}

.tz-footer-link:hover {
  color: var(--color-dark);
}

.tz-footer-bottom {
  margin-top: 36px;
  padding-top: 24px;
  background: linear-gradient(to right, rgba(17, 17, 17, 0.06), rgba(17, 17, 17, 0.02), transparent) top / 100% 1px no-repeat;
}

.tz-footer-copy {
  margin: 0;
  font-size: 0.8125rem;
  color: var(--color-muted);
  line-height: 1.65;
}

@media (max-width: 960px) {
  .tz-footer-card {
    padding: 28px 22px;
  }
  .tz-footer-top {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .tz-footer-cols {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .tz-footer-cols {
    grid-template-columns: 1fr;
  }
}
</style>
