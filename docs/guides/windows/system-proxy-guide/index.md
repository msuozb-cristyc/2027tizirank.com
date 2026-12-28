---
title: Windows 网络配置与系统代理基础知识｜PAC、环境变量与 TUN 区别详解
description: 系统讲解 Windows 10 与 Windows 11 网络代理底层机制，涵盖 WinINET 系统代理、WinHTTP、PAC 自动配置脚本、终端环境变量与 TUN 虚拟网卡的区别，附 PowerShell 检测与排障命令。
primaryKeyword: Windows 系统代理设置
categoryLabel: 教程中心 · Windows
updatedAt: 2026-12-28
schemaType: Article
---

# Windows 网络配置与系统代理基础知识｜PAC、环境变量与 TUN 区别详解

在 Windows 10 和 Windows 11 上使用代理客户端时，很多人都会碰到一连串让人困惑的现象：浏览器明明已经能正常访问海外网页，PowerShell 里的 `git` 或 `curl` 却一直超时；刚关闭客户端，结果连国内常用网站也一起断网；或者打开了代理开关，微软商店和部分桌面软件却完全不走规则。

这些问题的根源，往往不在代理节点本身，而在于 **Windows 内部同时存在多套互不完全互通的代理与网络接管机制**。浏览器看的是一套设置，系统底层服务看的是另一套，命令行工具看的是环境变量，而 TUN 虚拟网卡则直接介入了操作系统的 IP 路由层。把这几套机制的边界、优先级和验证命令理清楚，你就能在 1 分钟内判断流量到底卡在哪一层，不再盲目重装软件。如果你还没选定桌面客户端，可以先查看 [Windows 客户端安装入门](/guides/windows/windows-11-client/) 或 [客户端选型指南](/guides/basics/client-selection/)。

## 一、Windows 四大流量代理机制全景对比

在 Windows 桌面环境中，应用程序发出网络请求时，通常会经过下面四种代理路径之一。先通过一张对照表建立全局认知：

| 代理机制 | 生效层级 | 配置存放位置 | 典型生效程序 | 主要局限 |
| :--- | :--- | :--- | :--- | :--- |
| 系统代理（WinINET） | 用户态应用层（HTTP/SOCKS） | 注册表 `HKCU\...\Internet Settings` | Edge、Chrome、系统 WebView、部分桌面软件 | 终端工具、多数游戏、部分 UWP 应用默认不读取 |
| PAC 自动配置脚本 | 用户态应用层（JS 规则分流） | 同上注册表 `AutoConfigURL` 键值 | 支持 PAC 的现代浏览器与 WinINET 应用 | 无法接管 UDP，不适用于大多数 CLI 工具与原生应用 |
| 环境变量（Env Vars） | 进程级应用层 | 系统/用户环境变量或当前 Shell 会话 | `curl`、`git`、`pip`、`npm`、Python/Node/Go 程序 | 仅对主动读取 `HTTP_PROXY` 的程序有效，图形化软件通常忽略 |
| TUN 虚拟网卡 | 操作系统网络层（L3/L4） | Windows 虚拟网卡驱动 + 系统 IP 路由表 | 几乎全部 TCP/UDP 流量（含命令行、游戏、UWP） | 需要管理员权限或服务模式，需处理 DNS 与 WSL/内网路由 |

此外，Windows 还有一个经常被忽略的组件叫 **WinHTTP**，主要供 Windows Update、后台系统服务和部分 PowerShell 模块使用。它和桌面浏览器使用的 WinINET 是分开存储的，下面会专门讲如何查看和同步它。

## 二、系统代理（WinINET）的工作方式与查看方法

当你点击 Clash Verge Rev、Mihomo Party 或 v2rayN 里的 `系统代理` 开关时，客户端在后台做的最核心动作，其实就是修改当前 Windows 登录用户的注册表项 `Internet Settings`，把代理地址指向自己在本机监听的端口（例如 `127.0.0.1:7890` 或 `127.0.0.1:10808`）。

### 2.1 图形界面查看与手动修改

- **操作目的**：确认当前系统代理是否开启、端口是否正确、以及跳过代理的例外列表（Bypass）是否覆盖了内网地址。
- **操作位置**：打开 `开始菜单 > 设置 > 网络和 Internet > 代理`。
- **执行动作**：
  1. 在 `手动设置代理` 一栏点击 `设置`（Windows 11）或展开开关（Windows 10）。
  2. 核对 `使用代理服务器` 开关状态、`代理 IP 地址`（本机客户端通常为 `127.0.0.1`）以及 `端口`。
  3. 检查 `请勿将代理服务器用于以下列开头的地址` 输入框，确保常见局域网和回环地址已写入，例如 `localhost;127.*;10.*;172.16.*;192.168.*;*.local`。
- **预期结果**：点击保存后立即对新建立的浏览器连接生效。
- **常见错误**：在客户端异常崩溃或电脑突然断电后，`使用代理服务器` 依然停留在开启状态，但本地端口已经没人监听，导致浏览器打开任何国内网站都报 `ERR_PROXY_CONNECTION_FAILED`。直接在这里把手动代理开关关掉即可瞬间恢复，详细修复流程也可看 [系统代理异常排查](/troubleshooting/windows/system-proxy/)。

### 2.2 用 PowerShell 一键核对 WinINET 与 WinHTTP 状态

- **操作目的**：绕过图形界面缓存，直接读取注册表真实值与 WinHTTP 状态，顺便确认对应端口是否确实有进程在监听。
- **操作位置**：打开 Windows 终端（PowerShell）。
- **执行动作**：依次运行以下命令：

```powershell
# 查看当前用户 WinINET 系统代理状态
Get-ItemProperty -Path "HKCU:\Software\Microsoft\Windows\CurrentVersion\Internet Settings" |
  Select-Object ProxyEnable, ProxyServer, ProxyOverride, AutoConfigURL

# 查看系统级 WinHTTP 代理状态
netsh winhttp show proxy
```

- **预期结果**：
  - 未开启系统代理时，`ProxyEnable` 为 `0`，`AutoConfigURL` 为空。
  - 开启手动系统代理时，`ProxyEnable` 为 `1`，`ProxyServer` 显示 `127.0.0.1:<端口>`。
  - `netsh winhttp show proxy` 默认显示 `直接访问 (没有代理服务器)`。
- **常见错误**：如果发现 `netsh winhttp show proxy` 残留了某个早已不存在的旧代理地址，会导致 Windows 更新或部分系统组件联网失败。用管理员权限运行 `netsh winhttp reset proxy` 即可重置清理。

## 三、PAC 自动配置脚本：它是什么，现在还值得用吗？

PAC（Proxy Auto-Config）本质上是一段包含 `FindProxyForURL(url, host)` 函数的 JavaScript 脚本。当浏览器配置了 PAC 地址（通常是一个本地 HTTP 链接，如 `http://127.0.0.1:xxxx/pac`）后，每访问一个网页，浏览器会先执行这段 JS 代码，由脚本返回 `DIRECT`（直连）或 `PROXY 127.0.0.1:端口`（走代理）。

### 3.1 PAC 与客户端内置规则分流的区别

很多早期教程会推崇 PAC 模式，但放在现代多协议代理客户端环境下，PAC 的定位已经发生了变化：

- **分流执行位置不同**：PAC 把分流判断放在**浏览器侧**，浏览器直接决定某个网址连本地还是连代理；现代客户端（如 [Clash Verge Rev](/guides/windows/clash-verge-guide/)、[Mihomo Party](/guides/windows/mihomo-party-guide/)、[v2rayN](/guides/windows/v2rayn-guide/)）则是让系统代理把流量统一交给本地内核，再由**内核侧**结合域名库、GeoIP、DNS 嗅探和进程信息做精细分流。
- **能力边界不同**：PAC 只能看到浏览器传来的 URL 和 Host，拿不到真实解析后的 IP（虽然有 `dnsResolve` 但性能差且容易阻塞浏览器），也管不了 UDP 流量和非浏览器软件；内核规则分流则支持 GeoIP 兜底、多策略组自动测速、故障转移以及按地区拆分 AI 服务流量。

### 3.2 什么时候才需要考虑 PAC

在绝大多数日常场景中，直接使用 `系统代理 + 客户端规则模式`（或直接开 TUN）都比 PAC 更省心。只有当你出于特定企业合规或测试需求，必须让浏览器直连某些地址、完全不经过本地代理端口时，才需要启用 PAC 或把对应域名写进系统代理的 `ProxyOverride` 绕过列表。如果发现系统里残留了旧软件留下的 `AutoConfigURL`，记得在 `设置 > 网络和 Internet > 代理 > 使用设置脚本` 中将其关闭。

## 四、环境变量代理：让终端与开发工具听话

开发者在 Windows 上最常遇到的痛点是：“浏览器能上 GitHub 和文档站，但 PowerShell 里执行 `git clone`、`npm install`、`pip install` 或 `curl.exe` 全都连接超时。”原因很简单：这些命令行工具为了跨平台一致性，默认不读取 Windows 的 WinINET 注册表，而是检查当前进程环境里的代理变量。

### 4.1 常见环境变量清单与命名细节

| 变量名 | 作用说明 | 示例值（按实际本地端口替换） |
| :--- | :--- | :--- |
| `HTTP_PROXY` / `http_proxy` | 指定 HTTP 请求使用的代理 | `http://127.0.0.1:7890` |
| `HTTPS_PROXY` / `https_proxy` | 指定 HTTPS 请求使用的代理 | `http://127.0.0.1:7890`（注意代理入口本身多为 http 或 socks5） |
| `ALL_PROXY` / `all_proxy` | 供支持 SOCKS5 的部分工具兜底使用 | `socks5://127.0.0.1:7890` |
| `NO_PROXY` / `no_proxy` | 不走代理的域名与内网网段，逗号分隔 | `localhost,127.0.0.1,10.0.0.0/8,192.168.0.0/16,.local` |

### 4.2 临时生效与按工具精准配置

- **操作目的**：只让当前终端窗口里的命令走代理，关掉窗口自动失效，避免写死全局环境变量导致日后忘记清理。
- **操作位置**：PowerShell 或 CMD 窗口。
- **执行动作**：在 PowerShell 中执行以下命令（假设本地客户端混合端口为 `7890`，如用 v2rayN 请改为 `10808`）：

```powershell
# PowerShell 当前会话临时设置代理
$env:HTTP_PROXY = "http://127.0.0.1:7890"
$env:HTTPS_PROXY = "http://127.0.0.1:7890"
$env:NO_PROXY = "localhost,127.0.0.1,192.168.0.0/16"

# 使用 curl.exe 验证（注意不要用 PowerShell 内置别名 curl）
curl.exe -I https://www.github.com

# 用完后如需立即取消当前会话代理
Remove-Item Env:HTTP_PROXY, Env:HTTPS_PROXY, Env:NO_PROXY -ErrorAction SilentlyContinue
```

如果你在传统命令提示符（CMD）中操作，则使用 `set` 语法：

```cmd
set HTTP_PROXY=http://127.0.0.1:7890
set HTTPS_PROXY=http://127.0.0.1:7890
curl.exe -I https://www.github.com
```

- **预期结果**：`curl.exe -I` 迅速返回 `HTTP/1.1 200` 或 `HTTP/2 200` 响应头，且在客户端的 `连接` 或 `日志` 面板中能看到来自 `curl.exe` 的请求记录。
- **常见错误**：
  1. 在 Windows 环境变量设置面板里把 `HTTP_PROXY` 写死了全局永久变量，后来关掉了客户端，导致所有依赖环境变量的 CLI 工具集体报错 `Connection refused`。除非这台机器常年不关代理，否则建议采用“终端临时设置”或“按需开启 TUN 模式”。
  2. 给 `HTTPS_PROXY` 填成了 `https://127.0.0.1:7890`。本地代理客户端监听的绝大多数是明文 HTTP 代理端口，虽然代理的目标网站是 HTTPS，但连接本地代理的协议头依然应写 `http://127.0.0.1:端口`。
  3. 在 PowerShell 5.1 中直接输入 `curl`，它实际调用的是 `Invoke-WebRequest` 别名，参数和行为与真正的 `curl.exe` 不同，排障时务必显式加上 `.exe` 后缀。

## 五、TUN 虚拟网卡模式：系统级透明接管是如何工作的

如果你不想分别伺候浏览器插件、PowerShell 环境变量、Git 单独配置以及各种不认系统代理的桌面软件，**TUN（网络隧道）虚拟网卡模式**就是最彻底的方案。

### 5.1 TUN 模式的底层数据包流向

开启 TUN 模式后，代理客户端（通常借助 Wintun 驱动）会在 Windows 里注册一块虚拟网卡，并通过修改系统 IP 路由表，将默认路由的高优先级指向这块虚拟网卡。此后，电脑上几乎任何软件发出的 IP 数据包，都会先被操作系统送进虚拟网卡，再由代理内核在用户态拆包、识别域名或 IP、按规则表决定是直连物理网卡出去还是加密转发给远端节点。

### 5.2 用命令行验证虚拟网卡与路由表

- **操作目的**：确认虚拟网卡已正常上线、默认路由已生效，并排查开启 TUN 后是否与物理网卡或 WSL 产生冲突。
- **操作位置**：Windows 终端（PowerShell）。
- **执行动作**：运行以下两条命令查看虚拟网卡与默认路由跃点数（Metric）：

```powershell
# 查看当前所有启用的网络适配器
Get-NetAdapter | Where-Object { $_.Status -eq "Up" } | Format-Table Name, InterfaceDescription, ifIndex, LinkSpeed

# 查看 IPv4 默认路由优先级（RouteMetric 越小优先级越高）
Get-NetRoute -DestinationPrefix "0.0.0.0/0" | Sort-Object RouteMetric | Format-Table ifIndex, NextHop, RouteMetric, InterfaceMetric
```

- **预期结果**：在适配器列表中可以看到 `Wintun` 相关虚拟网卡处于 `Up` 状态；在默认路由表中，虚拟网卡对应 `ifIndex` 的路由跃点数低于物理网卡，说明全机流量已优先交由虚拟网卡处理。
- **常见错误**：开启 TUN 后，系统自带 DNS 解析如果仍然指向局域网路由器且被污染，或者客户端内置 DNS 没有开启，就会出现“能 Ping 通纯 IP、但所有域名打不开”的现象。遇到这类问题，先在客户端检查内置 DNS 是否启用，再用 `nslookup` 测试解析结果。完整网络链路排障步骤可参考 [Windows 网络基础诊断教程](/troubleshooting/windows/network-diagnostics/)。

## 六、不同场景的组合推荐与防冲突守则

理解了四种机制之后，在实际日常使用中不必把所有开关一股脑全打开，按自己的主力场景选最简洁的组合即可：

1. **纯网页浏览与日常轻度办公**：仅开启 `系统代理` + 客户端 `规则模式`。无需提权、不改系统路由表、对国内网盘和局域网打印零干扰。
2. **高频命令行开发、AI 编程工具、跨国协作软件与游戏联机**：优先使用 `服务模式 + TUN 虚拟网卡` + `规则模式`，同时关闭 `系统代理` 开关，避免同一台电脑上浏览器走一套路径、终端走另一套路径。涉及海外 AI 工具分流时，可配合 [AI 工具网络配置教程](/ai/tutorials/) 固定出口策略组。
3. **仅少数开发工具需要代理，浏览器保持全直连**：客户端保持 `不改变系统代理`（也不开 TUN），只让内核监听本地端口，在需要走代理的终端会话中临时导出 `HTTP_PROXY` / `HTTPS_PROXY`，或通过浏览器独立配置插件按需分流。

**三条必须守住的防冲突底线**：
- 不要同时运行两款代理客户端（例如同时开着 Clash Verge Rev 和 v2rayN），它们会互相覆写系统代理注册表、争夺同一监听端口或写乱系统路由表。
- 浏览器里如果安装了 SwitchyOmega、ZeroOmega 等代理扩展，务必清楚“扩展设置优先于 Windows 系统代理”。排障时先确认扩展处于 `系统代理` 模式。
- 每次准备卸载或彻底关闭客户端前，先通过托盘菜单正常退出，让程序自动还原注册表与路由表，不要习惯性用任务管理器强行结束进程。如已出现断网或启动报错，可按症状跳转至 [Windows 连接失败排查](/troubleshooting/windows/connection-failed/) 或 [启动失败与端口冲突排查](/troubleshooting/windows/startup-failed/)。

## 七、常见问题解答（FAQ）

### 1. 为什么在 Windows 设置里改了手动代理，过几秒又被自动改回去了？
说明后台有正在运行的代理客户端、企业安全准入软件或代理守护脚本在定时同步/锁定注册表键值。先检查右下角系统托盘和任务管理器里是否还有未退出的代理程序，或者企业电脑是否被域控组策略（GPO）强制下发了代理策略。

### 2. 开启了系统代理后，为什么浏览器访问 `localhost` 或 `127.0.0.1` 的本地开发项目会报错？
检查 `设置 > 网络和 Internet > 代理` 里的绕过列表（`ProxyOverride`）是否遗漏了 `localhost;127.*;<local>`。一旦本地回环地址没有被排除，浏览器会把你发往本地开发服务器的请求送进代理内核，甚至形成死循环导致 502/504 错误。

### 3. `HTTP_PROXY` 和 `http_proxy` 大小写有区别吗？Windows 上应该设哪一个？
Windows 环境变量本身不区分大小写，在系统环境变量里设一个即可；但在部分跨平台移植到 Windows 的命令行工具（如某些 Go、Rust、Python 或 Git Bash 环境里的脚本）中，代码可能只读取小写或只读取大写。在 PowerShell 里设置 `$env:HTTP_PROXY` 通常已足够，如果用的是 Git Bash 或 WSL，建议大小写同时导出。

### 4. Git 单独走代理怎么配置，和系统环境变量会冲突吗？
Git 支持独立于环境变量的局部配置，运行 `git config --global http.proxy http://127.0.0.1:7890` 即可，不用时运行 `git config --global --unset http.proxy` 取消。注意不要把 Git 代理和环境变量代理指向两个不同端口，否则排障时会非常混乱。

### 5. 开启 TUN 模式后，系统代理开关开着会有什么坏处？
虽然大多数时候表面上也能上网，但浏览器流量会先经系统代理端口、其他软件经 TUN 网卡，两条路径混在一起：一是可能导致部分连接在日志里出现重复记录或规则命中不一致；二是如果误关了其中一个，另一半应用还在走代理，排查问题时会产生误判。开启 TUN 后建议关闭系统代理。

### 6. 为什么开了 TUN 模式，WSL2（Ubuntu 等 Linux 子系统）依然连不上外网？
Windows 11 早期默认使用 NAT 模式连接 WSL2，宿主机开启 TUN 的 `严格路由` 时容易拦截 WSL 虚拟交换机的流量。现代 Windows 11 建议在 `%USERPROFILE%\.wslconfig` 中启用 `networkingMode=mirrored`（镜像网络模式）并开启 `autoProxy=true`，或者在代理客户端的 TUN 设置中关闭 `严格路由` 后再测试。

### 7. 怎么快速判断当前电脑断网是系统代理残留，还是宽带本身断了？
在 PowerShell 中运行一条绕过系统代理的直连测试命令：`Test-NetConnection -ComputerName 223.5.5.5 -Port 53`。如果返回 `TcpTestSucceeded : True`，说明底层宽带完全正常，断网几乎可以确定是系统代理残留、DNS 配置错误或 TUN 路由未清理导致的。

### 8. 为什么某些银行网银插件或企业 OA 系统在开启代理后无法登录？
这类系统往往会校验客户端出口 IP 一致性，或者使用本地控件与浏览器通信。请确保客户端处于 `规则模式` 而不是 `全局模式`，并将对应内网/网银域名加入直连规则和系统代理跳过列表；如果依然异常，操作网银时可临时切为 `直连模式`。

### 9. Windows 里的 `自动检测设置（WPAD）` 应该开着还是关着？
对于普通家庭和个人办公电脑，建议在 `设置 > 网络和 Internet > 代理` 中关闭 `自动检测设置`。该功能原本用于企业内网通过 DHCP/DNS 自动下发代理配置，在普通家用宽带下开启不仅没用，偶尔还会拖慢浏览器首次发起请求时的解析延迟。

### 10. 开启系统代理后，为什么 Windows 11 微软商店一直提示“检查你的连接”？
微软商店属于 UWP 应用，Windows 11 默认禁止 UWP 应用访问 `127.0.0.1` 本地回环代理端口。解决方法有两种：一是用客户端自带的 UWP 回环解除工具放行 Microsoft Store；二是直接改用 TUN 虚拟网卡模式，不走本地回环端口。

### 11. 怎么通过一条命令确认到底是哪个软件占用了 `7890` 或 `10808` 端口？
在 PowerShell 中运行 `Get-NetTCPConnection -LocalPort 7890 -State Listen | ForEach-Object { Get-Process -Id $_.OwningProcess }`，就能直接看到占用该端口的进程名与进程 ID，方便你决定是关闭旧软件还是更换监听端口。

### 12. 了解完基础知识后，应该从哪款具体客户端开始上手？
如果你想看面向 Windows 11 的通用安装与防火墙指南，可以读 [Windows 11 客户端安装教程](/guides/windows/windows-11-client/)；如果准备直接上手主流桌面客户端，可以按偏好选择 [Clash Verge Rev 教程](/guides/windows/clash-verge-guide/)、[Mihomo Party 教程](/guides/windows/mihomo-party-guide/) 或 [v2rayN 教程](/guides/windows/v2rayn-guide/)，也可以返回 [Windows 教程总目录](/guides/windows/) 或 [客户端综合榜单](/rankings/) 浏览全站资料。
