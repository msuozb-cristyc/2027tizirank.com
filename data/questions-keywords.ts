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
  },
  {
    id: 'q-013',
    slug: 'vpn-vs-airport-proxy-difference',
    url: '/questions/beginner/vpn-vs-airport-proxy-difference/',
    category: 'beginner',
    categoryName: '新手入门',
    title: '传统 VPN 和机场梯子有什么区别？协议、分流与日常体验对比',
    shortTitle: '传统 VPN 和机场梯子有什么区别？',
    primaryKeyword: 'VPN 和机场梯子区别',
    secondaryKeywords: ['代理与 VPN 区别', '分流规则优势', '新手选 VPN 还是机场'],
    searchIntent: 'informational',
    device: '通用',
    client: '通用',
    problemType: '概念对比',
    isHot: true,
    summary: '从传输协议、国内外规则分流、客户端自由度与国内网络抗干扰能力四个维度拆解传统 VPN 与机场代理的真实差异。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-014',
    slug: 'traffic-multiplier-explained',
    url: '/questions/airport/traffic-multiplier-explained/',
    category: 'airport',
    categoryName: '机场选购',
    title: '机场节点写的 0.5x、1x、2x 倍率是什么意思？流量怎么扣费？',
    shortTitle: '节点 0.5x / 1x / 2x 流量倍率怎么算？',
    primaryKeyword: '机场流量倍率是什么意思',
    secondaryKeywords: ['1x 倍率节点', '流量扣费计算', '专线高倍率避坑'],
    searchIntent: 'informational',
    device: '通用',
    client: '通用',
    problemType: '套餐与计费',
    summary: '讲清流量倍率如何影响真实可用流量、为何部分专线或流媒体落地节点标 2x/3x，以及如何在客户端核对倍率。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-015',
    slug: 'shadowrocket-vs-stash-vs-quantumult-x',
    url: '/questions/clients/shadowrocket-vs-stash-vs-quantumult-x/',
    category: 'clients',
    categoryName: '客户端问题',
    title: 'iOS 小火箭、Stash 和 Quantumult X 怎么选？新手与进阶对比',
    shortTitle: 'iOS 小火箭、Stash 和 Quantumult X 怎么选？',
    primaryKeyword: 'Shadowrocket 和 Stash 区别',
    secondaryKeywords: ['Quantumult X 值得买吗', 'iPhone 代理客户端对比'],
    searchIntent: 'commercial',
    device: 'iOS',
    client: 'Shadowrocket',
    problemType: '客户端选型',
    isHot: true,
    summary: '从价格门槛、订阅兼容性、规则写法、脚本能力与日常省心度横向对比三款主流 iOS 代理客户端。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-016',
    slug: 'subscription-update-failed-403-timeout',
    url: '/questions/subscription/subscription-update-failed-403-timeout/',
    category: 'subscription',
    categoryName: '订阅问题',
    title: '订阅更新提示 403、404 或超时怎么办？5 步快速修复指南',
    shortTitle: '订阅更新提示 403 / 404 / 超时怎么修？',
    primaryKeyword: '订阅更新失败 403 超时',
    secondaryKeywords: ['Clash 更新订阅报错', '订阅地址拉取超时'],
    searchIntent: 'troubleshooting',
    device: '通用',
    client: 'Clash Verge Rev',
    problemType: '订阅更新',
    summary: '按 HTTP 403/404/502 与连接超时分类定位：区分套餐过期、旧域名被屏蔽、User-Agent 限制与开启代理更新开关。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-017',
    slug: 'chatgpt-something-went-wrong-403-fix',
    url: '/questions/ai/chatgpt-something-went-wrong-403-fix/',
    category: 'ai',
    categoryName: 'AI 访问问题',
    title: 'ChatGPT 提示 Something went wrong 或 403 Forbidden 怎么解决？',
    shortTitle: 'ChatGPT 报错 403 或 Something went wrong？',
    primaryKeyword: 'ChatGPT 403 Forbidden 解决',
    secondaryKeywords: ['ChatGPT 无法加载对话', 'ChatGPT 出口 IP 风控'],
    searchIntent: 'troubleshooting',
    device: '通用',
    client: 'Clash Verge Rev',
    problemType: 'AI 报错排查',
    isHot: true,
    summary: '排查节点 IP 池污染、WebRTC/浏览器缓存残留、地区漂移与独立 AI 节点绑定，快速恢复 ChatGPT 网页与 App 对话。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-018',
    slug: 'how-to-verify-official-client-download',
    url: '/questions/security/how-to-verify-official-client-download/',
    category: 'security',
    categoryName: '安全与隐私',
    title: '怎么判断下载的梯子客户端是不是官方正版？防钓鱼核验指南',
    shortTitle: '如何识别仿冒客户端与钓鱼下载站？',
    primaryKeyword: '梯子客户端防钓鱼官方下载',
    secondaryKeywords: ['GitHub 正版客户端核验', 'SHA256 校验方法', '仿冒 Clash 网站识别'],
    searchIntent: 'informational',
    device: '通用',
    client: '通用',
    problemType: '下载安全',
    summary: '教你看懂搜索引擎里的仿冒官网、核对 GitHub 开源仓库作者与发布页，以及用系统命令校验安装包 SHA256 哈希。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-019',
    slug: 'windows-tun-mode-not-working',
    url: '/questions/windows/windows-tun-mode-not-working/',
    category: 'windows',
    categoryName: 'Windows 问题',
    title: 'Windows 开启 TUN 模式失败或服务无法安装怎么办？',
    shortTitle: 'Windows TUN 模式无法开启怎么修复？',
    primaryKeyword: 'Windows TUN 模式无法开启',
    secondaryKeywords: ['Clash Verge 服务模式安装失败', 'WinTun 驱动冲突'],
    searchIntent: 'troubleshooting',
    device: 'Windows',
    client: 'Clash Verge Rev',
    problemType: 'TUN 服务异常',
    summary: '解决管理员权限不足、杀毒软件拦截 Service 进程、旧版虚拟网卡残留以及防火墙阻断导致 TUN 无法接管流量的问题。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-020',
    slug: 'macos-sleep-wake-no-internet-fix',
    url: '/questions/macos/macos-sleep-wake-no-internet-fix/',
    category: 'macos',
    categoryName: 'macOS 问题',
    title: 'Mac 合盖休眠唤醒后代理假死、打不开网页怎么办？',
    shortTitle: 'Mac 休眠唤醒后代理假死怎么处理？',
    primaryKeyword: 'Mac 休眠唤醒后代理断网',
    secondaryKeywords: ['macOS TUN 唤醒假死', 'Mac DNS 缓存刷新'],
    searchIntent: 'troubleshooting',
    device: 'macOS',
    client: 'Clash Verge Rev',
    problemType: '休眠断连',
    summary: '解释 macOS 网络接口休眠切换时旧 TCP 连接与 Fake-IP DNS 缓存失效原因，给出快速重载内核与终端刷新 DNS 方法。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-021',
    slug: 'ios-app-update-requires-original-apple-id',
    url: '/questions/ios/ios-app-update-requires-original-apple-id/',
    category: 'ios',
    categoryName: 'iOS 问题',
    title: 'iPhone 切回国区后，之前外区下载的小火箭提示无法更新怎么办？',
    shortTitle: '切回国区后外区 App 无法更新怎么办？',
    primaryKeyword: '外区下载 App 怎么更新',
    secondaryKeywords: ['App Store 更新提示账号不符', '小火箭更新方法'],
    searchIntent: 'troubleshooting',
    device: 'iOS',
    client: 'Shadowrocket',
    problemType: '应用更新',
    summary: '讲清 iOS 应用与购买 Apple ID 的绑定规则，说明如何在 App Store 临时切回原下载账号完成无损更新且不丢本地配置。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-022',
    slug: 'android-per-app-proxy-and-private-dns',
    url: '/questions/android/android-per-app-proxy-and-private-dns/',
    category: 'android',
    categoryName: 'Android 问题',
    title: '安卓分应用代理怎么设置？私人 DNS 冲突导致断网如何处理？',
    shortTitle: '安卓分应用代理与私人 DNS 冲突排查',
    primaryKeyword: '安卓分应用代理与私人 DNS 冲突',
    secondaryKeywords: ['v2rayNG 分应用代理', 'Android 私人 DNS 无法上网'],
    searchIntent: 'troubleshooting',
    device: 'Android',
    client: 'v2rayNG',
    problemType: '分流与 DNS',
    summary: '示范在 v2rayNG 与 NekoBox 中配置绕过银行/国内软件的分应用名单，并解决系统私人 DNS（DoT）与代理 DNS 冲突。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-023',
    slug: 'youtube-4k-buffering-and-traffic-usage',
    url: '/questions/streaming/youtube-4k-buffering-and-traffic-usage/',
    category: 'streaming',
    categoryName: '流媒体问题',
    title: 'YouTube 看 4K 视频卡顿缓冲怎么排查？看一小时消耗多少流量？',
    shortTitle: 'YouTube 4K 卡顿排查与流量消耗估算',
    primaryKeyword: 'YouTube 4K 卡顿与流量消耗',
    secondaryKeywords: ['油管 4K 需要多少带宽', 'YouTube 1080P 和 4K 耗流量'],
    searchIntent: 'informational',
    device: '通用',
    client: '通用',
    problemType: '视频缓冲与流量',
    summary: '用统计信息（Stats for nerds）定位单线程吞吐瓶颈、区分 1080P/4K 60fps 常见码率区间，并估算月度套餐流量预算。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  },
  {
    id: 'q-024',
    slug: 'why-domestic-websites-slow-when-proxy-on',
    url: '/questions/troubleshooting/why-domestic-websites-slow-when-proxy-on/',
    category: 'troubleshooting',
    categoryName: '稳定性与排障',
    title: '开梯子后国内淘宝、微信、B 站变慢怎么办？规则分流排查指南',
    shortTitle: '开梯子后国内网站和 App 变慢怎么办？',
    primaryKeyword: '开梯子后国内网站变慢',
    secondaryKeywords: ['全局模式与规则模式区别', '国内流量误走代理'],
    searchIntent: 'troubleshooting',
    device: '通用',
    client: 'Clash Verge Rev',
    problemType: '分流异常',
    isHot: true,
    summary: '排查误开全局模式、GeoIP/GeoSite 规则陈旧与海外 DNS 解析把国内 CDN 绕路国外等三大成因，恢复国内直连速度。',
    updatedAt: '2026-12-29',
    status: 'PUBLISHED'
  }
]
