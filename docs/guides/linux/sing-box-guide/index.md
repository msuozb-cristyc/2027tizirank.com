---
title: Linux 下的 sing-box 基础使用教程：安装、JSON 配置结构与守护进程运行
description: 从零上手 Linux 平台 sing-box 的实用教程，涵盖官方仓库与二进制安装、核心 JSON 配置模块拆解、入站/出站/路由/DNS 最小可用模板、systemd 守护进程托管与 journalctl 排障方法。
primaryKeyword: Linux sing-box 教程
categoryLabel: 教程中心 · Linux
updatedAt: 2026-12-28
schemaType: Article
---

# Linux 下的 sing-box 基础使用教程：安装、JSON 配置结构与守护进程运行

在 Linux 环境下运行代理内核，很多人过去习惯把不同协议拆给好几个独立工具，维护起来既分散又容易端口冲突。**sing-box** 用单一静态编译二进制把主流入站、出站协议、路由规则集、内置 DNS 和 TUN 虚拟网卡统一到一套 JSON 配置规范里，资源占用克制，非常契合 Linux 桌面、开发机、软路由和云主机场景。

这篇教程面向第一次在 Linux 上部署 `sing-box` 的用户，按“安装验证 → 读懂 JSON 结构 → 编写最小可用配置 → 交给 systemd 守护运行 → 日常检查与排障”的顺序一步步落地。如果你还在比较不同 Linux 客户端形态，可以先浏览 [Linux 网络客户端选择与安装指南](/guides/linux/linux-client-guide/)。

---

## 一、在 Linux 上安装 sing-box 的三种正规方式

不要去第三方网盘下载来路不明的打包脚本，优先通过发行版官方仓库、sing-box 官方软件源或 GitHub Releases 获取。

### 方式 1：使用发行版包管理器安装（最省心）

- **Arch Linux / Manjaro**：官方 `extra` 仓库已收录，直接安装即可同时获得预置的 `systemd` 服务文件：

```bash
sudo pacman -S sing-box
```

- **Debian / Ubuntu / Fedora**：可以参考 `sing-box` 官方文档添加官方 APT/RPM 仓库，之后用 `sudo apt install sing-box` 或 `sudo dnf install sing-box` 安装。通过包管理器安装的好处是目录规范（`/etc/sing-box/`、`/usr/lib/systemd/system/sing-box.service`）会自动建好，后续升级只需走系统常规更新流程。

### 方式 2：从 GitHub Releases 手动安装静态二进制

如果目标机器是精简版 Linux、定制 ARM 设备，或者你想手动控制升级节奏，直接下载官方静态二进制最干净：

1. 查看系统架构：`uname -m`（`x86_64` 选 `linux-amd64`，`aarch64` 选 `linux-arm64`）。
2. 从 `SagerNet/sing-box` 的 GitHub Releases（或通过 [客户端中心](/clients/) 跳转）下载对应架构的 `.tar.gz` 压缩包，同时核对官方提供的校验和。
3. 解压并将二进制复制到 `/usr/local/bin/`：

```bash
tar -xzf sing-box-*-linux-amd64.tar.gz
sudo install -Dm755 sing-box-*/sing-box /usr/local/bin/sing-box
sudo mkdir -p /etc/sing-box /var/lib/sing-box
```

4. 验证安装是否成功：

```bash
sing-box version
```

正常输出会显示当前内核版本、Go 工具链信息以及编译时启用的特性标签（例如 `with_gvisor`、`with_quic`、`with_utls`、`with_clash_api` 等）。如果需要开启 TUN 模式或 Reality 协议，确认编译标签里包含对应模块。

---

## 二、读懂 sing-box 的核心 JSON 配置结构

很多新手看到几百行的 `config.json` 会发怵，其实 `sing-box` 的顶层结构非常规整，核心就五个顶级字段，外加一个可选的 `experimental` 扩展段：

| 顶层字段 | 职责说明 | 常见内容 |
|---|---|---|
| `log` | 控制日志级别与输出位置 | `level`（`info` / `warn` / `debug`）、`timestamp` |
| `dns` | 定义内置 DNS 服务器与域名解析分流 | 远程 DoH/DoT、国内直连 DNS、域名解析规则 |
| `inbounds` | 定义客户端如何接收本机或局域网流量 | `mixed`（HTTP+SOCKS5 混合端口）、`tun`（虚拟网卡） |
| `outbounds` | 定义流量从哪里出去 | 代理节点、`selector` 策略组、`direct` 直连 |
| `route` | 决定哪类流量走哪个出站 | 嗅探、私有网段直连、`.srs` 规则集、`final` 兜底 |
| `experimental` | 可选的扩展与缓存能力 | `cache_file`（规则集与选择状态缓存）、`clash_api`（Web 面板接口） |

记住数据流向就很容易理解整个文件：

1. 本机应用把请求发给 **`inbounds`**（本地混合端口或 TUN 网卡）。
2. 如果需要解析域名，请求进入 **`dns`** 模块按规则分流解析。
3. **`route`** 根据域名、IP、协议、规则集决定目标去向。
4. 流量从命中的 **`outbounds`**（代理节点或 `direct`）发往外部网络。

---

## 三、编写一份最小可用的 Linux 客户端配置

在真正上复杂的多策略组分流之前，强烈建议先跑通一份“本地 `mixed` 混合端口 + 单节点/直连分流”的最小配置。这样一旦出问题，排障范围非常小。

创建 `/etc/sing-box/config.json`（下面以结构演示为主，实际部署时请替换为你的真实节点参数，并按你安装的 `sing-box` 版本用 `sing-box check` 校验字段）：

```json
{
  "log": {
    "level": "info",
    "timestamp": true
  },
  "dns": {
    "servers": [
      {
        "tag": "dns_remote",
        "address": "https://1.1.1.1/dns-query",
        "detour": "proxy"
      },
      {
        "tag": "dns_direct",
        "address": "223.5.5.5",
        "detour": "direct"
      }
    ],
    "rules": [
      {
        "rule_set": "geosite-cn",
        "server": "dns_direct"
      }
    ],
    "final": "dns_remote"
  },
  "inbounds": [
    {
      "type": "mixed",
      "tag": "mixed-in",
      "listen": "127.0.0.1",
      "listen_port": 7890
    }
  ],
  "outbounds": [
    {
      "type": "vless",
      "tag": "proxy",
      "server": "your-server.example.com",
      "server_port": 443,
      "uuid": "00000000-0000-0000-0000-000000000000",
      "tls": {
        "enabled": true,
        "server_name": "your-server.example.com"
      }
    },
    {
      "type": "direct",
      "tag": "direct"
    }
  ],
  "route": {
    "auto_detect_interface": true,
    "rules": [
      {
        "action": "sniff"
      },
      {
        "protocol": "dns",
        "action": "hijack-dns"
      },
      {
        "ip_is_private": true,
        "outbound": "direct"
      },
      {
        "rule_set": ["geosite-cn", "geoip-cn"],
        "outbound": "direct"
      }
    ],
    "rule_set": [
      {
        "tag": "geosite-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite-cn.srs",
        "download_detour": "proxy"
      },
      {
        "tag": "geoip-cn",
        "type": "remote",
        "format": "binary",
        "url": "https://raw.githubusercontent.com/SagerNet/sing-geoip/rule-set/geoip-cn.srs",
        "download_detour": "proxy"
      }
    ],
    "final": "proxy"
  },
  "experimental": {
    "cache_file": {
      "enabled": true,
      "path": "/var/lib/sing-box/cache.db"
    }
  }
}
```

### 写完配置后的两个必做检查

1. **格式与语法校验**：每次修改完配置，不要直接重启服务，先跑官方自带校验命令：

```bash
sing-box check -c /etc/sing-box/config.json
```

没有任何报错输出（退出码为 `0`）说明语法与当前内核版本完全兼容。还可以顺手用 `sing-box format -c /etc/sing-box/config.json` 检查缩进排版。

2. **前台试跑验证**：先在终端前台临时启动一次，直接肉眼观察启动日志和规则集下载情况：

```bash
sing-box run -c /etc/sing-box/config.json
```

另开一个终端窗口测试本地混合端口：

```bash
curl -I --proxy http://127.0.0.1:7890 https://www.google.com/generate_204
curl -I --proxy socks5h://127.0.0.1:7890 https://www.google.com/generate_204
```

确认返回 `204` 后，按 `Ctrl+C` 停止前台进程，再进入下一节的策略组与守护进程部署。

---

## 四、进阶配置：策略组（selector / urltest）与远程 Web 面板

日常使用中，你通常会有多条线路备用。在 `sing-box` 的 `outbounds` 里，可以通过组合 `selector`（手动选择组）和 `urltest`（自动测速选优组）实现灵活切换，无需每次改完配置文件再重启服务。

### 1. 组合策略组的基本思路

- **`selector`**：作为主出站（例如 `tag: "proxy"`），它的 `outbounds` 数组里列出所有可用节点标签，再额外放一个 `auto` 自动组标签。你既可以手动指定某条固定线路，也可以切到 `auto` 让内核自己挑选响应稳定的节点。
- **`urltest`**：定期向指定 204 接口发起真实连接检测，根据容忍区间（`tolerance`）自动切换当前最优节点，避免频繁抖动导致长连接反复断开。
- **持久化记忆**：只要在 `experimental.cache_file` 中启用了 `cache.db`（并开启 `store_rdrc` 或默认状态存储），你在面板里手动切换过的节点选择会在服务重启后自动保留，不会每次重启都重置回第一个节点。

### 2. 安全启用 Clash API 控制面板

在无头 Linux 服务器或极简桌面环境下，开启 `experimental.clash_api` 后即可配合任意兼容的浏览器前端（如 Metacubexd、Zashboard）实时查看连接列表、流量统计、规则命中详情并一键切换节点：

```json
"experimental": {
  "cache_file": {
    "enabled": true,
    "path": "/var/lib/sing-box/cache.db"
  },
  "clash_api": {
    "external_controller": "127.0.0.1:9090",
    "secret": "请替换为高强度随机密钥"
  }
}
```

安全边界务必守住两条：

1. **只监听 `127.0.0.1`**：永远不要在暴露于公网的机器上把 `external_controller` 写成 `0.0.0.0:9090`，也不要留空 `secret`。
2. **远程管理走 SSH 端口转发**：当 `sing-box` 跑在远端开发机或云主机上时，在本地电脑执行 `ssh -N -L 9090:127.0.0.1:9090 user@remote-host`，随后在本地浏览器访问控制面板并填入 `http://127.0.0.1:9090` 与 `secret` 即可安全管理，全程加密且无需开放任何公网防火墙端口。

### 3. 拆分多文件配置目录的维护习惯

当节点和自定义规则越来越多时，把几千行 JSON 全部塞进单个 `config.json` 极易改错括号。利用 `sing-box` 的 `-C /etc/sing-box/` 目录加载特性，可以把配置按职责拆成几个小文件：

- `00-log-dns.json`：日志级别、内置 DNS 服务器与解析分流规则。
- `10-inbounds.json`：本机 `mixed` 端口或 `tun` 入站定义（不同机器只改这一个文件）。
- `20-outbounds.json`：节点与策略组列表（由订阅更新脚本单独刷新，不碰其他文件）。
- `30-route.json`：公司内网直连特例、`.srs` 规则集引用与最终兜底路由。
- `40-experimental.json`：缓存路径与本地控制接口。

每次更新完任意子文件后，运行 `sing-box check -C /etc/sing-box/` 即可对合并后的完整配置做语法与引用完整性检查，确认无误再重启服务，长期维护体验比单文件舒适得多。

---

## 五、在 Linux 上启用 TUN 入站

如果你希望整机应用（包括终端命令和不支持代理设置的程序）自动走 `sing-box`，可以在 `inbounds` 数组里加入 `tun` 入站：

```json
{
  "type": "tun",
  "tag": "tun-in",
  "interface_name": "singbox_tun",
  "address": ["172.19.0.1/30"],
  "auto_route": true,
  "strict_route": true,
  "stack": "mixed"
}
```

在 Linux 上开 TUN 时有三条必须留意的边界：

- **确保 `route.auto_detect_interface` 为 `true`**：这样 `sing-box` 才能自动识别默认物理出口网卡，避免出站流量自己打进 `singbox_tun` 形成死循环。
- **权限要求**：创建虚拟网卡和修改系统路由需要 `CAP_NET_ADMIN` 权限（在 systemd unit 中可通过 `AmbientCapabilities` 精细授予，不必盲目全权跑在 root 下）。权限模型细节可参考 [Linux 网络配置文件与权限基础知识](/guides/linux/config-management/)。
- **远程服务器慎用 `strict_route: true`**：在通过 SSH 远程管理的云主机上，直接开启全局 `auto_route` 可能导致 SSH 回程流量被路由进 TUN 从而失联；远程服务器建议优先使用 `mixed` 端口，或提前在 `route_exclude_address` 中放行管理网段。

---

## 六、使用 systemd 将 sing-box 作为守护进程运行

前台运行只能用于测试，日常使用必须交给 `systemd` 托管，实现开机自启、崩溃自动拉起、配置热校验和结构化日志记录。

### 1. 创建专用低权限运行用户与目录权限

如果通过手动二进制安装，建议建一个无登录权限的系统用户 `sing-box` 来运行服务：

```bash
sudo useradd --system --no-create-home --shell /usr/sbin/nologin sing-box
sudo chown -R root:sing-box /etc/sing-box
sudo chmod 750 /etc/sing-box
sudo chmod 640 /etc/sing-box/config.json
sudo chown -R sing-box:sing-box /var/lib/sing-box
```

这样既能保证 `sing-box` 进程读取配置和写入缓存数据库，又能防止本机其他普通用户偷看配置文件里的节点密码或 UUID。

### 2. 编写 systemd 服务单元文件

创建 `/etc/systemd/system/sing-box.service`：

```ini
[Unit]
Description=sing-box service
Documentation=https://sing-box.sagernet.org
After=network.target nss-lookup.target network-online.target

[Service]
User=sing-box
Group=sing-box
CapabilityBoundingSet=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_SYS_PTRACE CAP_DAC_READ_SEARCH
AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE CAP_SYS_PTRACE CAP_DAC_READ_SEARCH
ExecStartPre=/usr/local/bin/sing-box check -c /etc/sing-box/config.json
ExecStart=/usr/local/bin/sing-box -D /var/lib/sing-box -C /etc/sing-box run
ExecReload=/bin/kill -HUP $MAINPID
Restart=on-failure
RestartSec=5s
LimitNOFILE=infinity

[Install]
WantedBy=multi-user.target
```

这里有几个实用细节：

- **`ExecStartPre`**：每次启动前自动执行配置语法检查，避免改错一行 JSON 把服务彻底打挂却不知道错在哪。
- **`-D /var/lib/sing-box -C /etc/sing-box`**：`-D` 指定工作目录（存放 `cache.db` 等持久化缓存），`-C` 指定配置目录（可支持把大配置拆成多个 `.json` 文件由 `sing-box` 自动合并加载）。
- **`AmbientCapabilities`**：让非 root 用户 `sing-box` 依然能够创建 TUN 网卡和绑定低位端口，兼顾安全与功能。

### 3. 启动、重载与日志观测命令

```bash
# 重新加载 systemd 单元定义
sudo systemctl daemon-reload

# 启用开机自启并立即启动
sudo systemctl enable --now sing-box

# 查看当前状态
systemctl status sing-box --no-pager

# 实时跟踪日志输出
journalctl -u sing-box -f

# 查看最近一次启动以来的错误日志
journalctl -u sing-box -b -p err --no-pager
```

修改配置后，先跑一次 `sing-box check -C /etc/sing-box`，确认无误再执行 `sudo systemctl restart sing-box` 生效。

---

## 七、常见排障命令与思路汇总

当 `sing-box` 启动失败或连通异常时，按以下顺序排查最省时间：

1. **服务根本没起来**：运行 `journalctl -u sing-box -n 50 --no-pager`。最常见原因是 JSON 语法缺少逗号、使用了新版本已移除的废弃字段，或 `/var/lib/sing-box` 目录属主权限不对导致 `cache.db` 无法写入。详细启动排障可看 [Linux 服务启动失败排查](/troubleshooting/linux/startup-failed/)。
2. **服务在跑，但端口连不上**：运行 `ss -tulnp | grep sing-box` 确认监听地址是 `127.0.0.1` 还是 `0.0.0.0`，检查本机防火墙（`ufw` / `firewalld` / `nftables`）是否拦截了局域网访问。
3. **规则集拉取卡死**：确认 `rule_set` 里的 `download_detour` 指向了实际可用的出站；如果代理节点本身需要域名解析才能连上，确保 `dns` 里针对节点服务器域名走了直连 DNS，避免“先有鸡还是先有蛋”的死锁。
4. **开启 TUN 后网速异常或部分协议不通**：用 `ip route show` 检查路由表是否冲突，结合 [TCP 与 UDP 转发原理指南](/guides/advanced/tcp-udp-guide/) 和 [DNS 解析异常与排查指南](/troubleshooting/network/dns-issues/) 核对 DNS 与 UDP 策略。

---

## 八、常见问题（FAQ）

### 1. 为什么在 Linux 上跑 `sing-box check` 报 `unknown field` 或废弃警告？

`sing-box` 上游迭代较快，不同大版本之间会逐步移除旧版配置字段（例如早期 `geoip/geosite` 写法被 `rule_set` 替代，部分旧版入站嗅探字段迁移到 `route.rules` 的 `action: "sniff"`）。请先运行 `sing-box version` 确认当前内核版本，再对照官方对应版本的迁移说明调整 JSON。

### 2. 可以把配置文件拆成多个 JSON 文件管理吗？

可以。使用 `sing-box run -C /etc/sing-box/`（大写 `-C` 指向目录而不是单个文件）时，`sing-box` 会按文件名字典序自动合并该目录下所有 `.json` 文件。你可以把 `01-inbounds.json`、`02-outbounds.json`、`03-route.json` 分开维护，更新节点时完全不用碰路由规则。

### 3. 为什么 systemd 日志里一直报 `permission denied` 无法打开 `cache.db`？

检查 `sing-box.service` 中指定的运行用户（例如 `User=sing-box`）对 `/var/lib/sing-box` 目录是否拥有读写权限。如果之前用 `root` 身份手动试跑过一次，生成的 `cache.db` 属主会变成 `root:root`，导致后续普通用户服务无法写入。执行 `sudo chown -R sing-box:sing-box /var/lib/sing-box` 即可解决。

### 4. 如何用远程订阅自动更新 Linux 上的 sing-box 配置？

`sing-box` 内核本身不包含订阅下载器。在 Linux 上常见做法是写一个简短的 Shell 脚本配合 `systemd timer`：先用 `curl` 把远程 JSON 下载到临时文件，再调用 `sing-box check -c /tmp/new-config.json` 校验，**校验通过后才覆盖 `/etc/sing-box/config.json` 并重启服务**，避免远程返回错误页面把线上可用配置冲毁。

### 5. 只开 `mixed` 本地端口时，还需要授予 `CAP_NET_ADMIN` 吗？

不需要。如果你只监听 `127.0.0.1:7890` 这类大于 1024 的非特权端口且不开启 TUN 模式，普通用户无需任何额外 Capability 就能正常运行 `sing-box`。权限最小化是 Linux 运维的好习惯。

### 6. 怎么在 Linux 上查看 sing-box 实时匹配了哪条路由规则？

把 `config.json` 里的 `log.level` 临时改为 `debug`，重启服务后执行 `journalctl -u sing-box -f`，同时用 `curl` 发起一次请求。日志会逐行打印连接进入的入站标签、嗅探到的域名、命中的路由规则以及最终转发的出站标签。排查完记得改回 `info` 或 `warn` 避免日志膨胀。

### 7. 开启 `clash_api` 面板后，需要注意什么安全问题？

在 `experimental.clash_api` 中，务必将 `external_controller` 设为 `127.0.0.1:9090` 并配置强随机 `secret` 密钥。千万不要在公网服务器上把 `external_controller` 写成 `0.0.0.0:9090` 且不设密码，否则任何人都能通过接口读取你的节点配置或篡改路由。

### 8. 为什么开启 TUN 后，Linux 桌面系统的 `systemd-resolved` 偶尔解析失败？

当系统本身启用了 `systemd-resolved`（监听 `127.0.0.53:53`）且 `sing-box` 同时接管了 TUN 流量时，如果 `route` 没有正确劫持 DNS 请求（`protocol: "dns"` → `hijack-dns`），或者 `dns_direct` 配置不当导致回环，就会解析超时。确保 DNS 劫持规则排在路由最前面，并给直连 DNS 指定明确的公网或网关 IP。

### 9. 节点服务器本身写的是域名，启动 sing-box 时为什么报解析失败？

当 `outbounds` 里的 `server` 是域名而不是 IP 时，`sing-box` 必须先解析这个域名才能建立代理连接。如果你的默认 DNS 被设成了走 `proxy` 出站的远程 DNS，就会陷入死循环。解决办法是在 `dns.servers` 中为 `dns_direct` 明确设置 `detour: "direct"`，并在 `route` 中设置 `default_domain_resolver`（或在出站节点上指定 `domain_resolver`）使用直连 DNS。

### 10. 同一台 Linux 机器上可以把 Android 手机（SFA）用的 JSON 直接拿来跑吗？

核心的 `outbounds`、`route` 和 `dns` 几乎可以直接复用，只需要调整 `inbounds` 和文件路径。例如把 SFA 里省略的 `interface_name` 与 Linux 路径（如 `/var/lib/sing-box/cache.db`）补齐，并去掉 Android 专属的包名过滤字段（`include_package` / `exclude_package`），然后跑一遍 `sing-box check` 即可。

### 11. 如何彻底卸载手动安装的 sing-box？

按相反顺序清理即可：先执行 `sudo systemctl disable --now sing-box`，再删除 `/etc/systemd/system/sing-box.service` 并运行 `sudo systemctl daemon-reload`，最后按需移除 `/usr/local/bin/sing-box`、`/etc/sing-box`、`/var/lib/sing-box` 和系统用户 `sing-box`。

---

## 延伸阅读

- [Linux 网络客户端选择与安装指南](/guides/linux/linux-client-guide/)
- [Linux 网络配置文件与权限基础知识](/guides/linux/config-management/)
- [Android 上的 sing-box（SFA）使用指南](/guides/android/sing-box-guide/)
- [Linux 服务启动失败排查](/troubleshooting/linux/startup-failed/)
- [客户端日志阅读与分析指南](/guides/advanced/client-logs/)
