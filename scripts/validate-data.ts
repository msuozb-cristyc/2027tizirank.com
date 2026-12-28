import { BRANDS } from '../data/brands'
import { PLANS } from '../data/plans'
import { COUPONS } from '../data/coupons'
import { SOURCES } from '../data/sources'
import { RANKING_CATEGORIES } from '../data/rankings'
import { CLIENT_APPS } from '../data/clients'

const errors: string[] = []

const sourceIds = new Set(SOURCES.map((s) => s.id))
const brandIds = new Set<string>()
const brandSlugs = new Set<string>()

for (const brand of BRANDS) {
  if (brandIds.has(brand.id)) errors.push(`Duplicate brand ID: ${brand.id}`)
  brandIds.add(brand.id)

  if (brandSlugs.has(brand.slug)) errors.push(`Duplicate brand slug: ${brand.slug}`)
  brandSlugs.add(brand.slug)

  for (const sid of brand.sourceIds) {
    if (!sourceIds.has(sid)) errors.push(`Brand ${brand.id} references unknown sourceId: ${sid}`)
  }

  if (brand.officialUrl && !/^https?:\/\//.test(brand.officialUrl)) {
    errors.push(`Brand ${brand.id} has invalid officialUrl: ${brand.officialUrl}`)
  }

  for (const dim of brand.dimensions) {
    if (dim.score !== null && (dim.score < 0 || dim.score > 100)) {
      errors.push(`Brand ${brand.id} dimension ${dim.key} out of range: ${dim.score}`)
    }
    if (dim.score !== null && (!dim.sourceId || !sourceIds.has(dim.sourceId))) {
      errors.push(`Brand ${brand.id} dimension ${dim.key} has score without valid sourceId`)
    }
  }
}

const planIds = new Set<string>()
for (const plan of PLANS) {
  if (planIds.has(plan.planId)) errors.push(`Duplicate plan ID: ${plan.planId}`)
  planIds.add(plan.planId)

  if (!brandIds.has(plan.brandId)) errors.push(`Plan ${plan.planId} references missing brandId: ${plan.brandId}`)
  if (plan.price <= 0) errors.push(`Plan ${plan.planId} has non-positive price: ${plan.price}`)
  if (!sourceIds.has(plan.sourceId)) errors.push(`Plan ${plan.planId} references unknown sourceId: ${plan.sourceId}`)
}

const couponIds = new Set<string>()
for (const coupon of COUPONS) {
  if (couponIds.has(coupon.couponId)) errors.push(`Duplicate coupon ID: ${coupon.couponId}`)
  couponIds.add(coupon.couponId)

  if (!brandIds.has(coupon.brandId)) errors.push(`Coupon ${coupon.couponId} references missing brandId: ${coupon.brandId}`)
  if (!coupon.code || !coupon.scope) errors.push(`Coupon ${coupon.couponId} missing required fields`)
  if (!sourceIds.has(coupon.sourceId)) errors.push(`Coupon ${coupon.couponId} references unknown sourceId: ${coupon.sourceId}`)
}

const catSlugs = new Set<string>()
for (const cat of RANKING_CATEGORIES) {
  if (catSlugs.has(cat.slug)) errors.push(`Duplicate ranking category slug: ${cat.slug}`)
  catSlugs.add(cat.slug)
}

for (const client of CLIENT_APPS) {
  if (!client.downloads.length) errors.push(`Client ${client.id} has no download channel`)
  for (const dl of client.downloads) {
    if (!/^https:\/\//.test(dl.url)) errors.push(`Client ${client.id} has non-HTTPS download URL: ${dl.url}`)
  }
}

if (errors.length > 0) {
  console.error('❌ Data validation failed:')
  for (const e of errors) console.error('  -', e)
  process.exit(1)
}

console.log(
  `✅ Data validation passed: ${BRANDS.length} brands, ${PLANS.length} plans, ${COUPONS.length} coupons, ${RANKING_CATEGORIES.length} ranking categories, ${CLIENT_APPS.length} clients, ${SOURCES.length} sources.`
)
