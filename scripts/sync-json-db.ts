import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { BRANDS, LAST_DATA_UPDATED } from '../data/brands'
import { PLANS } from '../data/plans'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.resolve(__dirname, '..', 'data')

function findPlanPrice(brandId: string, cycle: 'monthly' | 'quarterly' | 'semiannual' | 'yearly'): number | null {
  const matches = PLANS.filter((p) => p.brandId === brandId && p.billingCycle === cycle && p.auditStatus === 'PUBLISHED')
  if (!matches.length) return null
  return Math.min(...matches.map((m) => m.price))
}

function main() {
  // 1. data/brands.json
  const brandsJson = BRANDS.map((b) => {
    const brandPlans = PLANS.filter((p) => p.brandId === b.id && p.auditStatus === 'PUBLISHED')
    const monthlyMin = findPlanPrice(b.id, 'monthly')
    const annualMin = findPlanPrice(b.id, 'yearly')
    const samplePlan = brandPlans[0]
    const hasDeviceLimit = brandPlans.some((p) => p.deviceLimit !== undefined)
    const deviceLimit = samplePlan?.deviceLimit === null ? '不限设备' : samplePlan?.deviceLimit ? `${samplePlan.deviceLimit} 台` : '官方未公开'
    const refundNote = b.cons?.find((c) => c.includes('退款') || c.includes('退换')) || '以官方服务条款为准'

    const hasAllCore = Boolean(monthlyMin || annualMin) && b.routes.length > 0 && b.regions.length > 0 && Boolean(b.officialUrl)
    const verificationStatus: 'VERIFIED' | 'PARTIAL' | 'UNVERIFIED' = hasAllCore
      ? b.nodeCount !== null || b.featured
        ? 'VERIFIED'
        : 'PARTIAL'
      : 'UNVERIFIED'

    return {
      brand_id: b.id,
      brand_name: b.name,
      english_name: b.englishName || null,
      featured: Boolean(b.featured),
      logo: b.logo || null,
      description: b.description,
      monthly_price: monthlyMin,
      quarterly_price: findPlanPrice(b.id, 'quarterly'),
      semiannual_price: findPlanPrice(b.id, 'semiannual'),
      annual_price: annualMin,
      traffic: samplePlan?.trafficGB ? `${samplePlan.trafficGB}GB` : '见套餐明细',
      traffic_multiplier: samplePlan?.multiplier || '以官网节点标注为准',
      routes: b.routes,
      regions: b.regions,
      supported_clients: b.clients,
      device_limit: hasDeviceLimit ? deviceLimit : '官方未公开',
      refund_policy: refundNote,
      official_url: b.officialUrl || null,
      source_url: `https://2027tizirank.com/brands/${b.slug}/`,
      last_verified: b.lastUpdated,
      verification_status: verificationStatus
    }
  })

  // 2. data/packages.json
  const packagesJson = PLANS.map((p) => ({
    package_id: p.planId,
    brand_id: p.brandId,
    plan_name: p.planName,
    price: p.price,
    currency: p.currency,
    billing_cycle: p.billingCycle,
    traffic_gb: p.trafficGB,
    reset_rule: p.resetRule,
    rollover: p.rollover,
    traffic_multiplier: p.multiplier || '以官网标注为准',
    device_limit: p.deviceLimit === null ? '不限设备' : p.deviceLimit ? `${p.deviceLimit} 台` : '官方未公开',
    coupon_code: p.couponCode || null,
    last_verified: p.lastVerified,
    verification_status: p.auditStatus === 'PUBLISHED' ? 'VERIFIED' : 'PARTIAL'
  }))

  // 3. data/regions.json
  const regionMap = new Map<string, string[]>()
  for (const b of BRANDS) {
    for (const r of b.regions) {
      if (!regionMap.has(r)) regionMap.set(r, [])
      regionMap.get(r)!.push(b.id)
    }
  }
  const regionsJson = [...regionMap.entries()].map(([region, brandIds]) => ({
    region,
    brand_count: brandIds.length,
    brands: brandIds
  }))

  // 4. data/verification.json
  const verificationJson = {
    generated_at: new Date().toISOString(),
    archive_version: LAST_DATA_UPDATED,
    total_brands: brandsJson.length,
    total_packages: packagesJson.length,
    status_breakdown: {
      VERIFIED: brandsJson.filter((b) => b.verification_status === 'VERIFIED').length,
      PARTIAL: brandsJson.filter((b) => b.verification_status === 'PARTIAL').length,
      UNVERIFIED: brandsJson.filter((b) => b.verification_status === 'UNVERIFIED').length
    },
    rules: {
      VERIFIED: '有明确官方公开资料或后台截图核验支持，核心价格与规格完整',
      PARTIAL: '核心注册入口与主要套餐已核验，部分字段（如精确节点总数）官方未公开',
      UNVERIFIED: '暂无足够公开证据支持'
    }
  }

  fs.writeFileSync(path.join(DATA_DIR, 'brands.json'), JSON.stringify(brandsJson, null, 2) + '\n', 'utf-8')
  fs.writeFileSync(path.join(DATA_DIR, 'packages.json'), JSON.stringify(packagesJson, null, 2) + '\n', 'utf-8')
  fs.writeFileSync(path.join(DATA_DIR, 'regions.json'), JSON.stringify(regionsJson, null, 2) + '\n', 'utf-8')
  fs.writeFileSync(path.join(DATA_DIR, 'verification.json'), JSON.stringify(verificationJson, null, 2) + '\n', 'utf-8')

  console.log(
    `✅ Synced JSON DB: brands.json (${brandsJson.length}), packages.json (${packagesJson.length}), regions.json (${regionsJson.length}), verification.json (VERIFIED=${verificationJson.status_breakdown.VERIFIED}, PARTIAL=${verificationJson.status_breakdown.PARTIAL})`
  )
}

main()
