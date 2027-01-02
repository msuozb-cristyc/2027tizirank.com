import type { CouponRecord } from '../src/types'

/**
 * 2027 TiziRank 优惠码数据库（2026-12-31 整理版）
 * 仅收录来源明确记录的优惠码；实际适用范围与折扣以结算页实时显示为准。
 */
export const COUPONS: CouponRecord[] = [
  {
    couponId: 'cp-edgenova-xk808',
    brandId: 'edgenova',
    code: 'xk808',
    discountLabel: '唯一主推 · 8折优惠码',
    scope: '2026-12-31 后台截图显示适用于「永久不限时 200G」与「限时年付」，立享 8 折',
    sourceId: 'src-official-panel',
    lastVerified: '2026-12-31',
    auditStatus: 'PUBLISHED'
  },
  {
    couponId: 'cp-edgenova-by668',
    brandId: 'edgenova',
    code: 'by668',
    discountLabel: '标准套餐 · 8折优惠码',
    scope: '2026-12-31 后台截图显示适用于「极界·标准套餐」，立享 8 折',
    sourceId: 'src-official-panel',
    lastVerified: '2026-12-31',
    auditStatus: 'PUBLISHED'
  },
  {
    couponId: 'cp-yunjiexian',
    brandId: 'yunjiexian',
    code: 'yjx888',
    discountLabel: '月付首单 · 8折优惠码',
    scope: '既有资料记录四档月付首单 8 折（性价包折后约 ¥15.91），以结算页为准',
    sourceId: 'src-official-panel',
    lastVerified: '2026-12-31',
    auditStatus: 'PUBLISHED'
  }
]
