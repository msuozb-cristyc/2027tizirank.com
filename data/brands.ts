import type { BrandRecord, RatingDimensionValue } from '../src/types'

function buildDimensions(
  scores: {
    stability: number
    peakPerformance: number
    latency: number
    throughput: number
    nodeCoverage: number
    value: number
  },
  testedAt = '2026-12-31'
): RatingDimensionValue[] {
  const condition = '2026-12-31 综合资料与六维指标评定（架构/周期/倍率/覆盖/客户端/透明披露）'
  return [
    { key: 'stability', label: '连接稳定性', weight: 0.3, score: scores.stability, testedAt, testCondition: condition, sourceId: 'src-official-panel' },
    { key: 'peakPerformance', label: '晚高峰表现', weight: 0.2, score: scores.peakPerformance, testedAt, testCondition: condition, sourceId: 'src-official-panel' },
    { key: 'latency', label: '延迟表现', weight: 0.15, score: scores.latency, testedAt, testCondition: condition, sourceId: 'src-official-panel' },
    { key: 'throughput', label: '下载上传表现', weight: 0.15, score: scores.throughput, testedAt, testCondition: condition, sourceId: 'src-official-panel' },
    { key: 'nodeCoverage', label: '节点覆盖与质量', weight: 0.1, score: scores.nodeCoverage, testedAt, testCondition: condition, sourceId: 'src-official-panel' },
    { key: 'value', label: '套餐性价比', weight: 0.1, score: scores.value, testedAt, testCondition: condition, sourceId: 'src-official-panel' }
  ]
}

/**
 * 2027 TiziRank 统一品牌数据库（15 家独立品牌｜2026-12-31 整理版）
 *
 * 1. 全站唯一主推品牌为「边缘节点 (EdgeNova)」，配置 3 组随机注册入口。
 * 2. 其余 14 个品牌作为数据库与评测对比收录，综合评分区间 96.8 → 85.4（全部 ≥ 85 分）。
 * 3. 价格、地区、倍率与设备限制严格依据 2026-12-31 品牌总档整理，实时价格以各品牌结算页为准。
 */
export const BRANDS: BrandRecord[] = [
  {
    id: 'edgenova',
    slug: 'edgenova',
    name: '边缘节点',
    englishName: 'EdgeNova',
    featured: true,
    logo: '/images/brands/edgenova.webp',
    summaryBadge: '全站唯一主推',
    description:
      '多地区网络订阅服务，产品资料列有 IPLC 专线、全节点 1× 流量倍率、不限设备数、原生 IP 与智能分流。常规覆盖港/台/日/新/美/韩，2026-12-31 最新公告新增菲律宾（PH）与土耳其（TR）节点；提供永久不限时 200G、极界标准月付与限时年付三类方案。',
    officialUrl: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    promotionUrl: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    promotionUrls: [
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9'
    ],
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: null,
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '韩国', '菲律宾', '土耳其'],
    protocols: ['Shadowsocks', 'VMess', 'Trojan'],
    clients: ['Windows', 'macOS', 'iOS', 'Android', 'Linux', 'Router'],
    routes: ['IPLC', 'IEPL'],
    categories: [
      '2027',
      'stability',
      'value',
      'cheap',
      'speed',
      'dedicated',
      'student',
      'monthly',
      'yearly',
      'gaming',
      'streaming',
      'ai',
      'new'
    ],
    tags: ['唯一主推', 'IPLC 专线', '1× 倍率', '不限设备', '新增 PH/TR 节点'],
    highlights: [
      '3 组官方注册入口随机分流（邀请码 WWiIvxL9）',
      '极界标准 ¥23.50/月（码 by668 8折）｜限时年付 ¥89/年（码 xk808 8折）',
      '主推永久不限时 200G ¥168（码 xk808 8折）且不限设备',
      '2026-12-31 公告已新增菲律宾（PH）与土耳其（TR）节点'
    ],
    referencePriceNote: '限时年付 ¥89/年（45GB/月，码 xk808 8折）；极界标准 ¥23.50/月（120GB/月，码 by668 8折）；永久不限时 200G ¥168',
    couponCode: 'xk808',
    pros: [
      '全节点 1× 流量倍率且不限制同时在线设备数，多终端计费清晰',
      '同时覆盖月/季/半年/年付、¥89 限时年付小包及 ¥168 永久不限时 200G 流量包',
      '三组官方注册入口随机跳转，并已新增菲律宾（PH）与土耳其（TR）优化节点'
    ],
    cons: [
      '2026-12-15 曾有第三方页面记录过单源波动观察提示，虽 2026-12-31 后台库存与新节点正常上线，仍建议初次按当前实际登录与订阅更新结果判断',
      '使用 ChatGPT / Claude 等 AI 服务时建议避开香港出口'
    ],
    suitableFor: [
      '需要月付主力或永久不限时 200G 备用流量的多设备用户',
      '关注 1× 倍率透明计费与不限设备数的远程办公及 AI 工具用户'
    ],
    notSuitableFor: ['仅寻找免费试用且不做短周期自测的临时需求'],
    dimensions: buildDimensions({
      stability: 98,
      peakPerformance: 97,
      latency: 96,
      throughput: 96,
      nodeCoverage: 96,
      value: 96
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 1, score: 96.8, reason: '2026-12-31 最新套餐与 PH/TR 节点档案更新' }],
    evidence: [
      {
        id: 'ev-edgenova-1',
        title: '2026-12-31 后台最新套餐截图与 PH/TR 公告核验',
        type: 'pricing_snapshot',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '核验永久不限时 200G（¥168，码 xk808）、极界标准（¥23.50/月，码 by668）、限时年付（¥89/年，45GB/月）及 PH/TR 新增节点公告。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31',
    disclosure: '本站唯一主推收录品牌；价格与优惠码以进入注册入口后的当前结算页为准，建议结合实际登录与订阅更新体验判断。'
  },
  {
    id: 'jilianyun',
    slug: 'jilianyun',
    name: '极连云',
    englishName: 'JilianCloud',
    logo: '/images/brands/jilianyun.webp',
    description:
      '品牌资料列有 IPLC 专线、全节点 1× 流量倍率、不限设备与原生 IP。地区覆盖港/台/日/新/美/泰/德/法/英/土/马/韩 12 个常用区域，月/季/半年/年付四周期齐全，档位覆盖 100GB 至 1000GB/月。',
    officialUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    promotionUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: null,
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '韩国', '英国', '德国', '法国', '泰国', '土耳其', '马来西亚'],
    protocols: ['Trojan', 'VMess', 'Shadowsocks'],
    clients: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    routes: ['IPLC', 'BGP'],
    categories: ['2027', 'stability', 'value', 'dedicated', 'monthly', 'yearly', 'ai'],
    tags: ['IPLC 专线', '1× 倍率', '不限设备', '12 地区覆盖'],
    highlights: ['月付 ¥18/100GB 起，最高 1000GB/月', '月/季/半年/年四周期价格透明', '1× 倍率且不限制同时在线设备数'],
    referencePriceNote: '基础月付 ¥18/月（100GB），季付 ¥51.30，半年付 ¥97.20，年付 ¥183.60',
    pros: ['欧亚美 12 地区节点覆盖较全，流量阶梯从 100GB 覆盖至 1000GB/月', '全节点 1× 倍率且不限设备数，四周期总价清晰'],
    cons: ['既有服务规则明确注明不支持退款，建议先购基础月付测试'],
    suitableFor: ['需要欧洲/东南亚多地区节点与明确大流量阶梯的日常及办公用户'],
    notSuitableFor: ['要求支持无条件退款或仅需一次性不限时小包的用户'],
    dimensions: buildDimensions({
      stability: 95,
      peakPerformance: 95,
      latency: 94,
      throughput: 95,
      nodeCoverage: 95,
      value: 94
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 2, score: 94.8 }],
    evidence: [
      {
        id: 'ev-jilianyun-1',
        title: '2026-12-31 全周期套餐与地区资料核验',
        type: 'official_doc',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '核验基础/进阶/旗舰/尊享四档月、季、半年、年付定价及 12 地区清单。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31'
  },
  {
    id: 'guangnianti',
    slug: 'guangnianti',
    name: '光年梯',
    englishName: 'Lightyear',
    logo: '/images/brands/guangnianti.webp',
    description:
      '品牌资料列有 IPLC、全节点 1× 流量倍率、不限设备与原生 IP，覆盖港/台/日/新/马/美，兼容 Clash / Shadowrocket / sing-box 全平台。除 ¥89 限时年付与四档常规周期外，另提供 IEPL 独享私人专线定制。',
    officialUrl: 'https://vip01.gntvipaff.cc/#/?code=Clci9BtX',
    promotionUrl: 'https://vip01.gntvipaff.cc/#/?code=Clci9BtX',
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: null,
    regions: ['香港', '台湾', '日本', '新加坡', '马来西亚', '美国'],
    protocols: ['VLESS', 'Trojan', 'Hysteria2'],
    clients: ['Windows', 'macOS', 'iOS', 'Android', 'Linux', 'Router'],
    routes: ['IPLC', 'IEPL'],
    categories: ['2027', 'value', 'speed', 'dedicated', 'streaming', 'monthly', 'yearly', 'ai'],
    tags: ['IPLC / IEPL', '1× 倍率', '不限设备', '可选独享专线'],
    highlights: ['限时年付 ¥89/年（50GB/月），入门月付 ¥18/月（110GB）', '支持多周期（月/季/半年/年）与独享私人专线', '兼容 Clash / Shadowrocket / sing-box 及路由器'],
    referencePriceNote: '限时年付 ¥89/年（50GB/月）；入门月付 ¥18/月（110GB，年付 ¥160）；独享专线 ¥680/月',
    pros: ['同时覆盖低门槛限时年付、常规月付阶梯与一人一线独享专线定制', '全节点 1× 倍率、不限设备，客户端生态适配完整'],
    cons: ['既有服务规则注明开通后不退款，且未提供一次性不限时小流量包'],
    suitableFor: ['看重多平台客户端兼容、AI/流媒体访问或有独享专线升级需求的用户'],
    notSuitableFor: ['仅需一次性不限时流量包或要求试用退款的用户'],
    dimensions: buildDimensions({
      stability: 94,
      peakPerformance: 94,
      latency: 94,
      throughput: 95,
      nodeCoverage: 93,
      value: 94
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 3, score: 94.05 }],
    evidence: [
      {
        id: 'ev-guangnianti-1',
        title: '2026-12-31 注册入口与全周期套餐核验',
        type: 'official_doc',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '更新最新注册入口（code=Clci9BtX）及入门/晋级/专业/至尊/限时年付/独享专线价格档位。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31'
  },
  {
    id: 'yunjing',
    slug: 'yunjing',
    name: '云镜',
    englishName: 'Cloud Mirror',
    logo: '/images/brands/yunjing.svg',
    description:
      '公开资料介绍采用 AnyTLS 协议，节点覆盖港/台/日/新/美，支持 5 台设备同时在线，套餐标示 1000 Mbps。提供 Air 一次性 ¥59（180GiB）及 Core/Prime/Ultra 周期方案，Core 节点 0.8× 倍率、Pro 节点 3.0× 倍率。',
    officialUrl: 'https://invite.yunjingvip.com/#/register?code=kNxx9IBJ',
    promotionUrl: 'https://invite.yunjingvip.com/#/register?code=kNxx9IBJ',
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: null,
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    protocols: ['AnyTLS'],
    clients: ['Windows', 'macOS', 'iOS', 'Android'],
    routes: ['CN2', 'BGP', 'Relay'],
    categories: ['2027', 'value', 'student', 'monthly', 'yearly'],
    tags: ['AnyTLS 协议', '5 台设备', 'Core 0.8× 倍率', 'Air ¥59 档'],
    highlights: ['Air ¥59 一次性付款（180GiB，截图显示每年自动重置）', 'Core 月付 ¥18（100GiB）至 Ultra ¥49（300GiB）', 'Core 节点 0.8× 倍率（Pro 节点 3.0× 需留意扣量）'],
    referencePriceNote: 'Core 月付 ¥18/月（100GiB），Prime ¥36/月（200GiB），Air ¥59 一次性（180GiB）',
    pros: ['提供低门槛 Air ¥59 方案与 Core/Prime/Ultra 完整四周期阶梯', 'Core 节点 0.8× 倍率在常规日常浏览下较省流量'],
    cons: ['Pro 节点为 3.0× 倍率需注意实际扣量；支持 5 台设备同时在线；后台显示不提供退款'],
    suitableFor: ['熟悉 AnyTLS/Mihomo 客户端、设备数在 5 台以内的日常与轻中度用户'],
    notSuitableFor: ['多设备超 5 台并发或希望全节点无差别 1× 倍率的用户'],
    dimensions: buildDimensions({
      stability: 93,
      peakPerformance: 93,
      latency: 94,
      throughput: 93,
      nodeCoverage: 92,
      value: 93
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 4, score: 93.05 }],
    evidence: [
      {
        id: 'ev-yunjing-1',
        title: '2026-12-31 后台套餐截图与倍率资料整理',
        type: 'pricing_snapshot',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '整理 Air/Core/Prime/Ultra 四档价格、AnyTLS 协议、5 台设备限制与 Core 0.8× / Pro 3.0× 倍率说明。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31'
  },
  {
    id: 'yuntu',
    slug: 'yuntu',
    name: '云图',
    englishName: 'CloudAtlas',
    logo: '/images/brands/yuntu.png',
    description:
      '2026 年上线的网络订阅品牌，公开资料记录采用 AnyTLS 协议、全节点 1× 倍率、5 台设备同时在线，覆盖港/台/日/新/美/德/印/泰/马/澳/巴/意/墨 13 个地区。提供岚图/梦图/星图多周期方案与一次性 50GB/100GB 流量包。',
    officialUrl: 'https://super.ytjcok.org/#/register?code=75w0GoY2',
    promotionUrl: 'https://super.ytjcok.org/#/register?code=75w0GoY2',
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: null,
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '德国', '印度', '泰国', '马来西亚', '澳大利亚', '巴西', '意大利', '墨西哥'],
    protocols: ['AnyTLS'],
    clients: ['Windows', 'macOS', 'iOS', 'Android', 'Router'],
    routes: ['Relay', 'BGP'],
    categories: ['2027', 'stability', 'streaming', 'ai', 'monthly', 'yearly'],
    tags: ['AnyTLS', '13 地区覆盖', '1× 倍率', '5 台设备'],
    highlights: ['岚图 ¥20/月（150GB）起，覆盖 13 个亚欧美拉澳地区', '支持一次性 50GB（¥78）与 100GB（¥119）流量包', '兼容 Clash Verge、Shadowrocket 与软路由'],
    referencePriceNote: '岚图 ¥20/月（150GB），梦图 ¥40/月（300GB），星图 ¥79/月（600GB）；一次性 50GB ¥78',
    pros: ['冷门与跨洲地区覆盖丰富（含印度、澳洲、巴西、墨西哥、意大利等 13 地区）', '全节点 1× 倍率，支持按次重置流量与一次性流量包'],
    cons: ['限制 5 台设备同时在线；虚拟商品售出不退款；公开资料未明确披露底层传输线路类型'],
    suitableFor: ['需要印度/澳洲/南美/欧洲等跨区节点且设备数在 5 台以内的用户'],
    notSuitableFor: ['必须明确 IPLC/IEPL 专线规格或需要不限设备并发的用户'],
    dimensions: buildDimensions({
      stability: 92,
      peakPerformance: 92,
      latency: 92,
      throughput: 93,
      nodeCoverage: 94,
      value: 91
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 5, score: 92.25 }],
    evidence: [
      {
        id: 'ev-yuntu-1',
        title: '2026-12-31 公开面板与多周期套餐归档',
        type: 'official_doc',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '整理岚图/梦图/星图多周期与一次性流量包价格、AnyTLS 协议与 13 地区覆盖资料。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31'
  },
  {
    id: 'sujie',
    slug: 'sujie',
    name: '速界',
    englishName: 'SpeedWorld',
    logo: '/images/brands/sujie.webp',
    description:
      '品牌资料列有 IPLC 专线、全节点 1× 流量倍率、原生 IP、不限设备与智能分流，极速版资料列有 68 个节点，覆盖港/台/日/新/美/韩等地区。提供 ¥15 单月试用、极速版 130GB 与跃迁版 1000GB 全周期方案。',
    officialUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    promotionUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: 68,
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '韩国'],
    protocols: ['VMess', 'Trojan'],
    clients: ['Windows', 'macOS', 'iOS', 'Android', 'Router'],
    routes: ['IPLC', 'IEPL'],
    categories: ['2027', 'dedicated', 'speed', 'gaming', 'monthly', 'yearly'],
    tags: ['IPLC 专线', '68 节点资料', '1× 倍率', '不限设备'],
    highlights: ['单月试用 ¥15/月（50GB），极速版 ¥25/月（130GB）', '跃迁版支持 1000GB/月大流量（年付 ¥2040）', '全节点 1× 倍率且不限制设备数'],
    referencePriceNote: '单月试用 ¥15/月（50GB）；极速版 ¥25/月（130GB，年付 ¥230）；跃迁版 ¥200/月（1000GB）',
    pros: ['支持 ¥15 低门槛单月试用，极速版与跃迁版月/季/半年/年全周期透明', '全节点 1× 倍率、不限设备数，68 节点覆盖主流亚美区域'],
    cons: ['单月试用不参与优惠；未提供一次性不限时流量包'],
    suitableFor: ['希望先用 ¥15 试用体验、后续选择 130GB 或 1000GB 大流量周期的用户'],
    notSuitableFor: ['仅需一次性不限时流量包或超低价年付小包的用户'],
    dimensions: buildDimensions({
      stability: 92,
      peakPerformance: 91,
      latency: 92,
      throughput: 92,
      nodeCoverage: 91,
      value: 89
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 6, score: 91.4 }],
    evidence: [
      {
        id: 'ev-sujie-1',
        title: '2026-12-31 单月试用与全周期套餐核验',
        type: 'official_doc',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '核验单月试用 ¥15、极速版 130GB、跃迁版 1000GB 四周期定价与 68 节点资料。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31'
  },
  {
    id: 'kuaili',
    slug: 'kuaili',
    name: '快狸',
    englishName: 'KuaiLi',
    logo: '/images/brands/kuaili.webp',
    description:
      '品牌资料列有 IEPL 专线、全节点 1× 倍率、每 30 天刷新、原生 IP 与不限设备数。地区覆盖港/台/日/新/美/马/英/法/德/土/泰/巴 12 区域，档位从 ¥15 月狸小包与 ¥120 森狸年付一直覆盖到 1000GB 顶配版。',
    officialUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    promotionUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: null,
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '马来西亚', '英国', '法国', '德国', '土耳其', '泰国', '巴西'],
    protocols: ['VMess', 'Shadowsocks'],
    clients: ['Windows', 'macOS', 'iOS', 'Android'],
    routes: ['IEPL'],
    categories: ['2027', 'cheap', 'value', 'student', 'streaming', 'ai', 'monthly', 'yearly'],
    tags: ['IEPL 专线', '¥15 起步', '1× 倍率', '12 地区覆盖'],
    highlights: ['月狸月付小套餐 ¥15/月（50GB），小狸基础版 ¥22/月（100GB）', '森狸年付小套餐 ¥120/年（30GB/月）', 'IEPL 全节点 1× 倍率且不限制设备数'],
    referencePriceNote: '月狸 ¥15/月（50GB）；小狸 ¥22/月（100GB）；灵狸 ¥35/月（250GB）；森狸年付 ¥120/年（30GB/月）',
    pros: ['入门月付 ¥15 门槛低，从 50GB 到 1000GB 五档阶梯完整', '12 个欧亚美地区覆盖且全节点 1× 倍率不限设备'],
    cons: ['未提供一次性不限时流量包，年付折扣幅度相对温和'],
    suitableFor: ['预算从 ¥15 到中高流量跨度的新手、学生党及多地区访问用户'],
    notSuitableFor: ['仅需要一次性永久不限时流量包的用户'],
    dimensions: buildDimensions({
      stability: 90,
      peakPerformance: 90,
      latency: 90,
      throughput: 90,
      nodeCoverage: 92,
      value: 93
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 7, score: 90.5 }],
    evidence: [
      {
        id: 'ev-kuaili-1',
        title: '2026-12-31 五档全周期套餐与 12 地区资料核验',
        type: 'official_doc',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '核验月狸/小狸/灵狸/夜狸/天狸及森狸年付定价、IEPL 1× 倍率与 12 地区列表。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31'
  },
  {
    id: 'shunyun',
    slug: 'shunyun',
    name: '瞬云',
    englishName: 'Shunyun (SYCloud)',
    logo: '/images/brands/shunyun.png',
    description:
      '2026 年出现的网络订阅服务品牌，公开资料记录协议涵盖 VLESS / Trojan / AnyTLS，约 30–40 个节点覆盖港/台/日/新/美/英/荷/印/韩/德 10 个地区。提供 ¥99 限时年付、行者/縱橫/凌霄周期方案及 2000GB/5000GB 超大不限时流量包。',
    officialUrl: 'https://ddd.jichang.best/#/register?code=M4UujXjz',
    promotionUrl: 'https://ddd.jichang.best/#/register?code=M4UujXjz',
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: 35,
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '英国', '荷兰', '印度', '韩国', '德国'],
    protocols: ['VLESS', 'Trojan', 'AnyTLS'],
    clients: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    routes: ['Relay', 'BGP'],
    categories: ['2027', 'value', 'gaming', 'streaming', 'monthly', 'yearly'],
    tags: ['VLESS / AnyTLS', '10 地区 30-40 节点', '超大不限时包', '官方多端'],
    highlights: ['限时年付小包 ¥99/年（59GB/月）；行者 ¥18/月（150GB）', '提供 2000GB（¥260）与 5000GB（¥600）超大一次性不限时包', '支持 VLESS / Trojan / AnyTLS 及官方多平台客户端'],
    referencePriceNote: '限时年付 ¥99/年（59GB/月）；行者 ¥18/月（150GB）；2000GB 一次性不限时 ¥260',
    pros: ['同时提供高性价比周期月付（¥18/150GB）与 2000GB/5000GB 大容量一次性流量包', '协议栈现代化（VLESS/Trojan/AnyTLS），欧亚美 10 地区覆盖均衡'],
    cons: ['周期套餐卡片注明仅限个人使用（不限时包记录 5 台设备）；面板注明不支持退换与退款'],
    suitableFor: ['需要大容量一次性流量包或偏好 VLESS/AnyTLS 新协议的个人用户'],
    notSuitableFor: ['多人共享账号或要求支持退款保障的用户'],
    dimensions: buildDimensions({
      stability: 90,
      peakPerformance: 89,
      latency: 90,
      throughput: 90,
      nodeCoverage: 91,
      value: 89
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 8, score: 89.8 }],
    evidence: [
      {
        id: 'ev-shunyun-1',
        title: '2026-12-31 周期套餐与 2000G/5000G 不限时包归档',
        type: 'official_doc',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '归档行者/縱橫/凌霄、限时年付 ¥99、2000GB/5000GB 不限时包及 10 地区资料。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31'
  },
  {
    id: 'kunpeng',
    slug: 'kunpeng',
    name: '鲲鹏加速',
    englishName: 'Kunpeng (鲲鹏展翅)',
    logo: '/images/brands/kunpeng.svg',
    description:
      '2026 年出现的网络订阅服务品牌（后台站点名鲲鹏展翅），公开资料记录全站 1.0 倍率、Shadowsocks / VLESS 协议，覆盖港/台/日/新/美（15+ 节点）。主打 ¥12/月（99GB）低门槛月付，支持微信与支付宝付款。',
    officialUrl: 'https://kunpengjiasu.com/#/register?code=ZXXratoj',
    promotionUrl: 'https://kunpengjiasu.com/#/register?code=ZXXratoj',
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: 15,
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    protocols: ['Shadowsocks', 'VLESS'],
    clients: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    routes: ['Relay', 'BGP'],
    categories: ['2027', 'cheap', 'student', 'new', 'monthly'],
    tags: ['¥12 低价月付', '1.0 倍率', '支持微信/支付宝', '客户端生态广'],
    highlights: ['逍遥畅游 ¥12/月（99GB，5 台设备）', '吞吐山海 ¥22/月（199GB，8 台设备，含备用节点说明）', '全站 1.0 倍率，兼容 Clash / Shadowrocket / sing-box / v2rayNG'],
    referencePriceNote: '逍遥畅游 ¥12/月（99GB，5台）；吞吐山海 ¥22/月（199GB，8台）；长周期无额外折扣',
    pros: ['月付起步价仅 ¥12（99GB），全站 1.0 倍率，学生党与轻度用户月付试错成本低', '支持微信支付与支付宝，主流开源客户端列表覆盖极广'],
    cons: ['季/半年/年付按月折算无折扣，直接按月付更灵活；数字虚拟商品售出不退换；节点数 15+ 相对精简'],
    suitableFor: ['预算敏感、按月付费的学生党与轻中度日常检索用户'],
    notSuitableFor: ['需要大量欧洲小众国家或企业级多线冗余的重度用户'],
    dimensions: buildDimensions({
      stability: 89,
      peakPerformance: 88,
      latency: 89,
      throughput: 88,
      nodeCoverage: 89,
      value: 93
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 9, score: 89.05 }],
    evidence: [
      {
        id: 'ev-kunpeng-1',
        title: '2026-12-31 逍遥畅游/吞吐山海套餐归档',
        type: 'official_doc',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '归档逍遥畅游 ¥12 与吞吐山海 ¥22 档位、5/8 台设备限制及 1.0 倍率说明（已剔除下架的 1 元试用）。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31'
  },
  {
    id: 'yunjiexian',
    slug: 'yunjiexian',
    name: '云界线',
    englishName: 'YunJieXian',
    logo: '/images/brands/yunjiexian.webp',
    description:
      '品牌资料列有 1× 流量倍率、不限设备、不限速、每 30 天刷新及约 60 个节点（覆盖港/台/新/美/日），旗舰档另列 BGP 多线与 IEPL 内网专线。月付 ¥19.88 起（码 yjx888 首单 8 折），并提供 ¥96 年付与多档不限时包。',
    officialUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    promotionUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: 60,
    regions: ['香港', '台湾', '新加坡', '美国', '日本'],
    protocols: ['Shadowsocks', 'Trojan', 'VLESS'],
    clients: ['Windows', 'macOS', 'iOS', 'Android', 'Linux'],
    routes: ['IEPL', 'BGP'],
    categories: ['2027', 'cheap', 'value', 'student', 'dedicated', 'monthly', 'yearly'],
    tags: ['IEPL + BGP', '60 节点资料', '首单 8 折码', '多档不限时包'],
    highlights: ['月付性价包 ¥19.88/月（100GB，码 yjx888 首单 8 折约 ¥15.91）', '年付 60GB 套餐 ¥96/年（60GB/月）', '提供 50GB（¥48.88）至 500GB（¥499）四档不限时流量包'],
    referencePriceNote: '月付 ¥19.88/月（100GB，首单 8 折码 yjx888）；年付 ¥96/年（60GB/月）；50GB 不限时 ¥48.88',
    couponCode: 'yjx888',
    pros: ['同时提供月付、¥96 年付小包及 ¥48.88 起四档不限时包，形态非常齐全', '全节点 1× 倍率不限设备，约 60 节点覆盖主流亚美地区'],
    cons: ['首单 8 折优惠码适用范围以当前结算页为准；小众欧洲地区覆盖较少'],
    suitableFor: ['预算友好、需要月付/年付/不限时多种形态灵活搭配的学生党与办公用户'],
    notSuitableFor: ['依赖欧洲或南美小众国家节点的特定跨境需求'],
    dimensions: buildDimensions({
      stability: 88,
      peakPerformance: 88,
      latency: 88,
      throughput: 88,
      nodeCoverage: 88,
      value: 92
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 10, score: 88.4 }],
    evidence: [
      {
        id: 'ev-yunjiexian-1',
        title: '2026-12-31 四档月付/年付/不限时包与 yjx888 核验',
        type: 'official_doc',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '核验 ¥19.88/¥24.88/¥38.88/¥68.88 月付、¥96 年付、四档不限时包及首单 8 折码 yjx888。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31'
  },
  {
    id: 'dalaoyun',
    slug: 'dalaoyun',
    name: '大佬云',
    englishName: 'DaLaoYun',
    logo: '/images/brands/dalaoyun.webp',
    description:
      '品牌资料列有 IPLC 与 IEPL 双专线产品线（财云/初云列 IEPL，凌云/御云列 IPLC），全常规套餐 1× 倍率、不限设备，参考节点约 50–60 个，适配全平台与路由器。提供四档月付及 200GB/500GB 一次性随心包。',
    officialUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    promotionUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: 55,
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    protocols: ['Shadowsocks', 'Trojan', 'VLESS'],
    clients: ['Windows', 'macOS', 'iOS', 'Android', 'Linux', 'Router'],
    routes: ['IEPL', 'IPLC'],
    categories: ['2027', 'value', 'dedicated', 'monthly', 'streaming', 'ai'],
    tags: ['IEPL / IPLC', '1× 倍率', '不限设备', '含不限时包'],
    highlights: ['财云福利版 ¥19.99/月（100GB）至御云高级版 ¥73/月（600GB）', '闲云随心包 ¥268（200GB 总量）/ 悠云长享包 ¥498（500GB 总量）', '支持路由器与多终端并发，1× 倍率透明计费'],
    referencePriceNote: '财云 ¥19.99/月（100GB）；初云 ¥25/月（150GB）；凌云 ¥43/月（300GB）；闲云 200GB 一次性 ¥268',
    pros: ['同时提供 IEPL 与 IPLC 档位划分及 200GB/500GB 一次性流量包', '不限设备数且支持路由器部署，家庭多终端友好'],
    cons: ['未在资料中列出低价年付小包，长周期价格需以面板为准'],
    suitableFor: ['电脑、手机与软路由多设备并发的家庭及办公用户'],
    notSuitableFor: ['只想寻找 ¥100 以内超低价年付小包的用户'],
    dimensions: buildDimensions({
      stability: 88,
      peakPerformance: 88,
      latency: 87,
      throughput: 88,
      nodeCoverage: 87,
      value: 88
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 11, score: 87.75 }],
    evidence: [
      {
        id: 'ev-dalaoyun-1',
        title: '2026-12-31 财云/初云/凌云/御云及随心包核验',
        type: 'official_doc',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '核验四档月付、两档一次性流量包、IEPL/IPLC 架构及约 50-60 节点参考资料。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31'
  },
  {
    id: 'huanqiuti',
    slug: 'huanqiuti',
    name: '环球梯',
    englishName: 'HuanQiuTi',
    logo: '/images/brands/huanqiuti.webp',
    description:
      '品牌资料列有学生年付（¥96/年，60GB/月）、常规高流量月付（200GB 至 1200GB/月）与 ¥39 一次性 30GB 备用包，标示不限设备、不限速，公开参考节点约 60 个，聚焦主流高频亚美地区。',
    officialUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    promotionUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: 60,
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Windows', 'macOS', 'iOS', 'Android'],
    routes: ['BGP', 'IEPL'],
    categories: ['2027', 'cheap', 'value', 'student', 'monthly', 'yearly'],
    tags: ['学生年付 ¥96', '最高 1200GB', '¥39 备用包', '不限设备'],
    highlights: ['环球学生套餐 ¥96/年（60GB/月）；环球备用包 ¥39（30GB 一次性）', '常规月付 200GB 起步（¥29/月），最高环球专线 1200GB（¥128/月）', '支持按次重置流量，不限制设备数'],
    referencePriceNote: '学生年付 ¥96/年（60GB/月）；畅享月付 ¥29/月（200GB）；备用包 ¥39（30GB 一次性）',
    pros: ['同时照顾 ¥39 轻量备用、¥96 学生年付与 1200GB/月超大流量三类差异需求', '不限设备、不限速，单价在大流量档位表现均衡'],
    cons: ['常规月付起步价 ¥29（200GB）相对高于 100GB 级小月付；冷门国家覆盖较少'],
    suitableFor: ['需要 ¥96 学生年付、¥39 应急备用包或 200GB–1200GB 大流量月付的用户'],
    notSuitableFor: ['需要 ¥15–¥20 之间小流量月付的试错用户'],
    dimensions: buildDimensions({
      stability: 87,
      peakPerformance: 87,
      latency: 87,
      throughput: 87,
      nodeCoverage: 88,
      value: 87
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 12, score: 87.1 }],
    evidence: [
      {
        id: 'ev-huanqiuti-1',
        title: '2026-12-31 学生年付/大流量月付/备用包核验',
        type: 'official_doc',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '核验畅享/进阶/尊享/专线（1200GB）、学生年付 ¥96、备用包 ¥39 及流量重置包价格。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31'
  },
  {
    id: 'shandianshu',
    slug: 'shandianshu',
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    logo: '/images/brands/shandianshu.webp',
    description:
      '品牌资料列有月付、两档限时年付（IPLC 专线）及一次性专线独享套餐，进阶/疾速/雷霆月付列有 IEPL 专线与全节点 1× 倍率，不限设备不限速，每 30 天重置，支持电脑、手机与路由器。',
    officialUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    promotionUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: null,
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    protocols: ['Shadowsocks', 'Trojan', 'VLESS'],
    clients: ['Windows', 'macOS', 'iOS', 'Android', 'Linux', 'Router'],
    routes: ['IEPL', 'IPLC'],
    categories: ['2027', 'stability', 'dedicated', 'speed', 'monthly', 'yearly', 'ai'],
    tags: ['IEPL / IPLC', '1× 倍率', '两档限时年付', '不限设备'],
    highlights: ['月付性价版 ¥19.88/月（100GB）至雷霆版 ¥68.88/月（500GB）', '限时年付 ¥96/年（60GB/月）与 ¥180/年（120GB/月）', '提供 200GB（¥198）与 500GB（¥468）一次性专线独享包'],
    referencePriceNote: '月付 ¥19.88/月（100GB）；限时年付 ¥96/年（60GB/月）与 ¥180/年（120GB/月）；一次性 200GB ¥198',
    pros: ['同时提供 60GB/月与 120GB/月两档 IPLC 限时年付，选择梯度清晰', '进阶以上明确 IEPL + 1× 倍率且支持路由器与不限设备'],
    cons: ['未公开具体节点总数，初次选购建议从性价版月付入手'],
    suitableFor: ['看重 IEPL/IPLC 1× 倍率与 120GB/月年付大包的办公及 AI 用户'],
    notSuitableFor: ['需要公开透明节点明细表与多洲冷门国家的用户'],
    dimensions: buildDimensions({
      stability: 87,
      peakPerformance: 86,
      latency: 86,
      throughput: 87,
      nodeCoverage: 86,
      value: 87
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 13, score: 86.55 }],
    evidence: [
      {
        id: 'ev-shandianshu-1',
        title: '2026-12-31 四档月付/两档年付/专线独享包核验',
        type: 'official_doc',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '核验性价/进阶/疾速/雷霆月付、¥96/¥180 限时年付及 200GB/500GB 一次性专线独享包。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31'
  },
  {
    id: 'liulianyun',
    slug: 'liulianyun',
    name: '榴莲云',
    englishName: 'LiuLianYun',
    logo: '/images/brands/liulianyun.webp',
    description:
      '品牌资料列有金枕年付特惠（¥96/年，60GB/月，IPLC 1× 倍率）、四档常规周期套餐（小榴莲至大黑刺，140GB–800GB/月，月/季/半年/年付齐全）及三档一次性专线独享流量包，标示不限设备数。',
    officialUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    promotionUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: null,
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Windows', 'macOS', 'iOS', 'Android'],
    routes: ['IPLC', 'IEPL'],
    categories: ['2027', 'dedicated', 'streaming', 'ai', 'monthly', 'yearly'],
    tags: ['IPLC 专线', '1× 倍率', '全周期透明', '不限设备'],
    highlights: ['金枕小包年付特惠 ¥96/年（60GB/月）；小榴莲月付 ¥24/月（140GB）', '月/季/半年/年付四周期折扣体系完整', '提供 100GB（¥99）/ 268GB（¥218）/ 500GB（¥498）一次性专线包'],
    referencePriceNote: '金枕年付 ¥96/年（60GB/月）；小榴莲 ¥24/月（140GB，年付 ¥230.40）；100GB 一次性 ¥99',
    pros: ['周期与流量包形态完备，常规月付起步即给到 140GB 流量', 'IPLC 1× 倍率、不限设备，适合多端观影与日常访问'],
    cons: ['常规月付起步价 ¥24 略高于入门 ¥18 档；未公开节点总数'],
    suitableFor: ['月均流量在 140GB 以上或偏好 ¥96 金枕年付/一次性 100GB 备用包的用户'],
    notSuitableFor: ['极低月预算的尝鲜需求'],
    dimensions: buildDimensions({
      stability: 86,
      peakPerformance: 86,
      latency: 86,
      throughput: 86,
      nodeCoverage: 86,
      value: 85
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 14, score: 85.9 }],
    evidence: [
      {
        id: 'ev-liulianyun-1',
        title: '2026-12-31 四周期常规档与一次性专线包核验',
        type: 'official_doc',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '核验小榴莲/好榴莲/猫山王/大黑刺四周期价格、金枕年付 ¥96 及三档一次性流量包。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31'
  },
  {
    id: 'shenxing',
    slug: 'shenxing',
    name: '神行加速',
    englishName: 'ShenXing',
    logo: '/images/brands/shenxing.webp',
    description:
      '品牌资料列有 BGP 三网优化、VLESS 协议、原生 IP、全节点 1× 倍率及 50+ 节点，不限设备不限速。提供月/季/半年/年四周期套餐（¥19.88/100GB 起）、¥96 年付特惠版及三档一次性不限时流量包。',
    officialUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    promotionUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    status: 'active',
    auditStatus: 'PUBLISHED',
    nodeCount: 50,
    regions: ['香港', '台湾', '日本', '新加坡'],
    protocols: ['VLESS'],
    clients: ['Windows', 'macOS', 'iOS', 'Android'],
    routes: ['BGP'],
    categories: ['2027', 'stability', 'speed', 'monthly', 'yearly', 'new'],
    tags: ['BGP 三网优化', 'VLESS 协议', '50+ 节点', '不限设备'],
    highlights: ['性价比包 ¥19.88/月（100GB，年付 ¥190.88）至尊享包 666GB', '年付特惠版 ¥96/年（60GB/月）；不限时小包 ¥99（100GB 总量）', 'BGP 三网优化 + VLESS + 全节点 1× 倍率不限设备'],
    referencePriceNote: '性价比包 ¥19.88/月（100GB）；年付特惠 ¥96/年（60GB/月）；不限时 100GB ¥99',
    pros: ['全周期（月/季/半年/年）与不限时包定价清晰，VLESS 协议在移动与桌面端轻量流畅', '全节点 1× 倍率且不限制设备数，公开 50+ 节点参考'],
    cons: ['以 BGP 三网优化为主而非纯物理 IPLC；已核实公开地区列表集中于港台日新'],
    suitableFor: ['看重 VLESS 协议、¥19.88 透明月付或 ¥99 百G 不限时备用包的用户'],
    notSuitableFor: ['强依赖欧美小众地区或纯物理专线架构的用户'],
    dimensions: buildDimensions({
      stability: 85,
      peakPerformance: 85,
      latency: 86,
      throughput: 85,
      nodeCoverage: 85,
      value: 87
    }),
    rankingHistory: [{ date: '2026-12-31', rank: 15, score: 85.35 }],
    evidence: [
      {
        id: 'ev-shenxing-1',
        title: '2026-12-31 四周期套餐与三档不限时包核验',
        type: 'official_doc',
        recordedAt: '2026-12-31',
        sourceId: 'src-official-panel',
        summary: '核验性价比/基础/进阶/尊享四周期定价、¥96 年付特惠、三档不限时包及 BGP/VLESS 规格。'
      }
    ],
    sourceIds: ['src-official-panel'],
    lastUpdated: '2026-12-31'
  }
]

export const LAST_DATA_UPDATED = '2026-12-31'
