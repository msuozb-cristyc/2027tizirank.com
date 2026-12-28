import type { ArticleMeta } from '../src/types'

/**
 * 已发布知识文章索引（与真实 Markdown 页面一一对应，绝不列出未建成的空链接）
 */
export const ARTICLES: ArticleMeta[] = [
  {
    id: 'art-01',
    slug: '2027-ranking-guide',
    url: '/rankings/2027/',
    title: '2027 梯子推荐榜：年度综合排行榜与独立评测标准',
    category: 'ranking',
    categoryLabel: '排行榜与选购',
    summary: '系统解读 2027 年度六维评分权重、数据核验机制以及不同预算与使用场景的科学选购框架。',
    updatedAt: '2026-12-28',
    readingMinutes: 10,
    featured: true,
    primaryKeyword: '2027梯子推荐'
  },
  {
    id: 'art-02',
    slug: 'methodology',
    url: '/methodology/',
    title: '2027 TiziRank 评分方法论：六维归一化算法与证据留痕规范',
    category: 'tech-safety',
    categoryLabel: '评测标准',
    summary: '公开说明稳定性、晚高峰、延迟、吞吐、节点覆盖与性价比的权重设计与反造假红线。',
    updatedAt: '2026-12-28',
    readingMinutes: 8,
    featured: true,
    primaryKeyword: '梯子评测标准'
  },
  {
    id: 'art-03',
    slug: 'clash-verge-rev',
    url: '/clients/clash-verge-rev/',
    title: 'Clash Verge Rev 完整使用指南：下载、订阅导入与 TUN 分流配置',
    category: 'client',
    categoryLabel: '客户端教程',
    summary: '面向 Windows / macOS / Linux 用户的 Clash Verge Rev 标准化安装、安全订阅导入与常见故障排查。',
    updatedAt: '2026-12-28',
    readingMinutes: 9,
    featured: true,
    primaryKeyword: 'Clash Verge Rev 教程'
  },
  {
    id: 'art-04',
    slug: 'ai-troubleshooting',
    url: '/ai/troubleshooting/',
    title: 'AI 服务连接异常的常见原因与分步排查清单',
    category: 'ai',
    categoryLabel: 'AI 专题',
    summary: '针对 ChatGPT、Claude、Gemini 的地区限制、出口 IP 风控与 DNS 泄漏问题提供结构化定位方法。',
    updatedAt: '2026-12-28',
    readingMinutes: 8,
    featured: true,
    primaryKeyword: 'AI 网络问题排查'
  },
  {
    id: 'art-05',
    slug: 'subscription-import',
    url: '/guides/subscription-import/',
    title: '机场订阅链接是什么？全平台客户端导入与安全保管指南',
    category: 'guide',
    categoryLabel: '使用教程',
    summary: '讲清楚订阅链接的工作原理、不同客户端格式差异以及订阅泄露后的应急重置步骤。',
    updatedAt: '2026-12-28',
    readingMinutes: 7,
    featured: true,
    primaryKeyword: '机场订阅链接导入'
  },
  {
    id: 'art-06',
    slug: 'iepl-vs-iplc',
    url: '/safety/iepl-vs-iplc/',
    title: 'IEPL、IPLC、CN2 与公网中转线路有什么区别？',
    category: 'tech-safety',
    categoryLabel: '网络技术',
    summary: '用通俗结构拆解各类跨境传输线路的底层机制、晚高峰表现差异与常见营销话术辨别。',
    updatedAt: '2026-12-28',
    readingMinutes: 9,
    featured: true,
    primaryKeyword: 'IEPL IPLC 区别'
  }
]
