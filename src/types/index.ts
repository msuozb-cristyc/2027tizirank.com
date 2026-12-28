export type AuditStatus = 'PUBLISHED' | 'REVIEW_REQUIRED' | 'NOT_RUN' | 'ARCHIVED'

export type ServiceStatus = 'active' | 'monitoring' | 'warning' | 'unverified'

export type BillingCycle = 'monthly' | 'quarterly' | 'semiannual' | 'yearly' | 'onetime' | 'pay_as_you_go'

export type RouteType = 'IEPL' | 'IPLC' | 'CN2' | 'BGP' | 'Relay' | 'Direct'

export type ClientPlatform = 'Windows' | 'macOS' | 'iOS' | 'Android' | 'Linux' | 'Router'

export type RatingDimensionKey =
  | 'stability'
  | 'peakPerformance'
  | 'latency'
  | 'throughput'
  | 'nodeCoverage'
  | 'value'

export interface RatingDimensionValue {
  key: RatingDimensionKey
  label: string
  weight: number
  score: number | null
  testedAt?: string
  testCondition?: string
  sourceId?: string
}

export interface RankingHistoryItem {
  date: string
  rank: number
  score: number
  delta?: number
  reason?: string
}

export interface EvidenceRecord {
  id: string
  title: string
  type: 'official_doc' | 'test_log' | 'pricing_snapshot' | 'public_notice'
  recordedAt: string
  condition?: string
  sourceId: string
  summary: string
}

export interface BrandRecord {
  id: string
  slug: string
  name: string
  englishName?: string
  featured?: boolean
  logo?: string
  description: string
  summaryBadge?: string
  officialUrl?: string
  promotionUrl?: string
  promotionUrls?: string[]
  status: ServiceStatus
  auditStatus: AuditStatus
  nodeCount?: number | null
  regions: string[]
  protocols: string[]
  clients: ClientPlatform[]
  routes: RouteType[]
  categories: string[]
  tags: string[]
  highlights?: string[]
  referencePriceNote?: string
  couponCode?: string
  pros?: string[]
  cons?: string[]
  suitableFor?: string[]
  notSuitableFor?: string[]
  dimensions: RatingDimensionValue[]
  rankingHistory: RankingHistoryItem[]
  evidence: EvidenceRecord[]
  sourceIds: string[]
  lastUpdated: string
  disclosure?: string
}

export interface PlanRecord {
  planId: string
  brandId: string
  planName: string
  price: number
  originalPrice?: number
  renewalPrice?: number
  currency: 'CNY' | 'USD' | 'HKD'
  billingCycle: BillingCycle
  trafficGB: number | null
  resetRule: string
  rollover: boolean
  multiplier?: string
  deviceLimit?: number | null
  couponCode?: string
  couponScope?: string
  couponExpiry?: string
  sourceId: string
  lastVerified: string
  auditStatus: AuditStatus
}

export interface CouponRecord {
  couponId: string
  brandId: string
  code: string
  discountLabel: string
  scope: string
  expiry?: string
  sourceId: string
  lastVerified: string
  auditStatus: AuditStatus
}

export interface RankingCategory {
  slug: string
  title: string
  shortTitle: string
  h1: string
  description: string
  intro: string
  methodologyNote: string
  badge?: string
  icon: string
  defaultSort: 'score' | 'price' | 'updated'
  filterTag?: string
  faq: { q: string; a: string }[]
}

export interface ClientDownloadChannel {
  label: string
  url: string
  channelType: 'official' | 'appstore' | 'googleplay' | 'store' | 'github'
  verified: boolean
}

export interface ClientAppRecord {
  id: string
  slug: string
  name: string
  logo?: string
  core?: string
  badge?: string
  platforms: ClientPlatform[]
  summary: string
  protocols: string[]
  maintenanceStatus: 'active' | 'maintained' | 'paid'
  isFree: boolean
  pricingNote?: string
  version?: string | null
  downloads: ClientDownloadChannel[]
  guideUrl?: string
  highlights: string[]
}

export interface AIToolRecord {
  id: string
  name: string
  category: 'chat' | 'coding' | 'media' | 'audio'
  categoryLabel: string
  logo: string
  officialUrl: string
  entryNote: string
  networkTip: string
  guideUrl: string
}

export interface AITopicItem {
  slug: string
  name: string
  category: 'model' | 'tools' | 'tutorial' | 'troubleshooting' | 'security'
  summary: string
  officialUrl?: string
  url: string
  tag: string
}

export interface ArticleMeta {
  id: string
  slug: string
  url: string
  title: string
  category: 'ranking' | 'brand-plan' | 'client' | 'ai' | 'guide' | 'troubleshooting' | 'tech-safety'
  categoryLabel: string
  summary: string
  updatedAt: string
  readingMinutes: number
  featured?: boolean
  primaryKeyword: string
}

export interface SourceRecord {
  id: string
  name: string
  url?: string
  type: 'official' | 'store' | 'documentation' | 'internal_test'
  checkedAt: string
  notes?: string
}

export interface SeoMapEntry {
  pageId: string
  url: string
  pageType: 'home' | 'ranking' | 'brand' | 'plan' | 'compare' | 'ai' | 'client' | 'article' | 'legal'
  primaryKeyword: string
  secondaryKeywords: string[]
  searchIntent: 'commercial' | 'informational' | 'navigational' | 'transactional'
  parentPage: string
  relatedBrands: string[]
  relatedArticles: string[]
  internalLinkTargets: string[]
  contentStatus: AuditStatus
  publishDate: string
  updateDate: string
}
