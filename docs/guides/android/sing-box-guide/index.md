---
title: Android 上的 sing-box（SFA）使用指南：Profile 导入、TUN 与分流管理
description: 详解官方 sing-box for Android（SFA）的完整使用流程，涵盖安装包获取、本地与远程 Profile 导入、Outbound 节点切换、TUN 与分应用控制、规则集分流及常见报错排查。
primaryKeyword: Android sing-box 教程
categoryLabel: 教程中心 · Android
updatedAt: 2026-12-28
schemaType: Article
---

# Android 上的 sing-box（SFA）使用指南：Profile 导入、TUN 与分流管理

**sing-box for Android（简称 SFA）** 是 `sing-box` 项目官方维护的 Android 图形客户端。与第三方套壳或二次开发客户端不同，SFA 紧跟上游内核特性演进，直接读取标准的 `sing-box` JSON 配置文件（Profile），界面克制、几乎没有多余的兼容层包袱。

如果你平时在 Linux、macOS 或 Windows 上也在用 `sing-box`，或者你的订阅服务商已经提供原生 `sing-box` 配置链接，SFA 能让你在手机端获得与桌面端完全一致的路由与 DNS 行为。下面按从安装到日常排障的完整流程，带你把 SFA 用顺手。想对比其他 Android 工具，可以先看 [Android 客户端选型指南](/guides/android/android-client-guide/) 或浏览 [Android 教程目录](/guides/android/)。

---

## 一、SFA 的设计特点与上手前须知

刚从 v2rayNG 或 NekoBox 转到 SFA 的用户，最容易困惑的一点是：**为什么在 SFA 里找不到“新建单个 VLESS 节点”或“可视化编辑路由规则”的表单？**

这不是功能缺失，而是 SFA 的产品定位决定的：

1. **配置即真相（Profile-driven）**：SFA 把一整份包含 `inbounds`、`outbounds`、`route`、`dns` 的 JSON 文件视为一个独立的 **Profile**。节点列表、策略组、分流规则、DNS 服务器全部由这份 JSON 定义。
2. **不内置杂乱的格式转换器**：SFA 只认符合当前内核规范的 `sing-box` JSON 配置。如果你的订阅链接返回的是 Base64 节点列表或 Clash YAML，直接粘贴进 SFA 会报错，需要先通过服务商后台切换到 `sing-box` 专属订阅入口，或者用本地工具生成标准 JSON。
3. **版本同步极快**：上游 `sing-box` 对配置字段有严格的演进节奏（例如从旧版 `geoip/geosite` 文件逐步过渡到 `rule_set` 规则集），SFA 也会同步跟进。因此保持配置文件语法与当前安装的 SFA 内核版本匹配非常关键。

| 使用场景 | 是否推荐直接使用 SFA | 原因说明 |
|---|---|---|
| 服务商提供原生 sing-box 订阅链接 | 非常推荐 | 一步导入远程 Profile，支持自动更新与策略组切换 |
| 自己维护跨平台 sing-box JSON 配置 | 非常推荐 | Android 与 Linux/桌面端共用核心逻辑，排查问题一致 |
| 只有零散节点链接、想在手机上手搓规则 | 建议改用 NekoBox | SFA 不提供逐条点击拼装节点的图形编辑器 |

如果你需要图形化的单节点管理与路由表单，可以改看 [NekoBox for Android 完整使用教程](/guides/android/nekobox-guide/)。

---

## 二、下载安装与初始权限配置

### 1. 官方下载渠道与安装包选择

SFA 提供两个主要官方获取途径：

- **Google Play 商店**：搜索官方开发者发布的 `sing-box`，优点是能自动接收安全更新，适合有完整 Play 服务的设备。
- **GitHub Releases**：在 `SagerNet/sing-box` 官方仓库的 Releases 页面下载对应的 Android APK（文件名通常带有 `SFA` 标识与架构后缀），也可从本站 [客户端中心](/clients/) 跳转到官方发布页。

下载 APK 时同样注意区分架构：现代 64 位 Android 手机选择 `arm64-v8a`，老旧 32 位设备选 `armeabi-v7a`，不确定则选通用包。注意不要混装 Google Play 版本与 GitHub Release 版本，两者包名或签名不同会导致无法直接覆盖升级。

### 2. 首次启动权限与系统放行

安装后打开 SFA，主界面底部通常包含四个核心标签页：**仪表盘（Dashboard）**、**日志（Logs）**、**配置（Profiles）**、**设置（Settings）**。

在正式导入配置前，先处理好系统层面的两项权限：

- **允许通知权限**：确保前台运行状态栏图标能正常驻留，防止系统在锁屏后将 `sing-box` 核心服务判定为闲置后台进程并回收。
- **关闭电池优化**：在系统应用管理中找到 `sing-box`，将电量策略设为无限制，允许后台运行。不同厂商 ROM 的具体设置入口差异较大，遇到锁屏断流时可对照 [Android 后台断流与保活排查](/troubleshooting/android/background-issues/) 处理。

---

## 三、Profile 导入与管理全流程

在 SFA 里，所有连接行为都围绕 **Profiles（配置）** 展开。点击底部 **「Profiles」** 标签，再点击右上角 **「+」** 或底部新建按钮，可以看到几种导入方式：

### 1. 导入远程订阅（Remote Profile）

这是最省心的日常用法，适合已经提供 `sing-box` 原生订阅地址的场景：

1. 点击新建 Profile，选择 **「Create Manually（手动创建）」**。
2. **Name（名称）**：填写清晰易懂的名字，比如 `Main-SingBox`。
3. **Type（类型）**：切换为 **「Remote（远程）」**。
4. **URL**：粘贴你的 `sing-box` 格式订阅链接。
5. **Auto Update（自动更新）**：按需开启，并设置更新间隔（单位通常为分钟，例如设置为 `1440` 代表每天更新一次）。
6. 点击右上角保存，SFA 会立即拉取远程 JSON 并校验语法。

如果保存时弹出报错提示，说明远程返回的不是合法的 `sing-box` JSON，或者里面包含已被当前内核废弃的字段。此时先不要盲目重试，直接记下报错里的 JSON 路径和字段名（例如 `route.rules[2]` 或 `dns.servers[0]`），对照后文的排障方法处理。

### 2. 导入本地 JSON 文件（Local Profile）

适合自建节点或在电脑上用编辑器写好完整配置的用户：

1. 在电脑上用 `sing-box check -c config.json` 先验证配置语法无误。
2. 将 `config.json` 传到手机存储目录。
3. 在 SFA 的新建 Profile 页面选择 **「Local（本地）」**，点击 **「Import（导入）」** 选中文件。
4. 保存后，还可以直接点击该 Profile 进入内置文本编辑器微调局部参数。

### 3. 扫码或剪贴板导入

部分面板支持直接生成 SFA 专用的导入二维码（`sing-box://import-remote-profile?...`）。在 SFA 的 Profiles 页面选择 **「Scan QR Code（扫描二维码）」**，扫描后会自动填充名称和远程地址，确认无误保存即可。

---

## 四、Dashboard 仪表盘与节点/策略组切换

导入至少一个有效的 Profile 并在 Profiles 列表里选中它（左侧单选高亮）后，切回 **「Dashboard（仪表盘）」** 页面：

1. 点击底部大号启动按钮。首次启动时系统会弹出 Android VPN 权限确认框，点击确认。
2. 启动成功后，Dashboard 会实时展示：
   - **当前内核状态**：上行/下行实时速率、内存占用、活跃连接数。
   - **Groups（策略组）入口**：如果你的 JSON 配置里定义了 `selector` 或 `urltest` 类型的出站组，点击进入即可看到所有分组与节点。
   - **Clash Mode（模式切换）**：如果配置中启用了基于 Clash 模式的路由规则（如 `Rule`、`Global`、`Direct`），可以直接在仪表盘一键切换当前模式，不需要修改 JSON。

### 在 Groups 页面管理节点

进入 **「Groups」** 面板后：

- 点击某个 `selector` 策略组（如“节点选择”“流媒体”），展开节点卡片，直接点选想用的节点即可即时生效。
- 点击分组右上角的测试图标，可以触发一次 `urltest` 真实连通性测试，筛选掉超时的节点。
- 如果你在 JSON 里配置了 `auto`（`urltest` 自动选优组），手动选节点时要确保主出口组指向的是目标单节点或你期望的子组，而不是把自动组和手动组弄混。

---

## 五、TUN 模式、分应用代理与系统设置

SFA 的大部分网络行为由 JSON 配置控制，但与 Android 系统深度耦合的几项能力（比如排除某个本机 App、系统代理开关、网络状态监听）需要在 **「Settings（设置）」** 或 Profile 的入站参数里配合调整。

### 1. Android 端的 TUN 入站要点

在桌面端 Linux 上，TUN 入站需要手动操心 `auto_route`、`strict_route` 与网卡权限；而在 Android 的 SFA 上，系统层面的 VPN 接管由 `VpnService` 托管。一份适配 SFA 的 `tun` 入站通常具备以下特征：

```json
{
  "inbounds": [
    {
      "type": "tun",
      "address": ["172.19.0.1/30"],
      "auto_route": true,
      "strict_route": true,
      "stack": "system"
    }
  ]
}
```

配置时有几个实操注意点：

- **不要在 Android 上硬写 `interface_name`**：Android 的 `VpnService` 由系统动态分配虚拟网卡句柄，强行指定网卡名没有意义甚至可能触发异常。
- **`stack` 协议栈选择**：常见可选 `system`、`gvisor`、`mixed`。若在特定 Android 机型上遇到开启代理后所有网页都打不开或内存占用异常，尝试在 `gvisor` 与 `mixed` 之间切换。
- **HTTP 代理协同**：如果你在 `tun` 入站里开启了 `platform.http_proxy`（让支持系统 HTTP 代理的应用直接走本地 HTTP 端口），可以减少部分应用的 TUN 封包开销，但某些不支持认证或特殊行为的 App 可能会绕过或异常，遇到单个 App 断网时可关闭该项排查。

### 2. 分应用代理（Include / Exclude Package）

SFA 支持两种方式控制哪些 Android 应用走代理：

- **在 SFA 设置中配置**：进入 **「Settings → Service」**（或 Profile 关联的系统设置项），开启分应用控制，选择黑名单（排除指定应用）或白名单（仅代理指定应用）。日常推荐用黑名单模式，把网银、支付、国内网约车、局域网管理类 App 排除掉。
- **在 JSON 配置的 `tun` 入站中声明**：通过 `exclude_package` 或 `include_package` 字段写入应用包名数组，适合把配置固定下来长期复用的进阶用户。

注意不要在两处同时写冲突的规则，否则排查“为什么某个 App 没走代理”时会非常绕。建议统一由一处管理。

### 3. 局域网绕过与系统通知栏控制

- 确保你的 JSON 路由里保留了对私有网段（`ip_is_private: true`）的 `direct` 放行规则，否则连接 SFA 后将无法访问家里路由器后台、本地 NAS 或局域网调试服务器。
- 在 Android 快捷设置栏（下拉控制中心）里，可以把 **sing-box 磁贴（Tile）** 拖出来。平时需要临时开关代理时，下拉状态栏点一下磁贴即可，不必每次打开主应用。

---

## 六、理解 SFA 中的分流规则与规则集（Rule Set）

现代 `sing-box` 已经把分流重心转向 **Rule Set（规则集）**。与过去把庞大的 `geoip.db` / `geosite.db` 全部塞进内存不同，规则集按需拆分成体积很小的 `.srs` 二进制文件，内存占用大幅下降，非常适合手机端运行。

一份结构清晰的 SFA 分流配置通常包含以下逻辑层次：

1. **协议嗅探与劫持 DNS**：先对流量进行 `sniff` 嗅探，把发往虚拟网卡的 DNS 请求交由 `sing-box` 内置 `dns` 模块接管，避免泄漏到系统默认 DNS。
2. **局域网与直连特例**：`ip_is_private: true` 走 `direct`；自定义的内网域名或国内直连域名走 `direct`。
3. **规则集分流**：引用远程或本地 `.srs` 规则集，例如国内域名规则集走 `direct`，海外常见服务规则集走指定 `selector` 组。
4. **国内 IP 兜底直连**：对未命中域名规则的流量，通过国内 IP 规则集做一次判定，命中则 `direct`。
5. **最终默认出站（`final`）**：其余未命中流量走主力代理组。

### 远程规则集下载慢或更新失败怎么处理？

很多用户在首次启动 SFA 时，日志里卡在下载 `.srs` 规则集导致服务起不来，常见原因在于“规则集本身的 `download_detour` 没设好”：

- 如果规则集托管在 GitHub 或海外镜像，却把 `download_detour` 设成了 `direct`，在国内网络下极易超时。
- 反过来，如果规则集托管在国内镜像，却把 `download_detour` 指向了尚未就绪或不可用的代理组，也会卡死。
- 最稳妥的做法是：确保规则集首次下载路径可达，并且开启缓存（SFA 内置 `cache_file` 会把下载好的规则集缓存到本地，下次启动直接秒开，不必每次重新拉取）。

关于 DNS 策略与分流配合不当引起的国内网站变慢问题，可对照 [DNS 解析异常与排查指南](/troubleshooting/network/dns-issues/) 进行核对。

---

## 七、借助日志定位 SFA 常见报错

SFA 内置的 **Logs（日志）** 页面是排障的第一现场。遇到启动失败、连接后无网或单个 App 异常时，先把日志级别确认在 `info` 或 `warn`（排查疑难时临时改为 `debug`），然后对照下表快速定位：

| 常见报错现象或关键字 | 典型原因 | 处理办法 |
|---|---|---|
| `unknown field` / `deprecated` | Profile JSON 语法与当前 SFA 内核版本不匹配 | 升级或核对服务商的 sing-box 订阅模板，按官方迁移文档替换废弃字段 |
| `invalid JSON` / `unexpected end of JSON` | 远程订阅返回了 HTML 错误页或 Base64 文本，而不是 JSON | 在浏览器测试订阅链接返回内容，确认使用 sing-box 专用订阅地址 |
| `download rule-set failed` | `.srs` 规则集下载地址被阻断或 `download_detour` 配置不当 | 更换可达的规则集镜像源，或将下载链路指向可用代理出站 |
| `context deadline exceeded` | 目标节点超时、端口被封或本地网络受限 | 切换到其他节点测试；检查手机时间是否准确 |
| 连接正常但网页打不开，日志全是 DNS 超时 | `dns` 配置里的直连/远程 DNS 不可达或产生回环解析 | 检查 DNS 服务器的 `detour` 字段，避免远程 DNS 走直连、直连 DNS 走代理 |

如果你想进一步掌握跨平台日志阅读技巧，建议阅读 [客户端日志阅读与分析指南](/guides/advanced/client-logs/)。

---

## 八、日常使用建议与跨平台同步思路

如果你同时在用 Linux 电脑和 Android 手机，SFA 的最大价值就是**配置复用**。你可以把核心的 `outbounds`、`route` 与 `dns` 模板统一放在私有仓库或本地脚本里维护，只针对不同平台微调 `inbounds`（桌面端保留 Mixed/TUN，手机端适配 SFA 的 TUN 参数），再通过局域网或加密通道同步到手机。这样每当你新增一条公司内网域名规则或调整流媒体策略组，全平台体验都能保持一致。

如果你想了解 Linux 端的 `sing-box` JSON 结构与守护进程部署方式，可以接着看 [Linux 下的 sing-box 基础使用教程](/guides/linux/sing-box-guide/)。

---

## 九、常见问题（FAQ）

### 1. 为什么直接把机场的通用订阅链接粘进 SFA 会报错？

因为 SFA 只原生解析标准 `sing-box` JSON 配置文件，不会自动把 Base64 节点列表或 Clash YAML 转成 JSON。请到服务商后台查找专门标注为 `sing-box` 的订阅链接；如果服务商暂不提供，可以改用支持多格式解析的 [NekoBox for Android](/guides/android/nekobox-guide/)。

### 2. SFA 启动后状态栏有钥匙图标，但浏览器完全打不开任何网页怎么办？

先打开 SFA 的 **Logs** 页面观察请求是否进入了内核。如果日志里没有任何请求记录，检查分应用代理是否误把浏览器排除或未加入白名单；如果日志里频繁出现 DNS 错误，重点核查 JSON 里的 `dns` 配置是否形成回环；如果日志显示出站握手超时，说明当前选中的节点本身不可用。

### 3. 更新 SFA 应用版本后，原本好用的 Profile 突然报错无法启动？

这是 `sing-box` 大版本升级时最常见的情况。官方会逐步移除早期标记为废弃的配置字段（例如旧版 `outbound` 路由规则写法或旧版 `geoip/geosite` 字段）。打开报错弹窗查看具体字段名，更新远程订阅或按最新配置规范修改本地 JSON 即可恢复。

### 4. 在 SFA 里如何手动切换单个节点，而不是一直让它自动选？

在 Dashboard 页面点击 **「Groups」**，找到类型为 `selector` 的主策略组（通常叫“节点选择”“Proxy”等），直接点选目标节点即可。如果点击后没有变化，说明你点的是 `urltest` 自动测速组，或者当前处于 `Direct` 模式，需要先切回 `Rule` 模式并操作可手动选择的分组。

### 5. SFA 和 NekoBox 可以同时装在手机上吗？

可以同时安装，但同一时间只能开启其中一个的 VPN 服务。当你需要测试某份新的 `sing-box` JSON 配置时，先断开当前正在运行的客户端，再启动 SFA 即可，两者配置文件互不干扰。

### 6. 为什么开启 SFA 后无法访问家里路由器或公司内网 IP？

检查当前 Profile 的 `route.rules` 中是否包含 `ip_is_private: true` 指向 `direct` 的规则，以及该规则是否排在通用代理规则之前。同时也可以在分应用代理中把局域网管理类 App 加入排除名单。

### 7. 远程 Profile 开启自动更新后，会影响正在进行的网络连接吗？

远程 Profile 更新完成后，通常需要重新加载配置才会应用新节点列表，期间会产生极短的连接中断。建议把自动更新间隔设长一些（例如一天一次），不要设成几分钟刷一次，既省电又能避免频繁重连打断通话或下载。

### 8. 手机在 Wi-Fi 和 5G 之间切换时，SFA 偶尔断流怎么处理？

这是移动网络出口 IP 变化导致旧长连接失效的常见现象。先确认系统没有在切网瞬间冻结 SFA 后台；其次在 JSON 中检查是否开启了 `auto_detect_interface`（Android 端由系统托管接口回调）；如果偶发假死，下拉状态栏通过 sing-box 快捷磁贴开关一次通常就能立刻恢复。

### 9. 如何在不泄露节点密码的前提下排查 SFA 配置问题？

如果需要把日志或 JSON 发给他人协助排查，务必先删除或脱敏 `password`、`uuid`、`private_key`、`short_id` 以及远程订阅 URL 中的 Token 参数。永远不要直接截图完整的远程订阅链接。

### 10. SFA 占用手机内存高吗？老机型能不能流畅运行？

使用现代 `.srs` 规则集的 SFA 内存占用相当克制，相比把完整地理数据库全量加载进内存的方案轻很多。老机型只要避免在配置里一次性塞入几十个超大规则集，并合理控制日志级别（日常用 `warn` 或 `error`，排查时再开 `debug`），都能稳定运行。

### 11. 使用 SFA 玩手游或语音通话时丢包严重怎么办？

先确认当前节点是否支持 UDP 转发，以及 JSON 配置里的出站节点有没有禁用 UDP。部分线路本身对 UDP 做了限速或 QoS，可以换用原生支持良好 UDP 传输的协议（如 Hysteria2、TUIC 或稳定的 WireGuard/Reality 线路），同时把对延迟极度敏感的国内游戏直接加入分应用排除名单。

---

## 延伸阅读

- [NekoBox for Android 完整使用教程](/guides/android/nekobox-guide/)
- [Linux 下的 sing-box 基础使用教程](/guides/linux/sing-box-guide/)
- [TCP 与 UDP 转发原理指南](/guides/advanced/tcp-udp-guide/)
- [DNS 解析异常与排查指南](/troubleshooting/network/dns-issues/)
- [Android 后台断流与保活排查](/troubleshooting/android/background-issues/)
