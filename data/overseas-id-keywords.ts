export type OverseasIdCategorySlug =
  | 'apple-id'
  | 'us-apple-id'
  | 'jp-apple-id'
  | 'hk-apple-id'
  | 'account-security'
  | 'payment'
  | 'troubleshooting'
  | 'google-account'

export interface OverseasIdCategoryMeta {
  slug: OverseasIdCategorySlug
  name: string
  regionTag: string
  url: string
  targetCount: number
  description: string
}

export interface OverseasIdArticleMeta {
  id: string
  slug: string
  url: string
  category: OverseasIdCategorySlug
  categoryName: string
  region: '通用' | '美区' | '日区' | '港区' | 'Google'
  title: string
  shortTitle: string
  primaryKeyword: string
  secondaryKeywords: string[]
  searchIntent: 'informational' | 'how-to' | 'troubleshooting'
  isHot?: boolean
  summary: string
  officialRef: string
  updatedAt: string
  status: 'PUBLISHED' | 'PLANNED'
}

export const OVERSEAS_ID_TARGET_TOTAL = 150

export const OVERSEAS_ID_CATEGORIES: OverseasIdCategoryMeta[] = [
  { slug: 'apple-id', name: '海外 Apple ID 基础', regionTag: 'Apple 通用', url: '/overseas-id/apple-id/', targetCount: 15, description: '外区 Apple ID 概念、iCloud 与媒体与购买项目分离登录原则及官方规则。' },
  { slug: 'us-apple-id', name: '美区 Apple ID', regionTag: '美国 US', url: '/overseas-id/us-apple-id/', targetCount: 20, description: '美区 Apple ID 注册、免税州账单地址规范、App Store 下载与充值说明。' },
  { slug: 'jp-apple-id', name: '日区 Apple ID', regionTag: '日本 JP', url: '/overseas-id/jp-apple-id/', targetCount: 15, description: '日区 App Store 注册要点、日区特色应用生态与支付方式说明。' },
  { slug: 'hk-apple-id', name: '港区 Apple ID', regionTag: '香港 HK', url: '/overseas-id/hk-apple-id/', targetCount: 15, description: '港区 Apple ID 与美区差异、中文界面体验及 AI 应用地区限制对比。' },
  { slug: 'account-security', name: '账号安全与双重认证', regionTag: '安全防护', url: '/overseas-id/account-security/', targetCount: 25, description: '2FA 双重认证、受信任手机号、共享账号锁机风险与官方账号恢复。' },
  { slug: 'payment', name: '付款方式与礼品卡', regionTag: '支付充值', url: '/overseas-id/payment/', targetCount: 20, description: '无付款方式（None）选项、官方礼品卡兑换、余额清零与切区限制。' },
  { slug: 'troubleshooting', name: '注册与登录故障排查', regionTag: '故障排查', url: '/overseas-id/troubleshooting/', targetCount: 25, description: '此时无法创建账号、账号已停用、App Store 无法连接与验证码异常排查。' },
  { slug: 'google-account', name: 'Google 与其他海外账号', regionTag: 'Google / 跨平台', url: '/overseas-id/google-account/', targetCount: 15, description: 'Google 账号注册、关联地区查看、Play 商店地区与账号安全加固。' }
]

export const OVERSEAS_ID_ARTICLES: OverseasIdArticleMeta[] = [
  {
    id: 'oid-001',
    slug: 'app-store-vs-icloud-safe-login',
    url: '/overseas-id/apple-id/app-store-vs-icloud-safe-login/',
    category: 'apple-id',
    categoryName: '海外 Apple ID 基础',
    region: '通用',
    title: 'iPhone 登录外区 Apple ID 的正确姿势：为什么绝不要登录系统 iCloud？',
    shortTitle: '正确切换外区 App Store（绝不登 iCloud）',
    primaryKeyword: '外区 Apple ID 正确登录方法',
    secondaryKeywords: ['App Store 切换账号', 'iCloud 与媒体与购买项目区别', '防止 iPhone 锁机'],
    searchIntent: 'how-to',
    isHot: true,
    summary: '讲清系统 iCloud 与 App Store 独立登录的边界，避免误登他人账号引发查找我的 iPhone 激活锁风险。',
    officialRef: 'https://support.apple.com/zh-cn/108647',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-002',
    slug: 'switch-apple-id-region-checklist',
    url: '/overseas-id/apple-id/switch-apple-id-region-checklist/',
    category: 'apple-id',
    categoryName: '海外 Apple ID 基础',
    region: '通用',
    title: '更改现有 Apple ID 国家或地区前必须完成的 6 项官方核对清单',
    shortTitle: '更改 Apple ID 地区前必查 6 项条件',
    primaryKeyword: '更改 Apple ID 国家或地区',
    secondaryKeywords: ['Apple ID 切区失败', '余额清零切区', '取消订阅再切区'],
    searchIntent: 'how-to',
    summary: '依据 Apple 官方政策，整理余额清零、取消有效订阅、退出家庭共享与预购处理等切区前置条件。',
    officialRef: 'https://support.apple.com/zh-cn/118283',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-003',
    slug: 'us-apple-id-official-registration-guide',
    url: '/overseas-id/us-apple-id/us-apple-id-official-registration-guide/',
    category: 'us-apple-id',
    categoryName: '美区 Apple ID',
    region: '美区',
    title: '美区 Apple ID 合规注册完整指南：官方入口、验证流程与初次激活步骤',
    shortTitle: '美区 Apple ID 官方注册与激活指南',
    primaryKeyword: '美区 Apple ID 注册教程',
    secondaryKeywords: ['美国苹果账号注册', '外区 App Store 注册', '免税州账单设置'],
    searchIntent: 'how-to',
    isHot: true,
    summary: '全程依托 account.apple.com 官方页面完成个人独立美区账号创建、邮箱与手机号验证及 App Store 首次激活。',
    officialRef: 'https://account.apple.com/',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-004',
    slug: 'us-vs-hk-vs-jp-apple-id-comparison',
    url: '/overseas-id/us-apple-id/us-vs-hk-vs-jp-apple-id-comparison/',
    category: 'us-apple-id',
    categoryName: '美区 Apple ID',
    region: '美区',
    title: '美区、日区、港区 Apple ID 怎么选？应用生态、AI 工具与支付差异对比',
    shortTitle: '美区、日区、港区 Apple ID 差异对比',
    primaryKeyword: '美区日区港区 Apple ID 区别',
    secondaryKeywords: ['外区 Apple ID 选哪个区', '下载 ChatGPT 用哪个区'],
    searchIntent: 'informational',
    isHot: true,
    summary: '从 ChatGPT/Claude/Gemini 上架情况、代理客户端获取、礼品卡渠道与税率差异横向对比三大外区。',
    officialRef: 'https://support.apple.com/zh-cn/118283',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-005',
    slug: 'jp-apple-id-guide',
    url: '/overseas-id/jp-apple-id/jp-apple-id-guide/',
    category: 'jp-apple-id',
    categoryName: '日区 Apple ID',
    region: '日区',
    title: '日区 Apple ID 使用指南：应用生态、日文片假名填写与支付方式说明',
    shortTitle: '日区 Apple ID 注册与使用说明',
    primaryKeyword: '日区 Apple ID 教程',
    secondaryKeywords: ['日本 App Store 账号', '日区礼品卡充值'],
    searchIntent: 'how-to',
    summary: '整理日区 App Store 的特色应用生态、地址与姓名片假名格式规范，以及正规日区礼品卡充值注意点。',
    officialRef: 'https://support.apple.com/ja-jp/118283',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-006',
    slug: 'hk-apple-id-guide',
    url: '/overseas-id/hk-apple-id/hk-apple-id-guide/',
    category: 'hk-apple-id',
    categoryName: '港区 Apple ID',
    region: '港区',
    title: '港区 Apple ID 使用指南：优势、局限性与 AI 应用上架边界详解',
    shortTitle: '港区 Apple ID 优势与局限性说明',
    primaryKeyword: '港区 Apple ID 教程',
    secondaryKeywords: ['香港苹果账号', '港区 App Store 能下 ChatGPT 吗'],
    searchIntent: 'informational',
    summary: '客观对比港区账号的全中文界面便利度与不支持部分海外 AI 应用的局限，帮你判断是否需要搭配美区账号。',
    officialRef: 'https://support.apple.com/zh-hk/118283',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-007',
    slug: 'apple-id-two-factor-and-shared-risk',
    url: '/overseas-id/account-security/apple-id-two-factor-and-shared-risk/',
    category: 'account-security',
    categoryName: '账号安全与双重认证',
    region: '通用',
    title: '海外 Apple ID 双重认证（2FA）设置与远离共享账号锁机安全手册',
    shortTitle: '双重认证（2FA）与远离共享账号锁机',
    primaryKeyword: 'Apple ID 双重认证安全指南',
    secondaryKeywords: ['共享 Apple ID 锁机风险', '受信任手机号管理'],
    searchIntent: 'informational',
    isHot: true,
    summary: '说明为何严禁使用来路不明的共享 Apple ID、如何为个人外区号配置 2FA 与备用受信任电话。',
    officialRef: 'https://support.apple.com/zh-cn/102660',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-008',
    slug: 'apple-id-recovery-guide',
    url: '/overseas-id/account-security/apple-id-recovery-guide/',
    category: 'account-security',
    categoryName: '账号安全与双重认证',
    region: '通用',
    title: '忘记外区 Apple ID 密码或账号被锁？官方 iforgot 找回与恢复流程',
    shortTitle: '外区 Apple ID 密码忘记与账号恢复',
    primaryKeyword: 'Apple ID 账号恢复教程',
    secondaryKeywords: ['Apple ID 已停用怎么解封', 'iforgot 官方找回'],
    searchIntent: 'troubleshooting',
    summary: '通过 Apple 官方 iforgot.apple.com 恢复账号访问权限的标准流程、等待期说明与防永久丢失要点。',
    officialRef: 'https://support.apple.com/zh-cn/118574',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-009',
    slug: 'us-apple-gift-card-official-guide',
    url: '/overseas-id/payment/us-apple-gift-card-official-guide/',
    category: 'payment',
    categoryName: '付款方式与礼品卡',
    region: '美区',
    title: '美区 App Store 官方礼品卡购买、兑换与防黑卡封号指南',
    shortTitle: '美区 Apple 礼品卡正规购买与防黑卡',
    primaryKeyword: '美区 Apple 礼品卡充值',
    secondaryKeywords: ['App Store 兑换礼品卡', '防止黑卡封号', '美区买 Shadowrocket'],
    searchIntent: 'how-to',
    isHot: true,
    summary: '讲解正规渠道（Apple 官网、Amazon 官方自营）获取电子礼品卡及 App Store 兑换流程，警惕低价黑卡风险。',
    officialRef: 'https://support.apple.com/zh-cn/118242',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-010',
    slug: 'apple-id-payment-none-option',
    url: '/overseas-id/payment/apple-id-payment-none-option/',
    category: 'payment',
    categoryName: '付款方式与礼品卡',
    region: '通用',
    title: '注册或切换外区 Apple ID 时没有“无（None）”付款选项怎么办？',
    shortTitle: '没有“无（None）”付款方式选项怎么办？',
    primaryKeyword: 'Apple ID 没有无付款方式',
    secondaryKeywords: ['美区 Apple ID 跳过绑卡', 'App Store 付款方式移除'],
    searchIntent: 'troubleshooting',
    summary: '依据 Apple 官方规则排查为何看不到“无（None）”选项：待扣款账单、有效订阅、家庭共享与首次免费 App 激活法。',
    officialRef: 'https://support.apple.com/zh-cn/118293',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-011',
    slug: 'cannot-create-apple-id-at-this-time',
    url: '/overseas-id/troubleshooting/cannot-create-apple-id-at-this-time/',
    category: 'troubleshooting',
    categoryName: '注册与登录故障排查',
    region: '通用',
    title: '注册外区 Apple ID 提示“此时无法创建您的账户”怎么排查？',
    shortTitle: '提示“此时无法创建您的账户”排查',
    primaryKeyword: '此时无法创建您的账户 Apple ID',
    secondaryKeywords: ['外区苹果账号注册失败', 'Apple ID 注册风控'],
    searchIntent: 'troubleshooting',
    isHot: true,
    summary: '定位出口 IP 风控、邮箱信誉、同设备短时间高频注册与浏览器缓存问题，给出合规重试路径。',
    officialRef: 'https://support.apple.com/zh-cn/108647',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-012',
    slug: 'google-account-region-and-security-guide',
    url: '/overseas-id/google-account/google-account-region-and-security-guide/',
    category: 'google-account',
    categoryName: 'Google 与其他海外账号',
    region: 'Google',
    title: 'Google 账号地区关联查看、Play 商店地区与 2FA 安全加固指南',
    shortTitle: 'Google 账号地区关联与安全加固指南',
    primaryKeyword: 'Google 账号地区查看与修改',
    secondaryKeywords: ['Google Play 切换地区', 'Gemini 账号地区关联', 'Google 2FA 设置'],
    searchIntent: 'how-to',
    isHot: true,
    summary: '解释 Google 账号关联国家如何影响 Gemini 与 Google Play，以及开启两步验证与备用验证码的规范做法。',
    officialRef: 'https://policies.google.com/terms',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-013',
    slug: 'manage-multiple-region-apple-ids',
    url: '/overseas-id/apple-id/manage-multiple-region-apple-ids/',
    category: 'apple-id',
    categoryName: '海外 Apple ID 基础',
    region: '通用',
    title: '一台 iPhone 同时管理国区和外区 Apple ID：下载、更新与资料隔离规范',
    shortTitle: '一台 iPhone 共存国区与外区 Apple ID',
    primaryKeyword: '多地区 Apple ID 共存管理',
    secondaryKeywords: ['国区美区切换影响照片吗', 'Apple Music 切换账号缓存'],
    searchIntent: 'how-to',
    isHot: true,
    summary: '理清主号守 iCloud、副号仅在 App Store 切换的日常管理规范，说明切换时对照片、微信聊天记录与 Apple Music 离线曲库的真实影响。',
    officialRef: 'https://support.apple.com/zh-cn/108647',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-014',
    slug: 'us-tax-free-states-billing-guide',
    url: '/overseas-id/us-apple-id/us-tax-free-states-billing-guide/',
    category: 'us-apple-id',
    categoryName: '美区 Apple ID',
    region: '美区',
    title: '美区 Apple ID 免税州账单地址是什么？5 个免销售税州说明',
    shortTitle: '美区 Apple ID 5 大免销售税州说明',
    primaryKeyword: '美区 Apple ID 免税州地址',
    secondaryKeywords: ['美国免税州俄勒冈特拉华', 'App Store 消费税差异'],
    searchIntent: 'informational',
    summary: '说明美国 5 个无州级销售税州（OR/DE/MT/NH/AK）的税制背景，以及填写个人账单地址时避免触发风控的注意事项。',
    officialRef: 'https://support.apple.com/zh-cn/118283',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-015',
    slug: 'download-chatgpt-claude-ios-us-store',
    url: '/overseas-id/us-apple-id/download-chatgpt-claude-ios-us-store/',
    category: 'us-apple-id',
    categoryName: '美区 Apple ID',
    region: '美区',
    title: '用美区 Apple ID 在 iPhone 下载 ChatGPT、Claude 与 Gemini 官方版指南',
    shortTitle: '美区 App Store 下载正版 ChatGPT / Claude',
    primaryKeyword: '美区 App Store 下载 ChatGPT',
    secondaryKeywords: ['iPhone 识别正版 ChatGPT', 'iOS 下载 Claude 和 Gemini'],
    searchIntent: 'how-to',
    isHot: true,
    summary: '教你在美区 App Store 核对 OpenAI、Anthropic、Google LLC 官方开发者标识，避开高价仿冒套壳 AI 应用。',
    officialRef: 'https://apps.apple.com/',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-016',
    slug: 'jp-apple-id-payment-and-gift-card',
    url: '/overseas-id/jp-apple-id/jp-apple-id-payment-and-gift-card/',
    category: 'jp-apple-id',
    categoryName: '日区 Apple ID',
    region: '日区',
    title: '日区 App Store 付款方式、正规日元礼品卡兑换与税率说明',
    shortTitle: '日区 Apple ID 付款方式与日元礼品卡',
    primaryKeyword: '日区 Apple ID 充值与礼品卡',
    secondaryKeywords: ['日本 Apple Gift Card 兑换', '日区 App Store 绑卡限制'],
    searchIntent: 'how-to',
    summary: '梳理日区 App Store 支持的正规支付渠道、Apple 日本官网或 Amazon.co.jp 自营礼品卡兑换流程，以及跨区不通用规则。',
    officialRef: 'https://support.apple.com/ja-jp/118242',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-017',
    slug: 'hk-apple-id-vs-tw-apple-id',
    url: '/overseas-id/hk-apple-id/hk-apple-id-vs-tw-apple-id/',
    category: 'hk-apple-id',
    categoryName: '港区 Apple ID',
    region: '港区',
    title: '港区与台区 Apple ID 怎么选？中文应用、AI 工具与支付方式对比',
    shortTitle: '港区与台区 Apple ID 核心差异对比',
    primaryKeyword: '港区和台区 Apple ID 区别',
    secondaryKeywords: ['台湾 Apple ID 能下 ChatGPT 吗', '港澳台 App Store 对比'],
    searchIntent: 'informational',
    summary: '对比港区与台区在 ChatGPT/Gemini 上架差异、繁体中文应用生态、主流代理客户端价格与正规充值便利度。',
    officialRef: 'https://support.apple.com/zh-tw/118283',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-018',
    slug: 'apple-id-trusted-phone-number-guide',
    url: '/overseas-id/account-security/apple-id-trusted-phone-number-guide/',
    category: 'account-security',
    categoryName: '账号安全与双重认证',
    region: '通用',
    title: '外区 Apple ID 绑中国大陆手机号安全吗？受信任号码变更与备份要点',
    shortTitle: '外区 Apple ID 绑大陆手机号与更换号码',
    primaryKeyword: '外区 Apple ID 绑大陆手机号安全吗',
    secondaryKeywords: ['Apple ID 添加备用受信任电话', '更换手机号前处理'],
    searchIntent: 'informational',
    summary: '明确 Apple 官方允许外区账号绑定中国大陆 +86 受信任号码接收双重认证，并给出换号前先增后删的安全操作顺序。',
    officialRef: 'https://support.apple.com/zh-cn/102660',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-019',
    slug: 'apple-id-phishing-and-activation-lock-prevention',
    url: '/overseas-id/account-security/apple-id-phishing-and-activation-lock-prevention/',
    category: 'account-security',
    categoryName: '账号安全与双重认证',
    region: '通用',
    title: '识别外区 Apple ID 钓鱼邮件与“登录 iCloud 锁机”骗局防范清单',
    shortTitle: 'Apple ID 钓鱼邮件与锁机骗局防范',
    primaryKeyword: 'Apple ID 激活锁防骗指南',
    secondaryKeywords: ['识别假冒 Apple 邮件', '丢失模式勒索防范'],
    searchIntent: 'informational',
    isHot: true,
    summary: '对照 Apple 官方反钓鱼标准，拆解“免费借用外区号要求登设置 iCloud”与伪造官方续费邮件两大高频骗局及应急止损办法。',
    officialRef: 'https://support.apple.com/zh-cn/102568',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-020',
    slug: 'clear-apple-id-balance-before-region-switch',
    url: '/overseas-id/payment/clear-apple-id-balance-before-region-switch/',
    category: 'payment',
    categoryName: '付款方式与礼品卡',
    region: '通用',
    title: 'Apple ID 账户里有几毛钱余额清不掉、无法切换地区怎么办？',
    shortTitle: '账户有零头余额无法切区怎么清零？',
    primaryKeyword: 'Apple ID 零头余额清零切区',
    secondaryKeywords: ['App Store 余额不足一元怎么花掉', '联系 Apple 支持清零余额'],
    searchIntent: 'troubleshooting',
    summary: '当账户剩余余额低于单件商品最低价时，说明补足消费与通过 Apple 官方支持申请人工清零余额的合规路径。',
    officialRef: 'https://support.apple.com/zh-cn/118283',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-021',
    slug: 'apple-id-subscription-cancel-and-refund',
    url: '/overseas-id/payment/apple-id-subscription-cancel-and-refund/',
    category: 'payment',
    categoryName: '付款方式与礼品卡',
    region: '通用',
    title: '外区 App Store 自动续费取消与 Apple 官方退款申请完整流程',
    shortTitle: '外区 App Store 取消订阅与官方退款',
    primaryKeyword: '外区 App Store 取消订阅与退款',
    secondaryKeywords: ['reportaproblem.apple.com 退款', '取消试用自动扣款'],
    searchIntent: 'how-to',
    summary: '详解在 iPhone 设置中提前 24 小时关闭自动续订，以及通过 reportaproblem.apple.com 提交官方误扣款退款的步骤。',
    officialRef: 'https://support.apple.com/zh-cn/118223',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-022',
    slug: 'apple-id-disabled-in-app-store-fix',
    url: '/overseas-id/troubleshooting/apple-id-disabled-in-app-store-fix/',
    category: 'troubleshooting',
    categoryName: '注册与登录故障排查',
    region: '通用',
    title: '提示“您的账户已在 App Store 和 iTunes 中被禁用”怎么申诉恢复？',
    shortTitle: '提示 App Store 账户已被禁用怎么申诉？',
    primaryKeyword: 'App Store 账户已被禁用怎么办',
    secondaryKeywords: ['Apple ID 媒体与购买项目被停用', '联系 Apple 支持解封'],
    searchIntent: 'troubleshooting',
    isHot: true,
    summary: '区分普通安全锁定与媒体商店风控禁用，整理常见触发诱因（黑卡/拒付/高频异常登录）及通过 getsupport.apple.com 申诉准备材料。',
    officialRef: 'https://support.apple.com/zh-cn/102640',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-023',
    slug: 'apple-id-verification-code-not-received',
    url: '/overseas-id/troubleshooting/apple-id-verification-code-not-received/',
    category: 'troubleshooting',
    categoryName: '注册与登录故障排查',
    region: '通用',
    title: '外区 Apple ID 登录收不到双重认证短信或弹窗验证码怎么排查？',
    shortTitle: '外区 Apple ID 收不到验证码怎么排查？',
    primaryKeyword: 'Apple ID 收不到验证码怎么办',
    secondaryKeywords: ['双重认证短信延迟', '从受信任设备手动获取验证码'],
    searchIntent: 'troubleshooting',
    summary: '排查运营商国际短信拦截、频次限流与时间不同步问题，并演示直接在受信任 iPhone 设置里离线生成 6 位验证码。',
    officialRef: 'https://support.apple.com/zh-cn/102606',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'oid-024',
    slug: 'google-play-region-switch-and-payment-profile',
    url: '/overseas-id/google-account/google-play-region-switch-and-payment-profile/',
    category: 'google-account',
    categoryName: 'Google 与其他海外账号',
    region: 'Google',
    title: 'Google Play 商店地区切换条件、付款资料冲突与每年一次限制详解',
    shortTitle: 'Google Play 地区切换与付款资料规则',
    primaryKeyword: 'Google Play 切换地区与付款资料',
    secondaryKeywords: ['Google Play 每年只能改一次地区', 'pay.google.com 付款资料管理'],
    searchIntent: 'how-to',
    summary: '依据 Google 官方帮助文档讲清 Play 商店 12 个月锁定期、家庭组限制、多付款资料冲突清理以及余额跨区不可用规则。',
    officialRef: 'https://support.google.com/googleplay/answer/7431675',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  }
]
