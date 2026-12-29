export type KeywordTier = 'core' | 'secondary' | 'longtail'

export type LongTailGroup =
  | 'core'
  | 'brand'
  | 'price'
  | 'tutorial'
  | 'client'
  | 'troubleshooting'
  | 'ai'
  | 'streaming'
  | 'device'

export type TrackingStatus = 'TRACKING_BASELINE' | 'OBSERVED_GSC' | 'OBSERVED_BING' | 'OPTIMIZING'

export interface TrackedKeyword {
  id: string
  keyword: string
  tier: KeywordTier
  group: LongTailGroup
  targetUrl: string
  searchIntent: 'commercial' | 'informational' | 'transactional' | 'navigational'
  googleRank: number | null
  bingRank: number | null
  impressions28d: number | null
  clicks28d: number | null
  ctr: number | null
  status: TrackingStatus
  lastObservedAt: string | null
  notes?: string
}

/**
 * 2027梯子推荐榜｜90 天搜索增长关键词监测库（DAY 01 基线：2026-12-29）
 *
 * 真实性红线：
 * 1. 所有 googleRank / bingRank / impressions28d / clicks28d / ctr 在未接入真实 GSC / Bing 导出数据前严格保持 null，绝不虚构。
 * 2. 每个核心词仅绑定唯一目标规范 URL，避免站内关键词蚕食。
 */
export const GROWTH_BASELINE_DATE = '2026-12-29'

export const CORE_TRACKED_KEYWORDS: TrackedKeyword[] = [
  {
    id: 'kw-core-01',
    keyword: '梯子推荐',
    tier: 'core',
    group: 'core',
    targetUrl: 'https://2027tizirank.com/',
    searchIntent: 'commercial',
    googleRank: null,
    bingRank: null,
    impressions28d: null,
    clicks28d: null,
    ctr: null,
    status: 'TRACKING_BASELINE',
    lastObservedAt: null,
    notes: '首页核心权重词，承接长期综合梯子推荐与权威排名榜单需求'
  },
  {
    id: 'kw-core-02',
    keyword: '2027梯子推荐',
    tier: 'core',
    group: 'core',
    targetUrl: 'https://2027tizirank.com/rankings/2027/',
    searchIntent: 'commercial',
    googleRank: null,
    bingRank: null,
    impressions28d: null,
    clicks28d: null,
    ctr: null,
    status: 'TRACKING_BASELINE',
    lastObservedAt: null,
    notes: '2027 年度核心支柱专题，承接年度协议演进、三大运营商选型与成本模型'
  },
  {
    id: 'kw-core-03',
    keyword: '梯子排行榜',
    tier: 'core',
    group: 'core',
    targetUrl: 'https://2027tizirank.com/rankings/',
    searchIntent: 'commercial',
    googleRank: null,
    bingRank: null,
    impressions28d: null,
    clicks28d: null,
    ctr: null,
    status: 'TRACKING_BASELINE',
    lastObservedAt: null,
    notes: '全站总排行榜，承接 15 家品牌多条件实时筛选与梯队总览'
  },
  {
    id: 'kw-core-04',
    keyword: '梯子排名',
    tier: 'core',
    group: 'core',
    targetUrl: 'https://2027tizirank.com/rankings/',
    searchIntent: 'commercial',
    googleRank: null,
    bingRank: null,
    impressions28d: null,
    clicks28d: null,
    ctr: null,
    status: 'TRACKING_BASELINE',
    lastObservedAt: null,
    notes: '与总排行榜同意图簇，由总榜正文与评测方法论协同承接'
  },
  {
    id: 'kw-core-05',
    keyword: '机场推荐',
    tier: 'core',
    group: 'core',
    targetUrl: 'https://2027tizirank.com/rankings/dedicated/',
    searchIntent: 'commercial',
    googleRank: null,
    bingRank: null,
    impressions28d: null,
    clicks28d: null,
    ctr: null,
    status: 'TRACKING_BASELINE',
    lastObservedAt: null,
    notes: '结合专线机场榜与总榜协同承接'
  },
  {
    id: 'kw-core-06',
    keyword: '稳定梯子推荐',
    tier: 'core',
    group: 'core',
    targetUrl: 'https://2027tizirank.com/rankings/stability/',
    searchIntent: 'commercial',
    googleRank: null,
    bingRank: null,
    impressions28d: null,
    clicks28d: null,
    ctr: null,
    status: 'TRACKING_BASELINE',
    lastObservedAt: null
  },
  {
    id: 'kw-core-07',
    keyword: '便宜梯子推荐',
    tier: 'core',
    group: 'core',
    targetUrl: 'https://2027tizirank.com/rankings/cheap/',
    searchIntent: 'commercial',
    googleRank: null,
    bingRank: null,
    impressions28d: null,
    clicks28d: null,
    ctr: null,
    status: 'TRACKING_BASELINE',
    lastObservedAt: null
  },
  {
    id: 'kw-core-08',
    keyword: '性价比机场',
    tier: 'core',
    group: 'core',
    targetUrl: 'https://2027tizirank.com/rankings/value/',
    searchIntent: 'commercial',
    googleRank: null,
    bingRank: null,
    impressions28d: null,
    clicks28d: null,
    ctr: null,
    status: 'TRACKING_BASELINE',
    lastObservedAt: null
  },
  {
    id: 'kw-core-09',
    keyword: '梯子评测',
    tier: 'core',
    group: 'core',
    targetUrl: 'https://2027tizirank.com/brands/',
    searchIntent: 'commercial',
    googleRank: null,
    bingRank: null,
    impressions28d: null,
    clicks28d: null,
    ctr: null,
    status: 'TRACKING_BASELINE',
    lastObservedAt: null,
    notes: '品牌评测库（横向双列卡片），串联 15 家品牌独立档案'
  },
  {
    id: 'kw-core-10',
    keyword: '梯子软件推荐',
    tier: 'core',
    group: 'client',
    targetUrl: 'https://2027tizirank.com/clients/',
    searchIntent: 'informational',
    googleRank: null,
    bingRank: null,
    impressions28d: null,
    clicks28d: null,
    ctr: null,
    status: 'TRACKING_BASELINE',
    lastObservedAt: null,
    notes: '全平台客户端资源中心，覆盖 10 款官方正版下载渠道'
  }
]

export const LONGTAIL_KEYWORD_CLUSTERS: Record<
  Exclude<LongTailGroup, 'core'>,
  { label: string; hubUrl: string; sampleKeywords: string[] }
> = {
  brand: {
    label: '品牌词',
    hubUrl: 'https://2027tizirank.com/brands/',
    sampleKeywords: [
      '边缘节点评测',
      'EdgeNova 优惠码 xk808',
      '极连云套餐',
      '光年梯 Hysteria2',
      '速界 IEPL 专线',
      '快狸月付'
    ]
  },
  price: {
    label: '价格与套餐词',
    hubUrl: 'https://2027tizirank.com/plans/',
    sampleKeywords: [
      '机场套餐价格对比',
      '月付机场推荐',
      '不限时流量包机场',
      '机场流量倍率怎么算',
      '2027 机场优惠码'
    ]
  },
  tutorial: {
    label: '教程词',
    hubUrl: 'https://2027tizirank.com/guides/',
    sampleKeywords: [
      '机场是什么',
      '什么是订阅链接',
      'Windows 11 网络客户端教程',
      'macOS 网络客户端配置',
      '多设备代理协同指南'
    ]
  },
  client: {
    label: '客户端词',
    hubUrl: 'https://2027tizirank.com/clients/',
    sampleKeywords: [
      'Clash Verge Rev 下载与教程',
      'Mihomo Party 使用教程',
      'Shadowrocket 小火箭教程',
      'v2rayN 配置教程',
      'v2rayNG 使用指南',
      'sing-box Linux 教程'
    ]
  },
  troubleshooting: {
    label: '故障排查词',
    hubUrl: 'https://2027tizirank.com/troubleshooting/',
    sampleKeywords: [
      '订阅更新失败怎么办',
      'Windows 系统代理失效',
      'Shadowrocket 无法连接',
      'Android 代理锁屏断连',
      'DNS 解析异常排查',
      '晚高峰梯子变慢怎么办'
    ]
  },
  ai: {
    label: 'AI 场景词',
    hubUrl: 'https://2027tizirank.com/rankings/ai/',
    sampleKeywords: [
      'ChatGPT 梯子推荐',
      'Claude 防风控网络配置',
      'Gemini 地区不可用排查',
      'Claude Code CLI 终端代理',
      'AI 分流规则教程'
    ]
  },
  streaming: {
    label: '流媒体场景词',
    hubUrl: 'https://2027tizirank.com/rankings/streaming/',
    sampleKeywords: [
      '流媒体解锁机场排行',
      'YouTube 4K 梯子流量计算',
      '1x 倍率流媒体专线'
    ]
  },
  device: {
    label: '设备词',
    hubUrl: 'https://2027tizirank.com/guides/basics/client-selection/',
    sampleKeywords: [
      '手机梯子推荐',
      '电脑梯子推荐',
      'iPhone 代理客户端安装',
      'Android 梯子分应用代理',
      'OpenWrt 软路由透明代理'
    ]
  }
}
