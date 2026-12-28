import type { BrandRecord, PlanRecord, RatingDimensionValue } from '../types'

/**
 * 2027 TiziRank 评分归一化计算引擎
 * 规则：
 * 1. 仅统计有真实数值且具备 evidence/sourceId 的有效维度
 * 2. 有效维度按权重重新归一化为 100 分制
 * 3. 有效维度少于 4 个时，不生成正式综合评分（返回 null），避免用残缺数据误导排名
 */
export function computeNormalizedScore(dimensions: RatingDimensionValue[]): {
  score: number | null
  validDimensions: RatingDimensionValue[]
  isEligibleForRanking: boolean
} {
  const validDimensions = dimensions.filter(
    (d) => typeof d.score === 'number' && d.score >= 0 && d.score <= 100 && Boolean(d.sourceId)
  )

  if (validDimensions.length < 4) {
    return {
      score: null,
      validDimensions,
      isEligibleForRanking: false
    }
  }

  const totalWeight = validDimensions.reduce((sum, d) => sum + d.weight, 0)
  if (totalWeight <= 0) {
    return { score: null, validDimensions, isEligibleForRanking: false }
  }

  const weighted = validDimensions.reduce((sum, d) => {
    return sum + (d.score as number) * (d.weight / totalWeight)
  }, 0)

  return {
    score: Math.round(weighted * 100) / 100,
    validDimensions,
    isEligibleForRanking: true
  }
}

/**
 * 统一月均价格计算器
 * 严禁将年付总价直接等同于月付价格；仅对周期明确且已发布的套餐进行换算
 */
export function computeMonthlyEquivalent(plan: PlanRecord): number | null {
  switch (plan.billingCycle) {
    case 'monthly':
      return plan.price
    case 'quarterly':
      return Math.round((plan.price / 3) * 100) / 100
    case 'semiannual':
      return Math.round((plan.price / 6) * 100) / 100
    case 'yearly':
      return Math.round((plan.price / 12) * 100) / 100
    case 'onetime':
    case 'pay_as_you_go':
      return null
  }
}

/**
 * 流量性价比计算（每 100GB 单价）
 */
export function computeCostPer100GB(plan: PlanRecord): number | null {
  if (!plan.trafficGB || plan.trafficGB <= 0) return null
  const monthlyPrice = computeMonthlyEquivalent(plan)
  if (monthlyPrice === null) {
    return Math.round((plan.price / (plan.trafficGB / 100)) * 100) / 100
  }
  return Math.round((monthlyPrice / (plan.trafficGB / 100)) * 100) / 100
}

export function getPublishedBrands(brands: BrandRecord[]): BrandRecord[] {
  return brands.filter((b) => b.auditStatus === 'PUBLISHED')
}

/**
 * 基于种子字符串的确定性伪随机排序（避免 SSR/CSR 水合不一致）
 * 规则：全站主推品牌（边缘节点）永远锁定第 1 位，其余品牌按 seedKey 做差异化随机重排
 */
function hashSeed(input: string): number {
  let h = 2166136261 >>> 0
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function orderBrandsWithFeaturedFirst(
  brands: BrandRecord[],
  seedKey = 'default'
): BrandRecord[] {
  const featured = brands.filter((b) => b.featured)
  const others = brands.filter((b) => !b.featured)

  const shuffled = [...others].sort((a, b) => {
    const ha = hashSeed(`${seedKey}::${a.id}`)
    const hb = hashSeed(`${seedKey}::${b.id}`)
    return ha - hb
  })

  return [...featured, ...shuffled]
}

export function getBrandLowestMonthlyPrice(brandId: string, plans: PlanRecord[]): number | null {
  const brandPlans = plans.filter((p) => p.brandId === brandId && p.auditStatus === 'PUBLISHED')
  const monthlyPrices = brandPlans
    .map((p) => computeMonthlyEquivalent(p))
    .filter((v): v is number => v !== null)
  if (!monthlyPrices.length) return null
  return Math.min(...monthlyPrices)
}

export function formatBillingCycle(cycle: PlanRecord['billingCycle']): string {
  const map: Record<PlanRecord['billingCycle'], string> = {
    monthly: '月付',
    quarterly: '季付',
    semiannual: '半年付',
    yearly: '年付',
    onetime: '不限时流量包',
    pay_as_you_go: '按流量计费'
  }
  return map[cycle]
}

export function formatCurrencySymbol(currency: PlanRecord['currency']): string {
  const map: Record<PlanRecord['currency'], string> = {
    CNY: '¥',
    USD: '$',
    HKD: 'HK$'
  }
  return map[currency]
}
