---
title: DNS 解析异常怎么办？完整诊断指南与 Fake-IP 防泄漏配置
description: 拆解代理环境下 DNS 解析失败、域名污染、国内 CDN 绕路与 DNS 泄漏的排障全流程，提供 Windows/macOS 诊断命令、Fake-IP 与 DoH 配置模板、IPv6 防泄漏及浏览器安全 DNS 协同指南。
primaryKeyword: DNS 解析失败怎么办
categoryLabel: 故障排查 · 网络连接
updatedAt: 2026-12-28
schemaType: Article
---

# DNS 解析异常怎么办？完整诊断指南与 Fake-IP 防泄漏配置

在代理排障中，DNS 故障是最容易被误诊的一类问题。它的典型伪装是：节点延迟测速全绿、聊天软件里正在传的文件还在跑，但浏览器一打开新网站就提示 `DNS_PROBE_FINISHED_NXDOMAIN`、`ERR_NAME_NOT_RESOLVED` 或长时间停在“正在解析主机”；另一种更隐蔽的症状是，海外网站能打开，但国内主流视频、网盘、电商网页加载极慢，甚至打开 AI 平台或流媒体时突然被识别为受限地区。

遇到「DNS 解析失败怎么办」，盲目把系统网卡 DNS 改成 `8.8.8.8` 往往会越改越糟——明文发往海外公共 DNS 的查询在公网环境中极易被劫持污染，还会导致国内网站被错误解析到海外 CDN。真正稳健的做法，是先理清操作系统、浏览器与代理客户端三者之间的 DNS 接管顺序，再通过命令行精准定位解析卡点，最后用加密上游（DoH / DoT）配合 `fake-ip` 模式把解析链路彻底理顺。

---

## 一、先对号入座：代理环境下常见的 5 类 DNS 故障现象

不同的报错和异常表现，指向完全不同的配置环节。对照下表可以迅速缩小排查范围：

| 异常表现 | 最可能的根因 | 影响范围 | 优先处理动作 |
| :--- | :--- | :--- | :--- |
| 浏览器报错 `ERR_NAME_NOT_RESOLVED` 或 `DNS_PROBE_FINISHED_NXDOMAIN` | 本地 DNS 上游不可达、客户端异常退出残留旧 DNS 配置、或被代理环路死锁 | 几乎所有新域名都打不开 | 刷新系统 DNS 缓存，检查网卡 DNS 是否残留 `127.0.0.1` 或失效虚拟网卡地址 |
| 首次访问海外网站极慢、频繁重置，或提示证书不匹配 | 明文 UDP 53 查询遭遇 DNS 污染，返回了错误的虚假 IP | 被污染的海外域名全部无法直连或匹配错误规则 | 在客户端启用 `fake-ip` 并配置 DoH/DoT 加密上游，避免本地明文解析海外域名 |
| 开代理后国内网站变慢、视频走海外缓存、定位飘到国外 | 国内域名被发往了海外 DNS 解析，导致 CDN 调度偏离国内机房 | 国内高频应用与影音网站体验下降 | 使用 `nameserver-policy` 或分流 DNS，确保国内域名由国内 DoH 解析 |
| 海外网站提示“所在地区不可用”或 DNS 泄漏检测出现国内运营商地址 | 存在 DNS 泄漏（常见于浏览器直连 DNS、IPv6 DNS 未接管或系统代理未劫持 DNS） | AI 平台、流媒体与高风控站点频繁报错 | 开启 TUN 与 `dns-hijack`，检查 IPv6 开关，排查浏览器 DoH 冲突 |
| 关闭代理客户端后，彻底断网、所有国内网站也打不开 | 客户端非正常退出，未能还原系统 DNS 或 TUN 路由残留 | 整机断网 | 重新打开再正常关闭代理，或手动将网卡 DNS 恢复为自动获取（DHCP） |

---

## 二、命令行实战：4 步定位 DNS 到底卡在哪一层

不要靠肉眼猜，直接打开终端用系统自带工具把解析过程摊开来看。

### 第一步：查看当前网卡实际生效的 DNS 服务器

在 Windows PowerShell 中运行：

```powershell
# 查看当前活动网络接口的 DNS 服务器配置
Get-DnsClientServerAddress -AddressFamily IPv4 | Where-Object { $_.ServerAddresses.Count -gt 0 }
Get-DnsClientServerAddress -AddressFamily IPv6 | Where-Object { $_.ServerAddresses.Count -gt 0 }
```

在 macOS 中运行：

```bash
# 查看系统级生效的完整 DNS 解析器列表
scutil --dns | head -n 40
```

**重点检查两件事：**
1. 如果你已经关闭了代理客户端，网卡 DNS 却还死死停留在 `127.0.0.1` 或某个私有虚拟网段地址上，这就是典型的“客户端异常退出未还原 DNS”导致的整机断网，把网卡 DNS 改回自动获取即可立刻恢复。
2. 如果 IPv6 列表里存在运营商下发的 DNS 地址，而你的代理客户端只劫持了 IPv4 DNS，系统发往 IPv6 DNS 的查询就会直接绕过代理，造成典型的 DNS 泄漏。

### 第二步：对比“默认解析”与“指定上游解析”的差异

在 Windows（PowerShell / CMD）或 macOS / Linux 中执行对比测试：

```powershell
# 1. 使用系统当前默认 DNS 解析国内域名
nslookup www.baidu.com

# 2. 直接指定国内公共 DNS 测试基础连通性
nslookup www.baidu.com 223.5.5.5
```

在 macOS / Linux 中可以使用 `dig` 获取更详细的权威信息：

```bash
# 查看系统默认解析结果与查询耗时
dig www.baidu.com

# 测试海外域名在本地默认 DNS 下的返回结果（在开启 TUN + Fake-IP 时应返回 198.18.x.x）
dig github.com
```

**结果判读：**
- 如果**开启了 TUN + Fake-IP 模式**，查询海外域名（如 `github.com`）时返回 `198.18.0.x` 网段的虚拟 IP，说明客户端已成功接管系统 DNS，工作机制健康；
- 如果开了 Fake-IP 却依然返回真实海外 IP 甚至奇怪的保留地址，说明系统的 DNS 请求根本没有经过代理客户端（常见于浏览器开启了独立安全 DNS，或者 TUN 的 `dns-hijack` 未生效）；
- 如果指定 `223.5.5.5` 也超时，说明本地网络本身断网或防火墙拦截了 UDP 53 出站。

### 第三步：清理操作系统与浏览器陈旧的 DNS 缓存

哪怕你刚刚修好了客户端配置，操作系统和浏览器里缓存的污染结果或失败记录仍会继续生效一段时间。排障修改配置后务必顺手清缓存：

```powershell
# Windows 清理系统 DNS 缓存
ipconfig /flushdns
```

```bash
# macOS 清理系统 DNS 缓存
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
```

同时在 Chrome / Edge 浏览器地址栏访问 `chrome://net-internals/#dns` 点击 **Clear host cache**，防止浏览器内部缓存继续复用旧的错误 IP。

### 第四步：查看客户端连接日志中的 DNS 报错

打开代理客户端的日志监控面板（排查细节见 [客户端日志排查指南](/guides/advanced/client-logs/)），重点检索 `dns`、`resolve`、`lookup` 关键词：
- 若出现 `default-nameserver` 超时，说明用来解析 DoH 域名本身的基础 IP DNS 填错了（例如填了在本地无法直连的海外 IP）；
- 若出现大量 `i/o timeout` 指向 DoH 地址，说明你配置的海外 DoH 上游没有正确走代理通道，形成了“鸡生蛋”死锁。

---

## 三、Redir-Host 与 Fake-IP 模式对比：为什么现代配置更推荐 Fake-IP？

在 Mihomo / Clash Verge Rev 等主流内核中，DNS 增强模式主要分为 `redir-host` 和 `fake-ip` 两种。理解两者的工作差异，就能明白为什么很多“DNS 污染”和“国内变慢”问题切到 Fake-IP 后迎刃而解。

| 对比维度 | Redir-Host 模式 | Fake-IP 模式 |
| :--- | :--- | :--- |
| 解析时机 | 应用请求域名时，客户端先向真实 DNS 查询得到真实 IP，再把真实 IP 返回给应用 | 应用请求域名时，客户端瞬间分配一个保留网段假 IP（如 `198.18.0.1/16`）返回给应用 |
| 域名分流与防污染 | 若本地解析被污染，可能匹配错 GeoIP 规则；需依赖 `fallback` 和复杂过滤防污染 | 客户端保留了假 IP 与真实域名的映射，流量发往海外节点时直接把**域名**交给远端节点解析，彻底杜绝本地 DNS 污染与泄漏 |
| 首屏响应速度 | 需等待本地真实 DNS 往返完成才能开始建连 | 本地瞬时返回假 IP，建连几乎零解析等待，网页首屏打开更干脆 |
| 潜在副作用与注意点 | 对依赖真实 IP 的极少数老旧软件或某些局域网工具兼容性略好 | 极少数需要校验真实公网 IP 的应用（如部分内网登录、特定游戏反作弊或本地抓包工具）需加入 `fake-ip-filter` 白名单 |

综合来看，绝大多数日常浏览、开发、流媒体和 AI 使用场景，**优先采用 `fake-ip` 模式，再把少数需要真实 IP 的域名放进 `fake-ip-filter`**，是兼顾速度、准确率与防泄漏的最佳实践。

---

## 四、客户端实战配置：防污染、防泄漏、不拖慢国内网站

下面给出一份结构清晰、适合在 Clash Verge Rev 等 Mihomo 内核客户端中使用的 DNS 覆写参考模板（具体覆写入口可查看 [Clash Verge 配置指南](/guides/windows/clash-verge-guide/)）：

```yaml
ipv6: false # 若节点未完整支持 IPv6，关闭内核 IPv6 解析以消除 IPv6 DNS 泄漏与回退超时

dns:
  enable: true
  listen: 0.0.0.0:1053
  ipv6: false
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # 以下域名跳过 Fake-IP，直接返回真实 IP，保障局域网、时间同步与部分直连验证正常
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "localhost.ptlogin2.qq.com"
    - "+.stun.*.*"
    - "+.stun.*.*.*"
    - "time.*.com"
    - "ntp.*.com"
    - "+.msftconnecttest.com"
    - "+.msftncsi.com"
  # 仅填纯 IP 地址，用于解析下方 DoH 域名本身，严禁填入无法直连的海外 IP
  default-nameserver:
    - 223.5.5.5
    - 119.29.29.29
  # 解析代理节点服务器域名本身所用的 DNS，确保节点能顺利连上
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  # 默认国内加密 DNS，保障国内网站精准命中就近 CDN
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  # 海外与非国内解析兜底（配合规则与 Fake-IP 防止污染）
  fallback:
    - https://dns.google/dns-query
    - https://cloudflare-dns.com/dns-query
  fallback-filter:
    geoip: true
    geoip-code: CN
    ipcidr:
      - 240.0.0.0/4

tun:
  enable: true
  stack: system
  auto-route: true
  auto-detect-interface: true
  # 强制劫持局域网发往 53 端口的明文 DNS 请求交给内核处理
  dns-hijack:
    - any:53
    - tcp://any:53
```

### 这份配置里最关键的 4 个工程细节

1. **`default-nameserver` 必须填国内直连纯 IP**：它的唯一职责是把 `dns.alidns.com` 和 `doh.pub` 这类 DoH 域名翻译成 IP。如果这里填了 `8.8.8.8` 或 `1.1.1.1`，在本地网络无法直连海外 53 端口的环境下，整个 DNS 模块会直接启动失败。
2. **单独配置 `proxy-server-nameserver`**：代理节点自身往往是用域名配置的。明确指定国内稳定 DoH 解析节点域名，能防止订阅更新后节点本身“解析不到入口 IP”导致全员超时。
3. **配合 `tun.dns-hijack` 堵死泄漏**：很多软件不走系统代理，也不理会系统 DNS 设置，直接硬编码向公网 53 端口发 DNS 查询。开启 TUN 与 `dns-hijack` 后，这类请求会被内核统一拦截接管。
4. **善用 `fake-ip-filter` 避免误伤**：Windows 网络连通性检测域名（`msftconnecttest.com` 等）、时间同步域名（NTP）和局域网本地域名如果拿到了假 IP，可能会导致系统托盘显示“无 Internet 访问”小地球图标或局域网设备失联。把它们列入 `fake-ip-filter` 即可彻底避免。

---

## 五、容易被忽略的“隐形干扰源”：浏览器安全 DNS 与系统 VPN 残留

很多用户把客户端 DNS 配得天衣无缝，结果打开网页依然解析失败或发生泄漏，十有八九踩了下面两个坑：

### 1. 浏览器自带的“使用安全 DNS（DoH）”与代理冲突

Chrome、Edge、Firefox 默认往往开启了内置的“安全 DNS（DNS-over-HTTPS）”。当浏览器绕过操作系统，直接向内置的海外 DoH 服务器发起 HTTPS 加密解析请求时：
- 如果浏览器此时走了系统代理，有时会在分流规则上形成额外延迟或死循环；
- 如果浏览器指定的 DoH 地址被分流规则放行直连，而本地宽带又无法直连该海外 DoH，浏览器就会直接报错 `ERR_NAME_NOT_RESOLVED`，哪怕其他软件网络全通；
- 如果浏览器使用了国内运营商提供的 DoH，海外域名的解析记录就会在本地直接暴露，造成 DNS 泄漏。

**推荐做法**：当你已经在代理客户端中规范配置了 DoH 和 Fake-IP 时，进入浏览器“设置 → 隐私和安全 → 安全 → 使用安全 DNS”，将其关闭或保持跟随系统默认，把解析权统一交由代理客户端管理。

### 2. IPv6 DNS 泄漏与双栈超时

在只处理 IPv4 的旧配置或不支持 IPv6 的节点上，操作系统仍会优先通过运营商下发的 IPv6 DNS 服务器发起 AAAA 记录查询。这不仅会导致 DNS 泄漏检测露出国内运营商信息（在访问高风控站点或 AI 平台时触发异常，可参考 [AI 连接与地区风控排障](/ai/troubleshooting/)），还会让不支持 IPv6 的请求反复超时。最干脆的处理是在客户端关闭 `ipv6: false`，或在 Windows 网络适配器属性中临时取消勾选“Internet 协议版本 6 (TCP/IPv6)”进行对比验证。

---

## 六、排查 DNS 异常的 4 个常见误区

1. **以为把 Windows 网卡 DNS 手动改成 `8.8.8.8` 就能防污染**：明文发往 `8.8.8.8` 的 UDP 53 数据包在公网中依然会被劫持和篡改，而且还会导致国内网站被解析到海外节点，既不安全又拖慢国内网速。
2. **在 `nameserver` 里一口气堆十几个国内外 DNS 服务器**：并发查询过多不仅浪费资源，还会因为国内外 DNS 竞速返回不一致的 IP，导致规则分流混乱、CDN 乱跳。精简到 2 个可靠的国内 DoH 加 2 个海外 DoH 兜底就足够了。
3. **看到 `ping` 出来的地址是 `198.18.x.x` 以为电脑中病毒或被劫持**：`198.18.0.0/15` 是国际标准保留用于网络基准测试的专用网段，代理客户端的 `fake-ip` 模式正是借用这段地址来做本地域名映射，看到它反而说明 Fake-IP 正在正常工作。
4. **改完 DNS 配置不重启内核也不清缓存**：浏览器和操作系统都有本地 DNS 缓存，改完规则后如果不刷新缓存直接刷新页面，看到的可能还是几分钟前的旧报错。

---

## 七、常见问题解答（FAQ）

### 1. 为什么节点延迟测试正常，但浏览器打开网页却提示 `DNS_PROBE_FINISHED_NXDOMAIN`？
节点延迟测试通常直接针对节点入口或固定测试地址发起连接，而浏览器打开新网页必须先经过本机 DNS 解析。报错说明浏览器拿不到该域名的有效解析结果，常见原因包括：客户端 `default-nameserver` 填了不可达的海外 IP、浏览器开启了无法连通的安全 DNS、或系统网卡残留了失效的本地 DNS 地址。

### 2. 什么是 DNS 泄漏？为什么有些海外网站会因为 DNS 泄漏拒绝访问？
DNS 泄漏是指你的网页流量虽然走了海外代理节点，但域名查询请求却绕过代理直接发给了国内运营商的本地 DNS 服务器。高风控站点和流媒体平台通过比对出口 IP 归属地与 DNS 解析来源地，一旦发现两者不匹配，就容易判定为异常代理环境并拒绝服务。开启 TUN、`fake-ip` 与 `dns-hijack` 是防泄漏的标准组合。

### 3. 开启 Fake-IP 后，为什么电脑右下角网络图标显示“无 Internet 访问”，但其实能正常上网？
Windows 会定期访问微软连通性检测域名（如 `www.msftconnecttest.com`）来判断网络状态。如果这些域名被分配了 Fake-IP 且返回状态不符合系统预期，托盘就会误报断网。把 `+.msftconnecttest.com` 和 `+.msftncsi.com` 加入 `fake-ip-filter` 白名单即可消除小地球图标。

### 4. 开启 Fake-IP 会影响局域网访问 NAS、打印机或公司内网域名吗？
如果不加过滤，局域网私网域名（如 `*.lan`、`*.local` 或公司内部后缀）被分配成假 IP 后确实会无法访问。只要在 `fake-ip-filter` 中添加对应的内网域名后缀，并确保局域网 IP 段走 `DIRECT`，内网设备就能完全正常连接。

### 5. `default-nameserver` 和 `nameserver` 有什么区别，为什么不能混填？
`default-nameserver` 只能填纯 IP（如 `223.5.5.5`），专门用来解析 `nameserver` 里写着的 DoH/DoT 域名（比如把 `dns.alidns.com` 解析出 IP）。而 `nameserver` 负责日常绝大多数域名的正式解析。如果 `default-nameserver` 填了域名而不是 IP，客户端启动时会因为无法解析而直接报错。

### 6. 关闭代理客户端后所有国内网站都打不开了，怎么快速急救？
这是因为客户端在异常退出时，没来得及把修改过的系统网卡 DNS 或系统代理设置恢复原状。快速急救步骤：打开网络适配器设置，将 IPv4 和 IPv6 的 DNS 改为“自动获得 DNS 服务器地址”，检查 Windows 系统代理开关是否已关闭，然后在命令行执行 `ipconfig /flushdns` 刷新缓存。详细系统代理重置步骤可参考 [Windows 系统代理排查指南](/guides/windows/system-proxy-guide/)。

### 7. 开代理后国内视频和电商网站加载特别慢，是 DNS 配置错了么？
很大概率是的。如果你把 `nameserver` 设成了海外 DNS，或者规则没生效导致国内域名去了海外解析，国内网站的智能 CDN 会误以为你在海外，把你分配到距离极远的海外边缘节点，加载自然变慢。确保国内域名由国内 DoH 解析，通常能立刻恢复秒开。

### 8. 浏览器自带的“安全 DNS（DoH）”应该开还是关？
在使用带完善 DNS 管理功能的代理客户端（如开启了 Fake-IP 和 DoH 的 Clash Verge Rev）时，建议关闭浏览器独立的安全 DNS，避免两套 DNS 系统互相抢权、导致分流失效或绕过客户端规则。

### 9. 为什么用 `nslookup` 查海外网站返回了 `198.18.x.x`，这正常吗？
完全正常。这是 `fake-ip` 模式工作时的标准特征。代理内核先用 `198.18.0.1/16` 网段里的虚拟地址回应本地系统，等真实数据包发过来时，内核再把对应的真实域名交给远端节点去解析和建连，从而在本地彻底避免 DNS 污染。

### 10. 手机和电脑连同一个局域网，为什么只有电脑 DNS 解析失败？
说明问题出在这台电脑的本地配置上，而不是路由器或宽带。重点检查该电脑是否手动改过网卡固定 DNS、是否开启了浏览器独立 DoH、是否修改过系统 `hosts` 文件，以及是否安装过残留虚拟网卡的其他 VPN 或加速器软件。

### 11. 节点更新订阅后突然全部超时，跟 DNS 有关系吗？
有可能。如果新订阅里的节点使用了新的域名入口，而你的 `proxy-server-nameserver` 配置了不可达的 DNS，客户端就无法把节点域名解析成真实服务器 IP，结果所有节点同时连不上。确认 `proxy-server-nameserver` 使用了稳定的国内 DoH 即可排除此类问题。

### 12. 排除了 DNS 问题后，网页依然加载缓慢或部分应用不通，下一步该查什么？
如果 `dig` / `nslookup` 解析正常、浏览器也无 DNS 报错，说明域名解析环节已经过关。接下来如果表现为全局卡顿掉线，可转向 [网络丢包排查](/troubleshooting/network/packet-loss/) 或 [TCP 与 UDP 连接排查](/troubleshooting/network/tcp-udp-issues/)；如果只是个别软件连不上网，请查看部分应用无法走代理的专项排查。更多网络故障汇总见 [网络连接故障排查](/troubleshooting/network/)。
