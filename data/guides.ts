export interface GuideArticleMeta {
  id: string
  url: string
  title: string
  shortTitle: string
  category: 'basics' | 'windows' | 'macos' | 'ios' | 'android' | 'linux' | 'advanced'
  categoryName: string
  platform: '通用' | 'Windows' | 'macOS' | 'iOS' | 'Android' | 'Linux'
  primaryKeyword: string
  summary: string
  updatedAt: string
}

export interface GuideCategoryMeta {
  slug: GuideArticleMeta['category']
  name: string
  url: string
  description: string
}

export const GUIDE_CATEGORIES: GuideCategoryMeta[] = [
  {
    slug: 'basics',
    name: '新手入门',
    url: '/guides/basics/',
    description: '从零理解代理服务、订阅链接、套餐周期、节点线路与客户端选型。'
  },
  {
    slug: 'windows',
    name: 'Windows 教程',
    url: '/guides/windows/',
    description: 'Windows 10/11 下 Clash Verge Rev、Mihomo Party、v2rayN 安装与系统代理配置。'
  },
  {
    slug: 'macos',
    name: 'macOS 教程',
    url: '/guides/macos/',
    description: 'Apple Silicon / Intel Mac 下 Clash Verge Rev、Surge 与 Stash 完整配置。'
  },
  {
    slug: 'ios',
    name: 'iOS 教程',
    url: '/guides/ios/',
    description: 'iPhone 与 iPad 外区安装及 Shadowrocket、Quantumult X、Stash 实操指南。'
  },
  {
    slug: 'android',
    name: 'Android 教程',
    url: '/guides/android/',
    description: '安卓架构选择、分应用代理、后台保活及 v2rayNG、NekoBox、sing-box 教程。'
  },
  {
    slug: 'linux',
    name: 'Linux 教程',
    url: '/guides/linux/',
    description: 'Linux 桌面端与命令行 sing-box、systemd 服务及 TUN 权限管理指南。'
  },
  {
    slug: 'advanced',
    name: '通用进阶',
    url: '/guides/advanced/',
    description: '多订阅管理、TCP/UDP 协议基础、延迟丢包指标、日志排查与多设备协同。'
  }
]

export const GUIDE_ARTICLES: GuideArticleMeta[] = [
  {
    id: 'guide-01',
    url: '/guides/basics/what-is-airport/',
    title: '机场是什么？从基础概念、工作原理到服务类型完整入门指南',
    shortTitle: '机场是什么？完整入门指南',
    category: 'basics',
    categoryName: '新手入门',
    platform: '通用',
    primaryKeyword: '机场是什么',
    summary: '讲清机场与传统 VPN 的差异、中转与专线架构分类，以及新手入门的基本判断逻辑。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-02',
    url: '/guides/basics/subscription-guide/',
    title: '什么是订阅链接？订阅地址格式、配置文件与安全更新机制详解',
    shortTitle: '什么是订阅链接与配置机制',
    category: 'basics',
    categoryName: '新手入门',
    platform: '通用',
    primaryKeyword: '什么是订阅链接',
    summary: '拆解 Clash YAML、Base64 与 sing-box JSON 订阅格式差异、自动更新与防泄露保管。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-03',
    url: '/guides/basics/plan-selection/',
    title: '机场套餐如何选择？月付、季付、年付与不限时流量包选购指南',
    shortTitle: '机场套餐与付费周期选择指南',
    category: 'basics',
    categoryName: '新手入门',
    platform: '通用',
    primaryKeyword: '机场套餐如何选择',
    summary: '按月均流量、倍率核算与试错风险，对比月付、季付、年付和不限时流量包。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-04',
    url: '/guides/basics/node-and-route/',
    title: '什么是节点、线路和服务器？跨境网络连接基础知识详解',
    shortTitle: '节点、线路与服务器基础知识',
    category: 'basics',
    categoryName: '新手入门',
    platform: '通用',
    primaryKeyword: '什么是节点和线路',
    summary: '理解国内入口、跨境链路、海外落地机房三段结构，以及直连、BGP、CN2 与 IPLC/IEPL 区别。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-05',
    url: '/guides/basics/client-selection/',
    title: '如何选择适合自己的代理客户端？五大操作系统与内核选型指南',
    shortTitle: '五大系统代理客户端选型指南',
    category: 'basics',
    categoryName: '新手入门',
    platform: '通用',
    primaryKeyword: '如何选择代理客户端',
    summary: '对比 Mihomo、sing-box 与 Xray 内核，按 Windows/macOS/iOS/Android/Linux 选对正版客户端。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-06',
    url: '/guides/windows/windows-11-client/',
    title: 'Windows 11 网络客户端安装与基础使用完整教程｜权限、防火墙与规则分流',
    shortTitle: 'Windows 11 客户端安装与基础使用',
    category: 'windows',
    categoryName: 'Windows 教程',
    platform: 'Windows',
    primaryKeyword: 'Windows 11 网络客户端教程',
    summary: '覆盖 SmartScreen 放行、防火墙授权、规则模式切换与常用软件端口冲突预防。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-07',
    url: '/guides/windows/clash-verge-guide/',
    title: 'Clash Verge Rev Windows 使用教程：安装、界面、TUN 模式与覆写管理',
    shortTitle: 'Windows Clash Verge Rev 教程',
    category: 'windows',
    categoryName: 'Windows 教程',
    platform: 'Windows',
    primaryKeyword: 'Clash Verge Rev Windows 教程',
    summary: '详解 x64/ARM64 安装、Service Mode 服务安装、TUN 接管终端与 Merge 全局覆写。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-08',
    url: '/guides/windows/mihomo-party-guide/',
    title: 'Mihomo Party（Clash Party）完整使用教程：功能、订阅配置与分流说明',
    shortTitle: 'Mihomo Party 完整使用教程',
    category: 'windows',
    categoryName: 'Windows 教程',
    platform: 'Windows',
    primaryKeyword: 'Mihomo Party 使用教程',
    summary: '介绍 Mihomo Party 界面布局、内核切换、订阅导入、规则覆写与虚拟网卡设置。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-09',
    url: '/guides/windows/v2rayn-guide/',
    title: 'v2rayN 完整使用教程：核心选择、订阅导入、路由设置与 TUN 配置',
    shortTitle: 'v2rayN 完整使用教程',
    category: 'windows',
    categoryName: 'Windows 教程',
    platform: 'Windows',
    primaryKeyword: 'v2rayN 使用教程',
    summary: '讲透 v2rayN 的 Xray/sing-box 核心切换、路由集配置、真连接测速与系统代理模式。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-10',
    url: '/guides/windows/system-proxy-guide/',
    title: 'Windows 网络配置与系统代理基础知识｜PAC、环境变量与 TUN 区别详解',
    shortTitle: 'Windows 系统代理与 TUN 原理',
    category: 'windows',
    categoryName: 'Windows 教程',
    platform: 'Windows',
    primaryKeyword: 'Windows 系统代理设置',
    summary: '理清 WinINet 系统代理、PAC 脚本、PowerShell 代理变量与虚拟网卡 TUN 的生效边界。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-11',
    url: '/guides/macos/macos-client-guide/',
    title: 'macOS 网络客户端安装与基础配置指南｜Apple Silicon、权限与分流详解',
    shortTitle: 'macOS 客户端安装与基础配置',
    category: 'macos',
    categoryName: 'macOS 教程',
    platform: 'macOS',
    primaryKeyword: 'macOS 网络客户端教程',
    summary: '针对 M 系列与 Intel Mac，讲解安装包架构识别、公证提示处理与网络扩展授权。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-12',
    url: '/guides/macos/clash-verge-macos/',
    title: 'Mac 上的 Clash Verge Rev 使用教程：安装隔离解除、TUN 授权与日常管理',
    shortTitle: 'Mac Clash Verge Rev 使用教程',
    category: 'macos',
    categoryName: 'macOS 教程',
    platform: 'macOS',
    primaryKeyword: 'Mac Clash Verge Rev 教程',
    summary: '手把手处理 macOS 隔离属性、aarch64 安装、TUN 权限授权与刘海屏菜单栏管理。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-13',
    url: '/guides/macos/surge-guide/',
    title: 'Mac 上的 Surge 使用教程与功能说明｜托管配置、增强模式与分流策略',
    shortTitle: 'Mac Surge 使用教程与功能说明',
    category: 'macos',
    categoryName: 'macOS 教程',
    platform: 'macOS',
    primaryKeyword: 'Mac Surge 使用教程',
    summary: '详解 Surge for Mac 的托管配置导入、增强模式（Enhanced Mode）、策略组与请求查看。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-14',
    url: '/guides/macos/stash-guide/',
    title: 'Mac 上的 Stash 使用教程与配置管理｜Clash 规则兼容、覆写与 iCloud 同步',
    shortTitle: 'Mac Stash 使用教程与配置管理',
    category: 'macos',
    categoryName: 'macOS 教程',
    platform: 'macOS',
    primaryKeyword: 'Mac Stash 使用教程',
    summary: '围绕 Stash for macOS 讲解 Clash 订阅兼容、覆写模块、DNS 设置与 iCloud 跨端同步。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-15',
    url: '/guides/ios/iphone-client-guide/',
    title: 'iPhone 网络客户端选择与安装完整指南｜外区 App Store 与系统权限说明',
    shortTitle: 'iPhone 客户端选择与安装指南',
    category: 'ios',
    categoryName: 'iOS 教程',
    platform: 'iOS',
    primaryKeyword: 'iPhone 网络客户端指南',
    summary: '对比 Shadowrocket、Stash、Quantumult X 与 sing-box，说明外区 App Store 安全安装与 VPN 权限。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-16',
    url: '/guides/ios/shadowrocket-guide/',
    title: 'Shadowrocket 小火箭完整使用教程：订阅导入、路由配置与日常维护',
    shortTitle: 'Shadowrocket 小火箭完整教程',
    category: 'ios',
    categoryName: 'iOS 教程',
    platform: 'iOS',
    primaryKeyword: 'Shadowrocket 小火箭教程',
    summary: '完整说明小火箭订阅导入、全局路由选「配置」、UDP 转发、按需连接与分流维护。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-17',
    url: '/guides/ios/quantumult-x-guide/',
    title: 'Quantumult X 完整使用教程：节点订阅、分流策略组与重写基础',
    shortTitle: 'Quantumult X 完整使用教程',
    category: 'ios',
    categoryName: 'iOS 教程',
    platform: 'iOS',
    primaryKeyword: 'Quantumult X 使用教程',
    summary: '梳理 Quantumult X 资源标签页、节点订阅、分流引用、策略组绑定与基础排错。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-18',
    url: '/guides/ios/stash-guide/',
    title: 'iOS 上的 Stash 使用教程：Clash 订阅导入、覆写规则与多端同步',
    shortTitle: 'iOS Stash 使用教程',
    category: 'ios',
    categoryName: 'iOS 教程',
    platform: 'iOS',
    primaryKeyword: 'iOS Stash 使用教程',
    summary: '适合习惯 Clash 规则生态的 iPhone/iPad 用户，详解订阅导入、覆写与仪表盘监控。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-19',
    url: '/guides/android/android-client-guide/',
    title: 'Android 手机客户端选择与安装指南｜架构识别、分应用代理与后台保活',
    shortTitle: 'Android 客户端选择与安装指南',
    category: 'android',
    categoryName: 'Android 教程',
    platform: 'Android',
    primaryKeyword: 'Android 网络客户端指南',
    summary: '讲解 arm64-v8a 安装包识别、国产 ROM 后台电池白名单与分应用代理实用配置。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-20',
    url: '/guides/android/v2rayng-guide/',
    title: 'v2rayNG 完整使用教程：APK 架构选择、订阅更新、路由分流与耗电优化',
    shortTitle: 'v2rayNG 完整使用教程',
    category: 'android',
    categoryName: 'Android 教程',
    platform: 'Android',
    primaryKeyword: 'v2rayNG 使用教程',
    summary: '从官方 GitHub Releases 安装到订阅分组、绕过局域网及大陆地址、分应用代理详解。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-21',
    url: '/guides/android/nekobox-guide/',
    title: 'NekoBox for Android 完整使用教程：订阅配置、sing-box 内核与路由设置',
    shortTitle: 'NekoBox 完整使用教程',
    category: 'android',
    categoryName: 'Android 教程',
    platform: 'Android',
    primaryKeyword: 'NekoBox 使用教程',
    summary: '详解 NekoBox 订阅分组管理、路由模式、DNS 设置与多协议兼容技巧。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-22',
    url: '/guides/android/sing-box-guide/',
    title: 'Android 上的 sing-box（SFA）使用指南：Profile 导入、TUN 与分流管理',
    shortTitle: 'Android sing-box 使用指南',
    category: 'android',
    categoryName: 'Android 教程',
    platform: 'Android',
    primaryKeyword: 'Android sing-box 教程',
    summary: '围绕 sing-box for Android 讲解远程 Profile 导入、TUN 虚拟网卡、内存优化与日志查看。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-23',
    url: '/guides/linux/linux-client-guide/',
    title: 'Linux 网络客户端选择与安装指南｜桌面 GUI、命令行内核与 systemd 服务',
    shortTitle: 'Linux 客户端选择与安装指南',
    category: 'linux',
    categoryName: 'Linux 教程',
    platform: 'Linux',
    primaryKeyword: 'Linux 网络客户端指南',
    summary: '覆盖 Ubuntu/Debian/Arch/Fedora 下 Clash Verge Rev 桌面端与 sing-box/Mihomo 命令行方案。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-24',
    url: '/guides/linux/sing-box-guide/',
    title: 'Linux 下的 sing-box 基础使用教程：安装、JSON 配置结构与守护进程运行',
    shortTitle: 'Linux sing-box 基础教程',
    category: 'linux',
    categoryName: 'Linux 教程',
    platform: 'Linux',
    primaryKeyword: 'Linux sing-box 教程',
    summary: '拆解 sing-box 的 inbounds/outbounds/route/dns JSON 结构、校验命令与 systemd 托管。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-25',
    url: '/guides/linux/config-management/',
    title: 'Linux 网络配置文件与权限基础知识｜systemd、Capability、TUN 与环境变量',
    shortTitle: 'Linux 网络配置与权限基础',
    category: 'linux',
    categoryName: 'Linux 教程',
    platform: 'Linux',
    primaryKeyword: 'Linux 网络配置与权限',
    summary: '讲透 CAP_NET_ADMIN 最小权限、`/dev/net/tun`、Shell 代理环境变量与 journalctl 排障。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-26',
    url: '/guides/advanced/subscription-management/',
    title: '如何正确管理订阅链接与配置文件｜多订阅切换、Merge 覆写与泄露止损',
    shortTitle: '订阅链接与配置文件管理规范',
    category: 'advanced',
    categoryName: '通用进阶',
    platform: '通用',
    primaryKeyword: '订阅链接与配置管理',
    summary: '建立主力＋备用双订阅架构，用 Merge 持久化规则并避免订阅链接明文外泄。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-27',
    url: '/guides/advanced/tcp-udp-guide/',
    title: 'TCP 与 UDP 是什么？代理协议传输层基础与选型教程',
    shortTitle: 'TCP 与 UDP 传输层基础教程',
    category: 'advanced',
    categoryName: '通用进阶',
    platform: '通用',
    primaryKeyword: 'TCP 与 UDP 区别教程',
    summary: '对比 TCP（Trojan/VLESS）与 UDP（Hysteria2/QUIC）在校园网、弱网与语音游戏中的取舍。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-28',
    url: '/guides/advanced/network-performance/',
    title: '网络延迟、丢包与带宽有什么区别？读懂真实网络性能指标',
    shortTitle: '延迟、丢包与带宽指标解析',
    category: 'advanced',
    categoryName: '通用进阶',
    platform: '通用',
    primaryKeyword: '网络延迟丢包与带宽区别',
    summary: '解释 RTT 延迟、抖动、丢包率与单线程吞吐如何分别影响网页、AI 对话与 4K 视频。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-29',
    url: '/guides/advanced/client-logs/',
    title: '如何查看客户端连接状态与基础日志？用 Connections 与 Logs 快速定位问题',
    shortTitle: '查看客户端连接状态与日志',
    category: 'advanced',
    categoryName: '通用进阶',
    platform: '通用',
    primaryKeyword: '查看客户端连接与日志',
    summary: '学会阅读 Connections 命中规则链与 Logs 错误关键字，30 秒区分直连漏配与节点故障。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'guide-30',
    url: '/guides/advanced/multi-device-guide/',
    title: '多设备使用网络客户端时需要注意什么？电脑、手机与路由器协同指南',
    shortTitle: '多设备协同与局域网共享指南',
    category: 'advanced',
    categoryName: '通用进阶',
    platform: '通用',
    primaryKeyword: '多设备代理协同指南',
    summary: '解决电脑、手机、平板、主机与软路由同用时的设备数限制、AI 地区一致与规则同步。',
    updatedAt: '2026-12-28'
  }
]
