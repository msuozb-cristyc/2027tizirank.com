import type { BrandRecord } from '../types'

/**
 * 获取品牌的跳转链接：
 * - 若品牌配置了多个推广/官方入口（如边缘节点的 3 个入口），按均等概率随机返回一个地址
 * - 否则返回 promotionUrl 或 officialUrl
 */
export function pickAffiliateUrl(brand: Pick<BrandRecord, 'promotionUrls' | 'promotionUrl' | 'officialUrl'>): string {
  if (brand.promotionUrls && brand.promotionUrls.length > 0) {
    const idx = Math.floor(Math.random() * brand.promotionUrls.length)
    return brand.promotionUrls[idx]
  }
  return brand.promotionUrl || brand.officialUrl || '#'
}

/**
 * 点击事件处理器：确保每次点击多入口品牌时都实时重新随机抽取目标地址并安全打开新窗口
 */
export function handleAffiliateClick(
  brand: Pick<BrandRecord, 'promotionUrls' | 'promotionUrl' | 'officialUrl'>,
  event?: MouseEvent
): void {
  const url = pickAffiliateUrl(brand)
  if (!url || url === '#') return
  if (brand.promotionUrls && brand.promotionUrls.length > 1) {
    if (event) event.preventDefault()
    window.open(url, '_blank', 'noopener,noreferrer')
  }
}
