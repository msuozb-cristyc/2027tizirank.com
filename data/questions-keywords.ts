export type QuestionCategorySlug =
  | 'beginner'
  | 'airport'
  | 'clients'
  | 'windows'
  | 'macos'
  | 'android'
  | 'ios'
  | 'subscription'
  | 'ai'
  | 'streaming'
  | 'security'
  | 'troubleshooting'

export type QuestionDevice = '通用' | 'Windows' | 'macOS' | 'iOS' | 'Android' | 'Linux'
export type QuestionClient = '通用' | 'Clash Verge Rev' | 'Shadowrocket' | 'v2rayN' | 'v2rayNG' | 'sing-box' | 'Mihomo Party'

export interface QuestionCategoryMeta {
  slug: QuestionCategorySlug
  name: string
  url: string
  targetCount: number
  description: string
}

export interface QuestionArticleMeta {
  id: string
  slug: string
  url: string
  category: QuestionCategorySlug
  categoryName: string
  title: string
  shortTitle: string
  primaryKeyword: string
  secondaryKeywords: string[]
  searchIntent: 'informational' | 'commercial' | 'troubleshooting'
  device: QuestionDevice
  client: QuestionClient
  problemType: string
  isHot?: boolean
  summary: string
  updatedAt: string
  status: 'PUBLISHED' | 'PLANNED'
}

export const QUESTION_TARGET_TOTAL = 205

export const QUESTION_CATEGORIES: QuestionCategoryMeta[] = [
  { slug: 'beginner', name: '新手入门', url: '/questions/beginner/', targetCount: 20, description: '梯子基础概念、与传统 VPN 区别、免费梯子风险与新手首单避坑。' },
  { slug: 'airport', name: '机场选购', url: '/questions/airport/', targetCount: 25, description: '专线与中转区别、1x 倍率判断、月付与年付取舍及防跑路识别。' },
  { slug: 'clients', name: '客户端问题', url: '/questions/clients/', targetCount: 30, description: 'Clash Verge Rev、Shadowrocket、v2rayN、v2rayNG、sing-box 核心差异与选型。' },
  { slug: 'windows', name: 'Windows 问题', url: '/questions/windows/', targetCount: 10, description: 'Win11 系统代理残留、TUN 服务模式安装与防火墙端口冲突。' },
  { slug: 'macos', name: 'macOS 问题', url: '/questions/macos/', targetCount: 10, description: 'Mac 芯片架构选包、隔离属性放行、休眠断网与系统代理恢复。' },
  { slug: 'android', name: 'Android 问题', url: '/questions/android/', targetCount: 10, description: '安卓锁屏杀后台、分应用代理与私人 DNS 冲突处理。' },
  { slug: 'ios', name: 'iOS 问题', url: '/questions/ios/', targetCount: 10, description: 'iPhone 外区下载、VPN 描述文件权限与 50MB 内存断连。' },
  { slug: 'subscription', name: '订阅问题', url: '/questions/subscription/', targetCount: 25, description: '订阅格式转换、更新失败、链接泄露重置与多订阅管理。' },
  { slug: 'ai', name: 'AI 访问问题', url: '/questions/ai/', targetCount: 10, description: 'ChatGPT 403、Claude 封控避坑、Gemini 地区限制与 CLI 代理。' },
  { slug: 'streaming', name: '流媒体问题', url: '/questions/streaming/', targetCount: 10, description: 'Netflix 自制剧限制、YouTube 4K 缓冲与流量消耗估算。' },
  { slug: 'security', name: '安全与隐私', url: '/questions/security/', targetCount: 15, description: 'HTTPS 加密边界、防仿冒客户端钓鱼与公共 Wi-Fi 防护。' },
  { slug: 'troubleshooting', name: '稳定性与排障', url: '/questions/troubleshooting/', targetCount: 30, description: '晚高峰掉速、节点超时、DNS 污染与部分应用不走代理。' }
]

export const QUESTION_ARTICLES: QuestionArticleMeta[] = [
  {
    id: 'q-001',
    slug: 'free-tizi-safe-or-not',
    url: '/questions/beginner/free-tizi-safe-or-not/',
    category: 'beginner',
    categoryName: '新手入门',
    title: '免费梯子能用吗？安全风险、出口污染与低成本合规替代方案',
    shortTitle: '免费梯子能用吗？有哪些真实风险？',
    primaryKeyword: '免费梯子能用吗',
    secondaryKeywords: ['免费梯子安全吗', '免费机场风险', '低预算梯子替代'],
    searchIntent: 'informational',
    device: '通用',
    client: '通用',
    problemType: '概念与风险',
    isHot: true,
    summary: '讲清免费节点为何频繁触发 Cloudflare 验证、存在流量审计风险，以及每月 15 元内更稳妥的替代思路。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-002',
    slug: 'how-to-judge-airport-reliability',
    url: '/questions/airport/how-to-judge-airport-reliability/',
    category: 'airport',
    categoryName: '机场选购',
    title: '怎么判断一家机场靠不靠谱？6 个可复核信号与防跑路清单',
    shortTitle: '怎么判断一家机场靠不靠谱？',
    primaryKeyword: '怎么判断机场靠不靠谱',
    secondaryKeywords: ['机场防跑路', '靠谱梯子怎么选', '新机场避坑'],
    searchIntent: 'commercial',
    device: '通用',
    client: '通用',
    problemType: '选购决策',
    isHot: true,
    summary: '不看广告口号，从定价成本常识、协议更新、倍率透明、退款条款与月付试错 6 个可验证信号排查风险。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-003',
    slug: 'clash-verge-vs-mihomo-party',
    url: '/questions/clients/clash-verge-vs-mihomo-party/',
    category: 'clients',
    categoryName: '客户端问题',
    title: 'Clash Verge Rev 和 Mihomo Party 怎么选？架构、内存与覆写体验对比',
    shortTitle: 'Clash Verge Rev 和 Mihomo Party 怎么选？',
    primaryKeyword: 'Clash Verge Rev 和 Mihomo Party 区别',
    secondaryKeywords: ['Mihomo 客户端推荐', 'Clash 替代软件'],
    searchIntent: 'informational',
    device: 'Windows',
    client: 'Clash Verge Rev',
    problemType: '客户端选型',
    isHot: true,
    summary: '同为 Mihomo 内核，对比 Tauri 与 Electron 架构开销、TUN 服务安装、规则覆写与日常维护差异。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-004',
    slug: 'subscription-link-leaked-what-to-do',
    url: '/questions/subscription/subscription-link-leaked-what-to-do/',
    category: 'subscription',
    categoryName: '订阅问题',
    title: '机场订阅链接不小心泄露了怎么办？3 分钟止损重置与防盗刷指南',
    shortTitle: '订阅链接泄露了怎么办？如何止损？',
    primaryKeyword: '订阅链接泄露怎么办',
    secondaryKeywords: ['重置机场订阅', '订阅被盗刷流量', '在线订阅转换安全吗'],
    searchIntent: 'troubleshooting',
    device: '通用',
    client: '通用',
    problemType: '订阅安全',
    isHot: true,
    summary: '手把手完成后台一键重置订阅 Token、更新所有设备配置，并解释为何不要把订阅贴进陌生在线转换站。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-005',
    slug: 'why-chatgpt-claude-block-hong-kong',
    url: '/questions/ai/why-chatgpt-claude-block-hong-kong/',
    category: 'ai',
    categoryName: 'AI 访问问题',
    title: '为什么香港节点延迟最低，却打不开 ChatGPT、Claude 和 Gemini？',
    shortTitle: '为什么香港节点打不开 ChatGPT / Claude？',
    primaryKeyword: '香港节点打不开 ChatGPT',
    secondaryKeywords: ['Claude 地区不支持', 'Gemini 香港不可用', 'AI 节点选哪个地区'],
    searchIntent: 'troubleshooting',
    device: '通用',
    client: 'Clash Verge Rev',
    problemType: 'AI 访问限制',
    isHot: true,
    summary: '解释三大 AI 平台的地理围栏政策、客户端独立 AI 手动策略组写法，以及新加坡/日本/美国节点取舍。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-006',
    slug: 'can-airport-see-my-browsing-content',
    url: '/questions/security/can-airport-see-my-browsing-content/',
    category: 'security',
    categoryName: '安全与隐私',
    title: '用机场梯子时，服务商能看到我的聊天内容、密码和浏览记录吗？',
    shortTitle: '机场服务商能看到我的浏览内容和密码吗？',
    primaryKeyword: '机场能看到浏览记录吗',
    secondaryKeywords: ['代理隐私安全', 'HTTPS 加密边界', 'SNI 域名可见性'],
    searchIntent: 'informational',
    device: '通用',
    client: '通用',
    problemType: '隐私与加密',
    isHot: true,
    summary: '用通俗网络分层讲清 HTTPS/TLS 下服务商“看得到什么（域名 SNI/流量）”与“看不到什么（正文/密码）”。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-007',
    slug: 'windows-no-internet-after-closing-proxy',
    url: '/questions/windows/windows-no-internet-after-closing-proxy/',
    category: 'windows',
    categoryName: 'Windows 问题',
    title: 'Windows 关闭代理软件后浏览器打不开任何网页怎么办？',
    shortTitle: 'Windows 关闭代理后彻底断网怎么修？',
    primaryKeyword: '关闭代理后无法上网 Windows',
    secondaryKeywords: ['Windows 系统代理残留', '退出 Clash 断网'],
    searchIntent: 'troubleshooting',
    device: 'Windows',
    client: 'Clash Verge Rev',
    problemType: '系统代理残留',
    isHot: true,
    summary: '30 秒通过系统网络设置与 PowerShell 清除异常退出留下的 127.0.0.1 代理残留并恢复正常上网。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-008',
    slug: 'macos-app-damaged-cannot-open',
    url: '/questions/macos/macos-app-damaged-cannot-open/',
    category: 'macos',
    categoryName: 'macOS 问题',
    title: 'Mac 安装代理客户端提示“已损坏，无法打开”怎么安全处理？',
    shortTitle: 'Mac 安装客户端提示“已损坏”怎么处理？',
    primaryKeyword: 'Mac 客户端提示已损坏',
    secondaryKeywords: ['macOS 解除隔离属性', 'xattr quarantine 安全吗'],
    searchIntent: 'troubleshooting',
    device: 'macOS',
    client: 'Clash Verge Rev',
    problemType: '系统权限',
    summary: '解释 macOS Gatekeeper 隔离标记成因、官方校验前提与 `xattr -dr com.apple.quarantine` 安全放行步骤。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-009',
    slug: 'iphone-vpn-keeps-disconnecting',
    url: '/questions/ios/iphone-vpn-keeps-disconnecting/',
    category: 'ios',
    categoryName: 'iOS 问题',
    title: 'iPhone 开小火箭或 Stash 锁屏一会就自动断开怎么解决？',
    shortTitle: 'iPhone 代理锁屏自动断开怎么解决？',
    primaryKeyword: 'iPhone 梯子自动断开',
    secondaryKeywords: ['Shadowrocket 锁屏断线', 'iOS 50MB 内存限制'],
    searchIntent: 'troubleshooting',
    device: 'iOS',
    client: 'Shadowrocket',
    problemType: '频繁断线',
    summary: '定位 iOS Network Extension 50MB 内存上限、精简超大规则集、关闭 Wi-Fi 助理与配置按需连接。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-010',
    slug: 'android-proxy-killed-in-background',
    url: '/questions/android/android-proxy-killed-in-background/',
    category: 'android',
    categoryName: 'Android 问题',
    title: '安卓手机开梯子切后台或息屏就被杀掉断网怎么设置？',
    shortTitle: '安卓代理息屏被杀后台怎么设置保活？',
    primaryKeyword: '安卓梯子后台断连',
    secondaryKeywords: ['v2rayNG 后台被杀', '国产手机代理保活'],
    searchIntent: 'troubleshooting',
    device: 'Android',
    client: 'v2rayNG',
    problemType: '后台保活',
    summary: '覆盖 HyperOS/MIUI、HarmonyOS、ColorOS、OriginOS 电池无限制、后台加锁与常驻通知设置。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-011',
    slug: 'netflix-only-shows-originals-fix',
    url: '/questions/streaming/netflix-only-shows-originals-fix/',
    category: 'streaming',
    categoryName: '流媒体问题',
    title: 'Netflix 只能看自制剧、搜不到非自制热门剧集是什么原因？',
    shortTitle: 'Netflix 只能看自制剧是什么原因？',
    primaryKeyword: 'Netflix 只能看自制剧',
    secondaryKeywords: ['流媒体解锁原理', 'Netflix 地区片库切换'],
    searchIntent: 'troubleshooting',
    device: '通用',
    client: '通用',
    problemType: '流媒体解锁',
    summary: '解释 Netflix 针对机房 IP 的分级限流策略、如何核对客户端分流规则以及切换支持流媒体落地节点。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-012',
    slug: 'why-browser-works-but-terminal-fails',
    url: '/questions/troubleshooting/why-browser-works-but-terminal-fails/',
    category: 'troubleshooting',
    categoryName: '稳定性与排障',
    title: '为什么浏览器能上外网，但 Git、npm、Python 和 AI CLI 却超时？',
    shortTitle: '浏览器能上但终端 Git / CLI 超时怎么办？',
    primaryKeyword: '浏览器能代理但终端超时',
    secondaryKeywords: ['Git 代理设置', 'TUN 模式接管终端', 'HTTP_PROXY 环境变量'],
    searchIntent: 'troubleshooting',
    device: '通用',
    client: 'Clash Verge Rev',
    problemType: '应用未走代理',
    isHot: true,
    summary: '拆解系统代理与 TUN 虚拟网卡的生效边界，给出 TUN 一键接管与临时终端环境变量两套实用解法。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  }
]
