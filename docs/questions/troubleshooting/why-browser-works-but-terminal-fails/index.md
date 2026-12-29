---
title: 为什么浏览器能上外网，但 Git、npm、Python 和 AI CLI 却超时？
description: 浏览器能正常访问海外网站，但终端里的 Git、npm、pip、curl 或 Claude Code 等 AI CLI 全部超时，是因为命令行工具默认不读取系统代理。本文详解 TUN 模式、环境变量配置与分工具代理设置。
primaryKeyword: 浏览器能代理但终端超时
categoryLabel: 问题库 · 稳定性与排障
updatedAt: 2026-12-29
schemaType: Article
---

# 为什么浏览器能上外网，但 Git、npm、Python 和 AI CLI 却超时？

## 直接答案

浏览器可以顺畅打开 Google 和 GitHub，但一到终端里执行 `git clone`、`npm install`、`pip install`、`curl` 或各类 AI CLI 工具（如 Claude Code、Codex、Gemini CLI）就卡住甚至报 `Connection timed out`，根本原因非常简单：**大多数代理客户端默认只开启了「系统代理（HTTP/HTTPS Proxy）」，而终端命令行工具默认不会主动读取系统的图形界面代理设置**，它们仍在尝试直连海外服务器。

最省心的全局解法是：**在代理客户端中开启 TUN 模式（虚拟网卡模式）**，让系统内核直接接管所有终端进程流量；如果你不方便开 TUN 模式，则需要**在当前终端会话中手动注入 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量**，或为 Git、npm 等工具单独写入代理配置。

## 问题背景与原因

桌面操作系统（Windows 与 macOS）里的网络请求大致分为两层：

1. **应用层系统代理（WinINet / macOS Network Preferences）**：Chrome、Edge、Safari 等浏览器启动后会主动向操作系统查询「当前有没有配置 HTTP/SOCKS 代理」，有的话就把请求转发到 `127.0.0.1` 的本地代理端口。
2. **命令行与开发运行时环境**：终端里的 `git`、`curl`、`node`、`python`、`go`、`docker` 以及基于 Node.js 或 Python 封装的 AI CLI 工具，设计上遵循 POSIX 惯例——优先读取进程环境变量 `HTTP_PROXY`、`HTTPS_PROXY`、`ALL_PROXY` 和 `NO_PROXY`，或者工具自己的配置文件（如 `~/.gitconfig`、`~/.npmrc`）。如果没有设置这些变量，它们就会绕过系统代理直接发起连接，从而在跨境网络环境下超时或被重置。

另外还有两个常见坑：

- **端口写错**：Clash Verge Rev / Mihomo 系列常见默认混合端口是 `7897` 或 `7890`，v2rayN 常见默认端口是 `10808` 或 `10809`。照抄网上的命令却没核对自己客户端的实际端口，会导致终端报 `Connection refused`。
- **SSH 协议走的是 22 端口**：`git clone git@github.com:...` 使用的是 SSH 协议，不受 `HTTP_PROXY` 环境变量控制，需要单独走 TUN 模式或在 `~/.ssh/config` 中配置代理转发。

## 详细分步解决方法

### 方法一：开启客户端的 TUN 模式（最推荐，一次解决所有 CLI）

开启 TUN 模式后，代理客户端会在操作系统中创建一张虚拟网卡，在系统路由表层面接管 TCP/UDP 流量。无论终端工具认不认环境变量，流量都会自动进入代理内核按规则分流。

- **Clash Verge Rev / Mihomo Party**：
  1. Windows 下先安装并启用 **服务模式（Service Mode）**，或以管理员身份运行客户端；macOS 下按提示输入管理员密码完成核心授权。
  2. 在主界面打开 **TUN 模式（虚拟网卡）** 开关。
  3. 确认 DNS 设置中的 `fake-ip` 或 `redir-host` 正常运行，重新打开终端测试 `curl -I https://www.google.com`。
- **v2rayN（Windows）**：在底部状态栏或设置中开启 **启用 Tun**（需管理员权限），并确认核心运行正常。

开启 TUN 后，不仅 Git、npm、pip、AI CLI 会直接通畅，连 Docker 拉镜像、Go/Rust 拉依赖和桌面端 IDE 插件通常也能一并解决。

### 方法二：在终端中临时设置环境变量（适合不开 TUN 的场景）

先打开你的代理客户端，确认本地监听的混合端口（下面示例以 `7897` 为例，请按自己客户端的实际端口替换）：

- **Windows PowerShell**：

```powershell
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
$env:ALL_PROXY="socks5://127.0.0.1:7897"
$env:NO_PROXY="localhost,127.0.0.1,::1"
```

- **Windows CMD（命令提示符）**：

```cmd
set HTTP_PROXY=http://127.0.0.1:7897
set HTTPS_PROXY=http://127.0.0.1:7897
set NO_PROXY=localhost,127.0.0.1
```

- **macOS / Linux（zsh / bash）**：

```bash
export http_proxy="http://127.0.0.1:7897"
export https_proxy="http://127.0.0.1:7897"
export all_proxy="socks5://127.0.0.1:7897"
export no_proxy="localhost,127.0.0.1,::1"
```

设置完后立刻用命令验证是否生效：

```bash
curl -I https://api.github.com
```

注意：这种方式只对**当前终端窗口**生效，关掉窗口就会失效。如果你希望快捷开关，可以在 `~/.zshrc` 或 PowerShell `$PROFILE` 里写一个 `proxy_on` / `proxy_off` 快捷函数，不要把固定端口永久写死在系统环境变量里，否则以后关闭代理软件会导致终端全部报错。

### 方法三：针对高频开发工具的专项配置

1. **Git（HTTPS 仓库）**：

```bash
# 仅针对 github.com 走代理，不影响国内代码托管平台
git config --global http.https://github.com.proxy http://127.0.0.1:7897

# 取消设置
git config --global --unset http.https://github.com.proxy
```

2. **Git（SSH 方式 `git@github.com`）**：如果不方便开 TUN，可以改为 HTTPS 克隆，或在 `~/.ssh/config` 中将 GitHub SSH 改为走 `443` 端口并配合 `ProxyCommand` 转发。
3. **Node.js / npm / pnpm 与 AI CLI**：现代 Node.js 的内置 `fetch` 和部分 AI CLI 工具（如 Claude Code、Gemini CLI）依赖 `HTTPS_PROXY` 环境变量，部分旧版 CLI 对 `socks5://` 支持不完善，建议优先设置 `http://127.0.0.1:你的端口` 格式，或者直接开启客户端的 TUN 模式。
4. **Python / pip / uv**：大多数 Python HTTP 库（`requests`、`httpx`、`urllib`）都会自动识别 `HTTP_PROXY` 和 `HTTPS_PROXY`。如果报 `Missing dependencies for SOCKS support`，说明你的环境变量里配了 `ALL_PROXY=socks5://...` 但环境缺少 `pysocks`，把 `ALL_PROXY` 改成 `http://` 或取消 `ALL_PROXY` 即可。
5. **Windows 下的 WSL2 终端**：在 Windows 宿主机开启代理后，WSL2 子系统默认无法直接访问宿主机的 `127.0.0.1`。如果使用新版 Windows 11 的 WSL2，可在用户目录的 `.wslconfig` 中开启 `networkingMode=mirrored`（镜像网络模式）与 `autoProxy=true`，重启 WSL 后子系统即可自动共享宿主机的网络与代理配置；若使用默认 NAT 模式，则需要在客户端开启「允许局域网连接」并把代理地址指向宿主机的虚拟网卡 IP。

### 方法四：用一条命令快速验证代理是否真正生效

配置完成后，不要只看是否报错，可以用带详细日志的请求确认流量确实经过了本地代理端口：

```bash
curl -vI https://api.github.com
```

观察输出开头的连接信息：如果看到 `Trying 127.0.0.1:7897...` 或 `Uses proxy env variable https_proxy`，说明终端已成功命中本地代理；如果依然直接连接目标域名的公网 IP 且卡在 `Trying ...` 直到超时，说明当前终端没有生效环境变量，或者被客户端的分流规则误判为了直连。

## 常见错误与安全注意事项

- **切忌把代理环境变量永久写入 Windows 系统全局环境变量**：一旦写死在系统设置里，哪天你没开代理软件，本地开发服务、`pip`、`npm` 甚至部分 IDE 内置进程都会因为连不上 `127.0.0.1:端口` 而大面积瘫痪。
- **注意 `NO_PROXY` 一定要排除本地地址**：如果漏掉 `localhost,127.0.0.1`，调用本地后端接口、本地数据库或 Ollama 本地模型时，请求会被错误地拐进代理软件里引发 502 报错。
- **使用 AI CLI 时注意节点地区合规性**：就算终端连上了代理，如果代理客户端的规则把 OpenAI、Anthropic 或 Google API 域名分流到了不支持地区的节点（如香港），终端依然会报 `403` 或地区不可用错误。请确认对应 AI 策略组指向日本、新加坡、美国或台湾等可用节点。
- **不要把代理端口直接暴露给公网**：除非局域网其他设备确实需要共享，否则不要随意勾选「允许局域网连接」并把端口映射到公网，避免被陌生设备滥用流量。

## 常见问题（FAQ）

### 为什么我设置了 `http_proxy`，在终端里 `ping google.com` 还是不通？

`ping` 使用的是 ICMP 协议，根本不走 HTTP 或 SOCKS5 代理。验证终端代理是否生效，应该用 `curl -I https://www.google.com` 或 `curl -I https://api.github.com`，不要用 `ping`。

### 为什么在 PowerShell 里执行 `export http_proxy=...` 提示找不到命令？

`export` 是 macOS 和 Linux（bash/zsh）的语法。在 Windows PowerShell 中设置环境变量必须使用 `$env:HTTPS_PROXY="http://127.0.0.1:7897"`，而在传统 CMD 中使用 `set HTTPS_PROXY=http://127.0.0.1:7897`。

### 代理客户端里怎么查看我自己的本地端口号？

在 Clash Verge Rev 或 Mihomo Party 左侧「设置」里查看「端口设置（Mixed Port）」；在 v2rayN 底部状态栏可以直接看到类似 `本地: mixed:10808` 的数字。填命令时务必以自己客户端显示的实际数字为准。

### 开启 TUN 模式后，还需要再手动配终端环境变量吗？

不需要，甚至建议把之前手动配的临时环境变量清掉，避免环境变量里的旧端口和 TUN 模式冲突。

### 为什么 Python 执行脚本时报错 `ValueError: Unknown scheme for proxy URL URL('socks://...')`？

这是因为环境里存在 `ALL_PROXY=socks://...`（常见于部分客户端自动写入的环境变量），而 `httpx` 或 `requests` 无法识别不带版本号的 `socks://` 协议头，或缺少 `socksio` 依赖。执行 `unset all_proxy ALL_PROXY`（PowerShell 用 `Remove-Item Env:ALL_PROXY`）并只保留 `http://` 代理即可解决。

### VS Code 或 Cursor 里的内置终端为什么不继承我刚改的代理？

环境变量只对修改后新打开的终端进程生效。如果你刚开启 TUN 模式或刚改完配置，建议在 VS Code / Cursor 里关闭旧终端面板，重新点击 `+` 号新建一个终端标签页再运行命令。

### 为什么终端配置了代理后，执行 `npm install` 或 `pip install` 报证书错误（SSL/TLS 错误）？

常见原因有两个：一是本地代理端口填成了纯 SOCKS5 端口却用了 `http://` 协议头，导致握手失败；二是开启了客户端或公司网络的 HTTPS 解密/中间人代理，而 Node.js 或 Python 运行时没有信任对应的根证书。优先核对客户端的混合端口与协议头，个人开发环境下不要对开发域名开启 HTTPS 解密。

## 相关文章推荐

- [应用与命令行无法走代理排查指南](/troubleshooting/network/app-connection-issues/)
- [Windows 系统代理设置完整教程](/guides/windows/system-proxy-guide/)
- [AI 工具访问与配置故障排查](/ai/troubleshooting/)
- [Claude 访问与使用完整指南](/ai/claude/)
- [ChatGPT 访问与网络配置指南](/ai/chatgpt/)
- [问题知识库中心](/questions/)
