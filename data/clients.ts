import type { ClientAppRecord, ClientPlatform } from '../src/types'

export const CLIENT_PLATFORMS: {
  id: ClientPlatform
  slug: string
  label: string
  subtitle: string
}[] = [
  { id: 'Windows', slug: 'windows', label: 'Windows', subtitle: 'Clash Verge Rev / v2rayN / FlClash / Karing / Hiddify' },
  { id: 'macOS', slug: 'macos', label: 'macOS', subtitle: 'Clash Verge Rev / FlClash / Karing / sing-box / ClashMi' },
  { id: 'iOS', slug: 'ios', label: 'iOS', subtitle: 'Shadowrocket / Karing / Hiddify / sing-box / ClashMi' },
  { id: 'Android', slug: 'android', label: 'Android', subtitle: 'v2rayNG / Clash Meta / FlClash / Karing / sing-box' },
  { id: 'Linux', slug: 'linux', label: 'Linux', subtitle: 'Clash Verge Rev / v2rayN / FlClash / Hiddify' }
]

/**
 * 2027 TiziRank 全平台客户端资源数据库
 * 所有 Logo 均本地化托管于 /images/clients/，所有下载外链均直指软件官方网站、Apple App Store 或官方 GitHub Releases。
 */
export const CLIENT_APPS: ClientAppRecord[] = [
  {
    id: 'clash-verge-rev',
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    logo: '/images/clients/verge.png',
    core: 'Mihomo (Clash.Meta)',
    badge: '桌面端首选',
    platforms: ['Windows', 'macOS', 'Linux'],
    summary: '基于 Tauri 与 Mihomo 内核的开源跨平台代理客户端，界面清爽、内存占用低，完整支持 TUN 虚拟网卡与规则覆写。',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    maintenanceStatus: 'active',
    isFree: true,
    version: null,
    downloads: [
      {
        label: '官方 GitHub Releases',
        url: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
        channelType: 'github',
        verified: true
      }
    ],
    guideUrl: '/clients/clash-verge-rev/',
    highlights: ['开源免费', 'Mihomo 内核', '支持 TUN 虚拟网卡']
  },
  {
    id: 'shadowrocket',
    slug: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    logo: '/images/clients/shadowrocket.jpg',
    core: '独立全协议引擎',
    badge: 'iOS 必备',
    platforms: ['iOS'],
    summary: 'iOS 平台普及度极高的轻量级规则代理客户端，支持几乎所有主流订阅格式与现代协议，扫码即可快速导入配置。',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    maintenanceStatus: 'paid',
    isFree: false,
    pricingNote: '外区 Apple App Store 买断制（$2.99）',
    version: null,
    downloads: [
      {
        label: 'Apple App Store',
        url: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
        channelType: 'appstore',
        verified: true
      }
    ],
    guideUrl: '/guides/subscription-import/',
    highlights: ['iOS 主流选择', '扫码快速导入', '全协议支持']
  },
  {
    id: 'v2rayn',
    slug: 'v2rayn',
    name: 'v2rayN',
    logo: '/images/clients/v2rayn.png',
    core: 'Xray / Mihomo / sing-box',
    badge: 'Windows 经典',
    platforms: ['Windows', 'macOS', 'Linux'],
    summary: '由 2dust 长期维护的多内核图形客户端，支持 Xray-core、Mihomo 与 sing-box 自由切换，路由定制能力极强。',
    protocols: ['VLESS', 'VMess', 'Shadowsocks', 'Trojan', 'Hysteria2', 'WireGuard'],
    maintenanceStatus: 'active',
    isFree: true,
    version: null,
    downloads: [
      {
        label: '官方 GitHub Releases',
        url: 'https://github.com/2dust/v2rayN/releases',
        channelType: 'github',
        verified: true
      }
    ],
    guideUrl: '/guides/subscription-import/',
    highlights: ['多内核支持', '长期稳定维护', '高度可定制路由']
  },
  {
    id: 'v2rayng',
    slug: 'v2rayng',
    name: 'v2rayNG',
    logo: '/images/clients/v2rayng.png',
    core: 'Xray-core',
    badge: 'Android 轻量',
    platforms: ['Android'],
    summary: 'Android 端开源免费的老牌代理客户端，体积极小、后台省电，支持订阅自动更新与分应用代理。',
    protocols: ['VLESS', 'VMess', 'Shadowsocks', 'Trojan', 'Hysteria2', 'WireGuard'],
    maintenanceStatus: 'active',
    isFree: true,
    version: null,
    downloads: [
      {
        label: '官方 GitHub Releases',
        url: 'https://github.com/2dust/v2rayNG/releases',
        channelType: 'github',
        verified: true
      }
    ],
    guideUrl: '/guides/subscription-import/',
    highlights: ['开源免费', '轻量低耗电', '分应用代理']
  },
  {
    id: 'clash-meta-android',
    slug: 'clash-meta-android',
    name: 'Clash Meta for Android',
    logo: '/images/clients/meta.png',
    core: 'Mihomo (Clash.Meta)',
    badge: 'Android Clash 首选',
    platforms: ['Android'],
    summary: '基于 Mihomo 内核的 Android 端规则代理客户端，原生兼容 Clash YAML 订阅与策略组，适合桌面端 Clash 用户保持一致体验。',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    maintenanceStatus: 'active',
    isFree: true,
    version: null,
    downloads: [
      {
        label: '官方 GitHub Releases',
        url: 'https://github.com/MetaCubeX/ClashMetaForAndroid/releases',
        channelType: 'github',
        verified: true
      }
    ],
    guideUrl: '/guides/subscription-import/',
    highlights: ['原生兼容 Clash 订阅', 'Mihomo 内核', '开源免费']
  },
  {
    id: 'flclash',
    slug: 'flclash',
    name: 'FlClash',
    logo: '/images/clients/flclash.webp',
    core: 'Mihomo (Clash.Meta)',
    badge: '多端统一界面',
    platforms: ['Windows', 'macOS', 'Android', 'Linux'],
    summary: '基于 Flutter 打造的多端统一界面 Mihomo 客户端，在桌面与手机上提供高度一致的现代交互与流畅体验。',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    maintenanceStatus: 'active',
    isFree: true,
    version: null,
    downloads: [
      {
        label: '官方 GitHub Releases',
        url: 'https://github.com/chen08209/FlClash/releases',
        channelType: 'github',
        verified: true
      }
    ],
    guideUrl: '/guides/subscription-import/',
    highlights: ['Flutter 现代 UI', '桌面移动统一体验', '开源免费']
  },
  {
    id: 'karing',
    slug: 'karing',
    name: 'Karing',
    logo: '/images/clients/karing.jpg',
    core: 'sing-box',
    badge: '全平台 sing-box',
    platforms: ['Windows', 'macOS', 'Android', 'iOS'],
    summary: '基于 sing-box 内核的全平台代理工具，兼容 Clash、V2Ray、Shadowrocket 等多种常见订阅格式，上手门槛低。',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    maintenanceStatus: 'active',
    isFree: true,
    version: null,
    downloads: [
      {
        label: '官方 GitHub Releases',
        url: 'https://github.com/KaringX/karing/releases',
        channelType: 'github',
        verified: true
      }
    ],
    guideUrl: '/guides/subscription-import/',
    highlights: ['全平台覆盖', '多格式订阅兼容', 'sing-box 高性能内核']
  },
  {
    id: 'hiddify',
    slug: 'hiddify',
    name: 'Hiddify',
    logo: '/images/clients/hiddify.jpg',
    core: 'sing-box',
    badge: '开源全平台',
    platforms: ['Windows', 'macOS', 'Android', 'iOS', 'Linux'],
    summary: '开源全平台 sing-box 客户端，界面简洁直观，支持一键导入订阅与自动优选节点，覆盖五大主流操作系统。',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    maintenanceStatus: 'active',
    isFree: true,
    version: null,
    downloads: [
      {
        label: '官方 GitHub Releases',
        url: 'https://github.com/hiddify/hiddify-app/releases',
        channelType: 'github',
        verified: true
      }
    ],
    guideUrl: '/guides/subscription-import/',
    highlights: ['五大平台全覆盖', '界面极简', '开源透明']
  },
  {
    id: 'sing-box',
    slug: 'sing-box',
    name: 'sing-box (SFA / SFI)',
    logo: '/images/clients/sfa.png',
    core: 'sing-box',
    badge: '原生态低内存',
    platforms: ['Android', 'iOS', 'macOS'],
    summary: 'SagerNet 官方出品的原生态客户端，采用统一 JSON 配置体系，资源占用极低，适合追求原生性能的进阶用户。',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    maintenanceStatus: 'active',
    isFree: true,
    version: null,
    downloads: [
      {
        label: '官方 GitHub Releases',
        url: 'https://github.com/SagerNet/sing-box/releases',
        channelType: 'github',
        verified: true
      }
    ],
    guideUrl: '/guides/subscription-import/',
    highlights: ['官方原生客户端', '超低内存开销', '新一代标准内核']
  },
  {
    id: 'clashmi',
    slug: 'clashmi',
    name: 'ClashMi',
    logo: '/images/clients/clashmi.jpg',
    core: 'Mihomo (Clash.Meta)',
    badge: '极简多端',
    platforms: ['Windows', 'macOS', 'Android', 'iOS'],
    summary: '轻量化极简风格的多端 Mihomo 客户端，聚焦快速导入订阅、清晰切换节点与低干扰后台运行。',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC'],
    maintenanceStatus: 'active',
    isFree: true,
    version: null,
    downloads: [
      {
        label: '官方 GitHub Releases',
        url: 'https://github.com/KaringX/clashmi/releases',
        channelType: 'github',
        verified: true
      }
    ],
    guideUrl: '/guides/subscription-import/',
    highlights: ['极简交互设计', '跨桌面与移动端', 'Mihomo 内核']
  }
]
