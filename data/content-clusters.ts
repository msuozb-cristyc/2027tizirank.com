export interface ContentCluster {
  id: string
  name: string
  pillarUrl: string
  hubUrls: string[]
  description: string
}

/**
 * 全站 6 大语义内容集群映射（用于语义内链与覆盖率审计）
 */
export const CONTENT_CLUSTERS: ContentCluster[] = [
  {
    id: 'cluster-rankings',
    name: '核心榜单与品牌评测集群',
    pillarUrl: '/',
    hubUrls: ['/rankings/', '/rankings/2027/', '/brands/', '/compare/', '/plans/', '/coupons/'],
    description: '承接梯子推荐、2027梯子推荐、梯子排行榜、稳定/便宜/性价比机场及品牌词。'
  },
  {
    id: 'cluster-questions',
    name: '问题知识库集群（V2.0 新增）',
    pillarUrl: '/questions/',
    hubUrls: [
      '/questions/beginner/',
      '/questions/airport/',
      '/questions/clients/',
      '/questions/windows/',
      '/questions/macos/',
      '/questions/android/',
      '/questions/ios/',
      '/questions/subscription/',
      '/questions/ai/',
      '/questions/streaming/',
      '/questions/security/',
      '/questions/troubleshooting/'
    ],
    description: '承接问答型长尾搜索意图，并与教程中心、故障中心和榜单形成双向内链。'
  },
  {
    id: 'cluster-overseas-id',
    name: '海外 ID 专题集群（V2.0 新增）',
    pillarUrl: '/overseas-id/',
    hubUrls: [
      '/overseas-id/apple-id/',
      '/overseas-id/us-apple-id/',
      '/overseas-id/jp-apple-id/',
      '/overseas-id/hk-apple-id/',
      '/overseas-id/account-security/',
      '/overseas-id/payment/',
      '/overseas-id/troubleshooting/',
      '/overseas-id/google-account/'
    ],
    description: '承接海外 Apple ID（美/日/港）、合规注册、2FA 安全、官方礼品卡及 Google 账号地区搜索需求。'
  },
  {
    id: 'cluster-guides',
    name: '全平台使用教程集群',
    pillarUrl: '/guides/',
    hubUrls: [
      '/guides/basics/',
      '/guides/windows/',
      '/guides/macos/',
      '/guides/ios/',
      '/guides/android/',
      '/guides/linux/',
      '/guides/advanced/'
    ],
    description: '30 篇 ≥3000 字独立实操教程，覆盖五大操作系统与主流开源客户端。'
  },
  {
    id: 'cluster-troubleshooting',
    name: '故障排查集群',
    pillarUrl: '/troubleshooting/',
    hubUrls: [
      '/troubleshooting/subscription/',
      '/troubleshooting/windows/',
      '/troubleshooting/macos/',
      '/troubleshooting/ios/',
      '/troubleshooting/android/',
      '/troubleshooting/linux/',
      '/troubleshooting/network/'
    ],
    description: '30 篇 ≥3000 字排障指南，覆盖订阅、系统代理、权限与高延迟丢包。'
  },
  {
    id: 'cluster-ai-clients',
    name: 'AI 专题与客户端资源集群',
    pillarUrl: '/ai/',
    hubUrls: ['/clients/', '/ai/chatgpt/', '/ai/claude/', '/ai/gemini/', '/ai/tutorials/', '/ai/troubleshooting/'],
    description: '36 款 AI 工具官网导航、10 款官方正版客户端与防风控分流配置。'
  }
]
