import fs from 'node:fs'
import path from 'node:path'
import { BRANDS } from '../data/brands'
import { PLANS } from '../data/plans'
import { computeMonthlyEquivalent, computeCostPer100GB, formatBillingCycle } from '../src/utils/ranking'
import type { BrandRecord } from '../src/types'

const brandsDir = path.resolve(process.cwd(), 'docs/brands')

function getPeerBrands(brand: BrandRecord): BrandRecord[] {
  return BRANDS.filter((b) => b.id !== brand.id)
    .sort((a, b) => {
      const overlapA = a.categories.filter((c) => brand.categories.includes(c)).length
      const overlapB = b.categories.filter((c) => brand.categories.includes(c)).length
      return overlapB - overlapA
    })
    .slice(0, 3)
}

for (const brand of BRANDS) {
  // Keep hand-crafted flagship EdgeNova archive untouched
  if (brand.slug === 'edgenova') continue

  const dir = path.join(brandsDir, brand.slug)
  fs.mkdirSync(dir, { recursive: true })

  const displayEn = brand.englishName ? ` (${brand.englishName})` : ''
  const brandPlans = PLANS.filter((p) => p.brandId === brand.id && p.auditStatus === 'PUBLISHED')
  const peers = getPeerBrands(brand)

  const planTable = brandPlans.length
    ? `## 套餐档位与单价换算

| 套餐名称 | 周期 | 标价 | 标称流量 | 折合月均 | 每 100GB 单价 | 重置与倍率说明 |
|---|---|---:|---:|---:|---:|---|
${brandPlans
  .map((p) => {
    const monthly = computeMonthlyEquivalent(p)
    const per100 = computeCostPer100GB(p)
    return `| ${p.planName} | ${formatBillingCycle(p.billingCycle)} | ¥${p.price} | ${p.trafficGB ? `${p.trafficGB} GB` : '见官网'} | ${monthly !== null ? `¥${monthly}/月` : '按总量计'} | ${per100 !== null ? `¥${per100}` : '见官网'} | ${p.resetRule}（${p.multiplier || '见官网'}） |`
  })
  .join('\n')}
`
    : `## 套餐与价格说明

${brand.name} 实时档位请以官网控制台为准（${brand.referencePriceNote || '建议首单先购月付验证'}）。如需换算不同周期或倍率，可使用 [套餐成本计算器](/plans/)。
`

  const peerRows = peers
    .map(
      (p) =>
        `| [${p.name}](/brands/${p.slug}/) | ${p.routes.join(' / ')} | ${p.protocols.slice(0, 3).join(' · ')} | ${p.couponCode || '无公开码'} | ${p.tags.slice(0, 2).join('、')} |`
    )
    .join('\n')

  const highlightsList = (brand.highlights || []).map((h) => `- ${h}`).join('\n')

  const md = `---
title: ${brand.name}${displayEn} 品牌档案｜线路、套餐价格与优缺点核验
description: ${brand.description.replace(/"/g, '')}
primaryKeyword: ${brand.name}评测
categoryLabel: 品牌档案
updatedAt: ${brand.lastUpdated}
schemaType: Article
---

# ${brand.name}${displayEn} 品牌档案

<BrandProfileView slug="${brand.slug}" />

## ${brand.name} 核心核验信息

- **品牌定位**：${brand.name}（${brand.routes.join(' / ')}）
- **支持协议**：${brand.protocols.join('、')}
- **覆盖地区**：${brand.regions.join('、')}
- **兼容平台**：${brand.clients.join('、')}
- **参考价格**：${brand.referencePriceNote || '以官网实时控制台为准'}
- **参考优惠码**：${brand.couponCode ? `\`${brand.couponCode}\`（结账页核实实时折扣）` : '暂无公开长期优惠码'}

${highlightsList ? `### 已知特点\n\n${highlightsList}\n` : ''}
${planTable}

## 与定位相近的品牌对比

| 品牌 | 线路架构 | 主要协议 | 参考优惠码 | 核心标签 |
|---|---|---|---|---|
| **${brand.name}（当前）** | ${brand.routes.join(' / ')} | ${brand.protocols.slice(0, 3).join(' · ')} | ${brand.couponCode || '无公开码'} | ${brand.tags.slice(0, 2).join('、')} |
${peerRows}

- [品牌横向对比中心](/compare/) · [客户端资源中心](/clients/) · [AI 专题中心](/ai/)
`

  fs.writeFileSync(path.join(dir, 'index.md'), md, 'utf-8')
}

console.log('✅ Regenerated 14 concise, zero-boilerplate brand archive pages (edgenova flagship preserved).')
