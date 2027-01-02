import { defineConfig } from 'vitepress'
import { fileURLToPath, URL } from 'node:url'

const SITE_URL = 'https://2027tizirank.com'
const SITE_NAME = '梯子榜'
const SITE_NAME_EN = '2027 TiziRank'

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: `:title｜${SITE_NAME}`,
  description:
    '2027 年机场与梯子推荐排行榜，提供独立评测方法、套餐透明对比、线路技术分析、AI 专题、客户端资源与故障排查指南。',
  cleanUrls: true,
  lastUpdated: true,
  appearance: false,
  srcExclude: ['GITHUB-DUAL-ACCOUNT-AUTH.md'],
  sitemap: {
    hostname: SITE_URL
  },
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: 'any' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48x48.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon-192x192.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
    ['link', { rel: 'manifest', href: '/site.webmanifest' }],
    ['meta', { name: 'keywords', content: '梯子推荐,2027梯子推荐,梯子权威排名榜单,梯子选购指南,梯子榜' }],
    ['meta', { name: 'theme-color', content: '#F7F7F6' }],
    ['meta', { property: 'og:site_name', content: `${SITE_NAME} (${SITE_NAME_EN})` }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    [
      'link',
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com'
      }
    ],
    [
      'link',
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: ''
      }
    ],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+SC:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@600;700&display=swap'
      }
    ]
  ],
  transformHead({ pageData }) {
    const heads: [string, Record<string, string>, string?][] = []
    const relativePath = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '')
    const normalizedPath = relativePath ? `/${relativePath.replace(/\/$/, '')}/` : '/'
    const canonicalUrl = `${SITE_URL}${normalizedPath}`

    heads.push(['link', { rel: 'canonical', href: canonicalUrl }])
    heads.push(['meta', { name: 'robots', content: 'index, follow, max-image-preview:large' }])
    heads.push(['meta', { property: 'og:url', content: canonicalUrl }])
    heads.push(['meta', { property: 'og:image', content: `${SITE_URL}/logo-512.png` }])

    const pageTitle = pageData.frontmatter.title || pageData.title || SITE_NAME
    const pageDesc =
      pageData.frontmatter.description ||
      pageData.description ||
      '2027 年机场与梯子推荐排行榜，独立评测、套餐对比、线路分析与网络使用指南。'

    heads.push(['meta', { property: 'og:title', content: pageTitle }])
    heads.push(['meta', { property: 'og:description', content: pageDesc }])
    heads.push(['meta', { name: 'twitter:title', content: pageTitle }])
    heads.push(['meta', { name: 'twitter:description', content: pageDesc }])

    const segmentNames: Record<string, string> = {
      rankings: '梯子排行榜',
      brands: '品牌评测',
      compare: '品牌对比',
      plans: '套餐价格',
      coupons: '优惠码',
      ai: 'AI 专题',
      clients: '客户端资源',
      guides: '教程中心',
      troubleshooting: '故障排查',
      safety: '网络科普',
      methodology: '评测方法',
      news: '最新动态',
      about: '关于我们',
      privacy: '隐私政策',
      disclaimer: '风险说明',
      basics: '新手入门',
      windows: 'Windows',
      macos: 'macOS',
      ios: 'iOS',
      android: 'Android',
      linux: 'Linux',
      advanced: '通用进阶',
      subscription: '订阅与配置',
      network: '网络连接',
      questions: '问题库中心',
      beginner: '新手入门',
      airport: '机场选购',
      streaming: '流媒体问题',
      security: '安全与隐私',
      'overseas-id': '海外 ID 专题',
      'apple-id': '海外 Apple ID',
      'us-apple-id': '美区 Apple ID',
      'jp-apple-id': '日区 Apple ID',
      'hk-apple-id': '港区 Apple ID',
      'account-security': '账号安全',
      payment: '付款与礼品卡',
      'google-account': 'Google 账号',
      recommendations: '梯子推荐',
      knowledge: '知识中心',
      faq: 'FAQ 知识中心'
    }

    // Structured data: Organization & WebSite on homepage, BreadcrumbList + Article on inner pages
    if (normalizedPath === '/') {
      const orgSchema = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: SITE_NAME,
            alternateName: SITE_NAME_EN,
            url: SITE_URL,
            logo: `${SITE_URL}/logo.svg`
          },
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            url: SITE_URL,
            name: SITE_NAME,
            inLanguage: 'zh-CN',
            publisher: { '@id': `${SITE_URL}/#organization` }
          }
        ]
      }
      heads.push(['script', { type: 'application/ld+json' }, JSON.stringify(orgSchema)])
    } else {
      const segments = normalizedPath.split('/').filter(Boolean)
      const breadcrumbItems = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` }
      ]
      let acc = ''
      segments.forEach((seg, idx) => {
        acc += `/${seg}`
        const isLast = idx === segments.length - 1
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: idx + 2,
          name: isLast ? pageTitle.split('｜')[0].trim() : (segmentNames[seg] || seg),
          item: `${SITE_URL}${acc}/`
        })
      })

      const graph: Record<string, unknown>[] = [
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems
        }
      ]

      const isUtility = ['/privacy/', '/disclaimer/', '/about/'].includes(normalizedPath)
      if (!isUtility) {
        const updatedAt = String(pageData.frontmatter.updatedAt || '2026-12-28').slice(0, 10)
        graph.push({
          '@type': 'Article',
          headline: pageTitle,
          description: pageDesc,
          inLanguage: 'zh-CN',
          mainEntityOfPage: canonicalUrl,
          datePublished: updatedAt,
          dateModified: updatedAt,
          author: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: SITE_URL
          },
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: SITE_URL,
            logo: {
              '@type': 'ImageObject',
              url: `${SITE_URL}/logo-512.png`
            }
          }
        })
      }

      heads.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
      ])
    }

    return heads
  },
  vite: {
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('../../src', import.meta.url)),
        '@data': fileURLToPath(new URL('../../data', import.meta.url)),
        '@theme': fileURLToPath(new URL('./theme', import.meta.url))
      }
    }
  }
})
