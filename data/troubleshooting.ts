export type TroublePlatform = '通用' | 'Windows' | 'macOS' | 'iOS' | 'Android' | 'Linux'

export type TroubleFaultType =
  | '无法连接'
  | '订阅失败'
  | '节点超时'
  | '延迟过高'
  | '频繁断线'
  | 'DNS 异常'
  | '软件闪退'
  | '权限问题'
  | '版本兼容'
  | '其他问题'

export interface TroubleArticleMeta {
  id: string
  url: string
  title: string
  shortTitle: string
  category: 'subscription' | 'windows' | 'macos' | 'ios' | 'android' | 'linux' | 'network'
  categoryName: string
  platform: TroublePlatform
  faultType: TroubleFaultType
  primaryKeyword: string
  summary: string
  updatedAt: string
}

export interface TroubleCategoryMeta {
  slug: TroubleArticleMeta['category']
  name: string
  url: string
  description: string
}

export const TROUBLE_CATEGORIES: TroubleCategoryMeta[] = [
  {
    slug: 'subscription',
    name: '订阅与配置故障',
    url: '/troubleshooting/subscription/',
    description: '订阅无法导入、更新失败、链接过期、导入后无节点与配置文件语法错误排查。'
  },
  {
    slug: 'windows',
    name: 'Windows 故障',
    url: '/troubleshooting/windows/',
    description: 'Windows 10/11 无法连接、系统代理失效、客户端打不开、更新失败与基础诊断。'
  },
  {
    slug: 'macos',
    name: 'macOS 故障',
    url: '/troubleshooting/macos/',
    description: 'Mac 无法连接、系统代理残留、公证与网络扩展权限异常、启动闪退排查。'
  },
  {
    slug: 'ios',
    name: 'iOS 故障',
    url: '/troubleshooting/ios/',
    description: 'iPhone 无法连接、Shadowrocket 异常、VPN 配置权限与切网频繁断线处理。'
  },
  {
    slug: 'android',
    name: 'Android 故障',
    url: '/troubleshooting/android/',
    description: '安卓无法连接、v2rayNG 与 NekoBox 异常、锁屏后台被杀与电池优化排查。'
  },
  {
    slug: 'linux',
    name: 'Linux 故障',
    url: '/troubleshooting/linux/',
    description: 'Linux 客户端启动失败、缺少动态库依赖、TUN 权限不足与 systemd 服务排查。'
  },
  {
    slug: 'network',
    name: '网络连接故障',
    url: '/troubleshooting/network/',
    description: '节点延迟飙升、网络丢包、晚高峰降速、TCP/UDP 异常、DNS 污染与部分应用不可用。'
  }
]

export const TROUBLE_ARTICLES: TroubleArticleMeta[] = [
  {
    id: 'tr-01',
    url: '/troubleshooting/subscription/import-failed/',
    title: '订阅链接无法导入怎么办？完整原因分析与排查指南',
    shortTitle: '订阅链接无法导入排查',
    category: 'subscription',
    categoryName: '订阅与配置故障',
    platform: '通用',
    faultType: '订阅失败',
    primaryKeyword: '订阅链接无法导入',
    summary: '排查空格字符、域名解析受阻、订阅格式不匹配与客户端版本过旧导致的导入失败。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-02',
    url: '/troubleshooting/subscription/update-failed/',
    title: '订阅更新失败怎么办？常见原因与解决方法',
    shortTitle: '订阅更新失败解决方法',
    category: 'subscription',
    categoryName: '订阅与配置故障',
    platform: '通用',
    faultType: '订阅失败',
    primaryKeyword: '订阅更新失败怎么办',
    summary: '解决代理回环死锁、通过代理更新开关、TLS 证书时间偏差与备用域名切换。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-03',
    url: '/troubleshooting/subscription/expired/',
    title: '订阅链接过期或失效怎么办？套餐到期、重置与 Token 失效排查',
    shortTitle: '订阅链接过期或失效排查',
    category: 'subscription',
    categoryName: '订阅与配置故障',
    platform: '通用',
    faultType: '订阅失败',
    primaryKeyword: '订阅链接失效怎么办',
    summary: '区分套餐到期、流量耗尽、后台重置订阅链接与账号风控封禁四种常见失效场景。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-04',
    url: '/troubleshooting/subscription/no-nodes/',
    title: '导入配置后没有节点怎么办？空列表与解析过滤排查指南',
    shortTitle: '导入配置后没有节点排查',
    category: 'subscription',
    categoryName: '订阅与配置故障',
    platform: '通用',
    faultType: '订阅失败',
    primaryKeyword: '导入订阅后没有节点',
    summary: '检查配置卡片是否激活、格式是否对应客户端内核、以及是否触发了节点关键词过滤。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-05',
    url: '/troubleshooting/subscription/config-format/',
    title: '配置文件格式错误怎么办？YAML 缩进、JSON 语法与内核兼容排查',
    shortTitle: '配置文件格式错误排查',
    category: 'subscription',
    categoryName: '订阅与配置故障',
    platform: '通用',
    faultType: '版本兼容',
    primaryKeyword: '配置文件格式错误',
    summary: '定位 YAML 缩进错误、Tab 混用、旧版 Clash 内核不识别 VLESS/Hysteria2 字段等问题。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-06',
    url: '/troubleshooting/windows/connection-failed/',
    title: 'Windows 11 客户端无法连接怎么办？端口冲突、防火墙与时间同步排查',
    shortTitle: 'Windows 11 客户端无法连接',
    category: 'windows',
    categoryName: 'Windows 故障',
    platform: 'Windows',
    faultType: '无法连接',
    primaryKeyword: 'Windows 11 客户端无法连接',
    summary: '系统排查 Windows 11 系统时间、多代理端口冲突、Defender 拦截与 TUN 服务异常。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-07',
    url: '/troubleshooting/windows/system-proxy/',
    title: 'Windows 系统代理无法正常工作怎么办？残留配置与浏览器劫持修复',
    shortTitle: 'Windows 系统代理异常修复',
    category: 'windows',
    categoryName: 'Windows 故障',
    platform: 'Windows',
    faultType: '无法连接',
    primaryKeyword: 'Windows 系统代理失效',
    summary: '修复退出软件后断网、浏览器扩展抢占代理、WinHTTP 与系统代理不同步问题。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-08',
    url: '/troubleshooting/windows/startup-failed/',
    title: 'Windows 客户端启动失败怎么办？核心被误杀、WebView2 与运行库修复',
    shortTitle: 'Windows 客户端启动失败修复',
    category: 'windows',
    categoryName: 'Windows 故障',
    platform: 'Windows',
    faultType: '软件闪退',
    primaryKeyword: 'Windows 客户端启动失败',
    summary: '处理杀毒软件误删内核可执行文件、缺失 WebView2/.NET 运行库与配置文件损坏。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-09',
    url: '/troubleshooting/windows/update-failed/',
    title: 'Windows 客户端无法更新怎么办？GitHub 连接、权限与覆盖安装指南',
    shortTitle: 'Windows 客户端无法更新',
    category: 'windows',
    categoryName: 'Windows 故障',
    platform: 'Windows',
    faultType: '版本兼容',
    primaryKeyword: 'Windows 客户端无法更新',
    summary: '解决应用内自动检查更新超时、进程未完全退出导致文件占用及安全覆盖升级。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-10',
    url: '/troubleshooting/windows/network-diagnostics/',
    title: 'Windows 网络连接异常与基础诊断指南｜PowerShell 命令实战排查',
    shortTitle: 'Windows 网络基础诊断指南',
    category: 'windows',
    categoryName: 'Windows 故障',
    platform: 'Windows',
    faultType: '其他问题',
    primaryKeyword: 'Windows 网络异常诊断',
    summary: '用 netstat、Test-NetConnection、nslookup 与 ipconfig 定位本地端口、DNS 与路由故障。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-11',
    url: '/troubleshooting/macos/connection-failed/',
    title: 'macOS 客户端无法连接怎么办？网络扩展、时间同步与本地路由排查',
    shortTitle: 'macOS 客户端无法连接排查',
    category: 'macos',
    categoryName: 'macOS 故障',
    platform: 'macOS',
    faultType: '无法连接',
    primaryKeyword: 'macOS 客户端无法连接',
    summary: '定位 macOS 代理端口未监听、iCloud 专用代理冲突、休眠断连与系统时间偏差。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-12',
    url: '/troubleshooting/macos/system-proxy/',
    title: 'Mac 系统代理设置异常怎么办？Wi-Fi 代理残留与 scutil 诊断修复',
    shortTitle: 'Mac 系统代理设置异常修复',
    category: 'macos',
    categoryName: 'macOS 故障',
    platform: 'macOS',
    faultType: '无法连接',
    primaryKeyword: 'Mac 系统代理异常',
    summary: '排查关闭客户端后 Safari/Chrome 断网、多网卡代理不一致及终端代理检查方法。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-13',
    url: '/troubleshooting/macos/permission-issues/',
    title: 'macOS 客户端权限问题怎么处理？公证隔离、完全磁盘与 TUN 授权详解',
    shortTitle: 'macOS 客户端权限问题处理',
    category: 'macos',
    categoryName: 'macOS 故障',
    platform: 'macOS',
    faultType: '权限问题',
    primaryKeyword: 'macOS 客户端权限问题',
    summary: '安全处理“已损坏/无法验证开发者”提示、系统扩展拦截与虚拟网卡授权失败。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-14',
    url: '/troubleshooting/macos/crash-issues/',
    title: 'Mac 客户端启动失败与闪退排查｜芯片架构错配、配置损坏与日志定位',
    shortTitle: 'Mac 客户端启动失败与闪退',
    category: 'macos',
    categoryName: 'macOS 故障',
    platform: 'macOS',
    faultType: '软件闪退',
    primaryKeyword: 'Mac 客户端闪退排查',
    summary: '排查 Apple Silicon 误装 Intel 包、旧版配置文件崩溃及通过控制台日志定位根因。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-15',
    url: '/troubleshooting/ios/connection-failed/',
    title: 'iPhone 客户端无法连接怎么办？网络权限、配置模式与蜂窝切换排查',
    shortTitle: 'iPhone 客户端无法连接排查',
    category: 'ios',
    categoryName: 'iOS 故障',
    platform: 'iOS',
    faultType: '无法连接',
    primaryKeyword: 'iPhone 客户端无法连接',
    summary: '覆盖 iOS 无线局域网与蜂窝权限、iCloud 专用代理冲突与节点握手超时排查。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-16',
    url: '/troubleshooting/ios/shadowrocket-failed/',
    title: 'Shadowrocket 小火箭无法连接的常见原因与分步修复指南',
    shortTitle: 'Shadowrocket 无法连接排查',
    category: 'ios',
    categoryName: 'iOS 故障',
    platform: 'iOS',
    faultType: '无法连接',
    primaryKeyword: 'Shadowrocket 无法连接',
    summary: '针对小火箭连通性测试全超时、规则文件过期、UDP 异常与版本过旧提供逐项修复。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-17',
    url: '/troubleshooting/ios/vpn-permission/',
    title: 'iOS VPN 配置权限异常怎么办？添加失败、反复开关与多描述文件冲突',
    shortTitle: 'iOS VPN 配置权限异常处理',
    category: 'ios',
    categoryName: 'iOS 故障',
    platform: 'iOS',
    faultType: '权限问题',
    primaryKeyword: 'iOS VPN 权限异常',
    summary: '解决屏幕使用时间限制、企业 MDM 策略、重复 VPN 配置冲突与重置网络设置。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-18',
    url: '/troubleshooting/ios/disconnection/',
    title: 'iPhone 网络连接频繁中断怎么办？50MB 内存上限、锁屏与切网优化',
    shortTitle: 'iPhone 连接频繁中断排查',
    category: 'ios',
    categoryName: 'iOS 故障',
    platform: 'iOS',
    faultType: '频繁断线',
    primaryKeyword: 'iPhone 代理频繁断线',
    summary: '解释 iOS Network Extension 内存上限触发重启、精简规则集与 Wi-Fi/5G 切网保活。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-19',
    url: '/troubleshooting/android/connection-failed/',
    title: 'Android 客户端无法连接怎么办？VPN 权限、真连接测试与系统时间排查',
    shortTitle: 'Android 客户端无法连接排查',
    category: 'android',
    categoryName: 'Android 故障',
    platform: 'Android',
    faultType: '无法连接',
    primaryKeyword: 'Android 客户端无法连接',
    summary: '排查安卓 VPN 授权被拒、私人 DNS 冲突、系统时间偏差与多代理软件抢占。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-20',
    url: '/troubleshooting/android/v2rayng-failed/',
    title: 'v2rayNG 无法连接的常见原因与排查｜协议兼容、路由规则与真连接测试',
    shortTitle: 'v2rayNG 无法连接排查',
    category: 'android',
    categoryName: 'Android 故障',
    platform: 'Android',
    faultType: '无法连接',
    primaryKeyword: 'v2rayNG 无法连接',
    summary: '解决 v2rayNG 真连接返回 -1、旧版本不支持新协议、geosite/geoip 资产缺失等问题。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-21',
    url: '/troubleshooting/android/nekobox-issues/',
    title: 'NekoBox 启动异常与配置问题排查｜闪退、内核报错与订阅解析修复',
    shortTitle: 'NekoBox 启动异常与配置排查',
    category: 'android',
    categoryName: 'Android 故障',
    platform: 'Android',
    faultType: '软件闪退',
    primaryKeyword: 'NekoBox 启动异常',
    summary: '定位 NekoBox 架构包选错、sing-box 配置语法不兼容、端口占用与数据备份恢复。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-22',
    url: '/troubleshooting/android/background-issues/',
    title: 'Android 后台运行与电池管理问题｜锁屏断连与国产 ROM 保活设置指南',
    shortTitle: 'Android 后台被杀与电池优化',
    category: 'android',
    categoryName: 'Android 故障',
    platform: 'Android',
    faultType: '频繁断线',
    primaryKeyword: 'Android 代理后台断连',
    summary: '针对小米/华为/OPPO/vivo/三星讲解无限制电池策略、后台锁定与常驻通知权限。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-23',
    url: '/troubleshooting/linux/startup-failed/',
    title: 'Linux 网络客户端启动失败怎么办？AppImage、systemd 与配置校验排查',
    shortTitle: 'Linux 客户端启动失败排查',
    category: 'linux',
    categoryName: 'Linux 故障',
    platform: 'Linux',
    faultType: '软件闪退',
    primaryKeyword: 'Linux 客户端启动失败',
    summary: '排查 AppImage 缺少 FUSE、配置文件 JSON/YAML 语法错误及用 journalctl 读取崩溃栈。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-24',
    url: '/troubleshooting/linux/permission-dependency/',
    title: 'Linux 客户端权限与依赖问题排查｜CAP_NET_ADMIN、TUN 设备与共享库修复',
    shortTitle: 'Linux 权限与依赖问题排查',
    category: 'linux',
    categoryName: 'Linux 故障',
    platform: 'Linux',
    faultType: '权限问题',
    primaryKeyword: 'Linux 客户端权限与依赖',
    summary: '处理 `/dev/net/tun` 权限拒绝、setcap 最小授权、glibc/libwebkit2gtk 依赖缺失问题。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-25',
    url: '/troubleshooting/network/high-latency/',
    title: '节点延迟突然升高怎么办？路由绕行、节点过载与本地干扰排查指南',
    shortTitle: '节点延迟突然升高排查',
    category: 'network',
    categoryName: '网络连接故障',
    platform: '通用',
    faultType: '延迟过高',
    primaryKeyword: '节点延迟高怎么办',
    summary: '区分物理距离、晚高峰出口拥堵、节点高负载与本地 Wi-Fi/后台上传占满导致的延迟飙升。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-26',
    url: '/troubleshooting/network/packet-loss/',
    title: '网络丢包是什么原因？如何判断与排查高丢包导致的卡顿断流',
    shortTitle: '网络丢包原因判断与排查',
    category: 'network',
    categoryName: '网络连接故障',
    platform: '通用',
    faultType: '节点超时',
    primaryKeyword: '网络丢包怎么办',
    summary: '通过连续 Ping、TCP 重传观察与时段对比，判断本地路由器丢包还是跨境链路丢包。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-27',
    url: '/troubleshooting/network/peak-hour-slow/',
    title: '晚高峰网络速度下降怎么办？20:00–23:30 跨境拥堵分析与缓解策略',
    shortTitle: '晚高峰速度下降排查与缓解',
    category: 'network',
    categoryName: '网络连接故障',
    platform: '通用',
    faultType: '延迟过高',
    primaryKeyword: '晚高峰梯子变慢怎么办',
    summary: '拆解晚高峰三网出口拥堵特征、错峰切节点、协议切换与公网中转升级专线的判断依据。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-28',
    url: '/troubleshooting/network/tcp-udp-issues/',
    title: 'TCP 与 UDP 连接异常的基础排查｜语音通话、游戏联机与 QUIC 限速诊断',
    shortTitle: 'TCP 与 UDP 连接异常排查',
    category: 'network',
    categoryName: '网络连接故障',
    platform: '通用',
    faultType: '节点超时',
    primaryKeyword: 'TCP 和 UDP 连接异常',
    summary: '定位校园网/运营商 UDP QoS 限速、客户端未开 UDP 转发与 TCP 握手超时问题。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-29',
    url: '/troubleshooting/network/dns-issues/',
    title: 'DNS 解析异常怎么办？完整诊断指南与 Fake-IP 防泄漏配置',
    shortTitle: 'DNS 解析异常诊断与修复',
    category: 'network',
    categoryName: '网络连接故障',
    platform: '通用',
    faultType: 'DNS 异常',
    primaryKeyword: 'DNS 解析失败怎么办',
    summary: '解决浏览器安全 DNS 抢占、本地 DNS 污染、IPv6 泄漏与 Fake-IP 缓存刷新方法。',
    updatedAt: '2026-12-28'
  },
  {
    id: 'tr-30',
    url: '/troubleshooting/network/app-connection-issues/',
    title: '网络连接正常但部分应用无法使用怎么办？TUN 接管、分流漏配与直连排查',
    shortTitle: '部分应用无法联网排查',
    category: 'network',
    categoryName: '网络连接故障',
    platform: '通用',
    faultType: '其他问题',
    primaryKeyword: '部分应用无法走代理',
    summary: '解决浏览器正常但终端、IDE、桌面 App 或游戏连不上，按 Connections 逐项补全分流。',
    updatedAt: '2026-12-28'
  }
]
