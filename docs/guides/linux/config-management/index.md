---
title: Linux 网络配置文件与权限基础知识｜systemd、Capability、TUN 与环境变量
description: 面向 Linux 用户的网络客户端权限与配置管理基础教程，深入讲解目录与文件权限规范、Linux Capabilities（setcap）、systemd 服务加固、TUN 设备与策略路由检查，以及 Shell/sudo/系统级代理环境变量机制。
primaryKeyword: Linux 网络配置与权限
categoryLabel: 教程中心 · Linux
updatedAt: 2026-12-28
schemaType: Article
---

# Linux 网络配置文件与权限基础知识｜systemd、Capability、TUN 与环境变量

在 Linux 上折腾网络客户端，真正让人卡壳的往往不是协议参数填错了，而是各种“看不见的系统边界”：为什么改了配置文件服务启动报 `Permission denied`？为什么不想用 `root` 跑客户端，却开不了 TUN 虚拟网卡？为什么明明在终端里 `export` 了代理环境变量，`sudo` 一下或者放到定时任务里就完全不生效？

把这些基础设施概念理顺之后，不管你用 `sing-box`、`mihomo`、`Xray` 还是桌面 GUI 客户端，排障效率都会高出一大截。下面把 Linux 网络客户端最常打交道的四块底层机制——**配置文件目录与权限、Linux Capabilities、TUN 与路由表、代理环境变量作用域**——用实操命令逐一讲透。

---

## 一、配置文件目录规范与读写权限设计

代理客户端的配置文件里通常存着订阅链接、节点密码、UUID 或私钥，属于敏感凭据；同时它又要被后台服务进程稳定读取。乱放目录或随手给 `chmod 777` 是最常见的安全隐患。

### 1. 遵循 Linux 标准目录职责

| 存放内容 | 系统级服务推荐路径 | 当前用户级推荐路径 | 权限建议 |
|---|---|---|---|
| 主配置文件（`config.json` / `config.yaml`） | `/etc/<app>/` | `~/.config/<app>/` | 目录 `750`，文件 `640`（用户级 `700`/`600`） |
| 规则集、Geo 数据库、运行缓存（`cache.db`） | `/var/lib/<app>/` | `~/.local/share/<app>/` | 运行用户可读写（`750`） |
| 可执行二进制文件 | `/usr/local/bin/` 或 `/usr/bin/` | `~/.local/bin/` | `755`，属主 `root:root` |
| systemd 服务单元文件 | `/etc/systemd/system/` | `~/.config/systemd/user/` | `644` |

### 2. 为什么经常出现“手动跑正常，systemd 跑报权限错误”？

典型场景如下：

1. 管理员用 `sudo sing-box run ...` 在前台试跑了一次，内核在 `/var/lib/sing-box/` 里自动生成了 `cache.db`，此时这个文件的属主是 `root:root`。
2. 随后切回 `systemd` 服务，服务配置里写的是 `User=sing-box`。
3. `sing-box` 进程启动时试图写入 `cache.db`，立刻因为没有写权限而报错退出。

检查与修正这类问题只需两条命令：

```bash
# 查看目录与文件的真实属主和权限位
ls -la /etc/sing-box /var/lib/sing-box

# 统一修正配置文件与状态目录属主
sudo chown -R root:sing-box /etc/sing-box
sudo chmod 750 /etc/sing-box
sudo chmod 640 /etc/sing-box/config.json
sudo chown -R sing-box:sing-box /var/lib/sing-box
```

如果是用户级服务（`systemctl --user`），所有文件属主保持为当前登录用户即可，配置文件设为 `chmod 600`，避免同机其他账号读取。

---

## 二、不用 root 也能开 TUN：理解 Linux Capabilities

在 Linux 权限模型里，传统做法是“要么普通用户啥特权都没有，要么直接用 `root` 拿走全部权限”。直接用 `root` 运行联网客户端风险太大——一旦解析恶意流量或存在漏洞，攻击者就拿到了整机最高权限。

Linux 内核提供了 **Capabilities（细粒度能力机制）**，把 `root` 的超级权限拆成几十项独立能力，按需只给网络客户端最必要的几项：

| Capability 名称 | 作用说明 | 典型需求场景 |
|---|---|---|
| `CAP_NET_ADMIN` | 创建/配置 TUN 虚拟网卡、修改路由表与防火墙规则 | 开启 TUN 模式、透明代理 |
| `CAP_NET_BIND_SERVICE` | 允许绑定低于 `1024` 的特权端口（如 `53`、`80`、`443`） | 客户端内置 DNS 监听本机 53 端口 |
| `CAP_NET_RAW` | 允许使用原始套接字（ICMP Ping 等） | 部分需要发送原生 ICMP 探测的场景 |

### 两种正确的赋权方式

#### 方式 1：在 systemd 服务中声明（推荐，最安全）

当你通过 `systemd` 运行内核时，不需要修改磁盘上二进制文件的属性，直接在 `.service` 文件里声明能力边界即可：

```ini
[Service]
User=sing-box
Group=sing-box
CapabilityBoundingSet=CAP_NET_ADMIN CAP_NET_BIND_SERVICE
AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE
```

服务进程启动后，内核会自动把这两项能力赋予运行在 `sing-box` 普通用户下的进程，其他程序完全碰不到。

#### 方式 2：使用 `setcap` 给二进制文件直接赋权（适合桌面端非 systemd 启动）

如果你是在终端里手动以普通用户运行内核，或者使用桌面 GUI 客户端调用某个本地内核二进制，可以用 `setcap` 单独给该文件赋权：

```bash
# 授予网络管理与低位端口绑定能力
sudo setcap 'cap_net_admin,cap_net_bind_service=+ep' /usr/local/bin/sing-box

# 验证是否赋权成功
getcap /usr/local/bin/sing-box
```

预期输出类似：`/usr/local/bin/sing-box cap_net_bind_service,cap_net_admin=ep`。

> **重要提醒**：每当你覆盖升级或重新编译替换了 `/usr/local/bin/sing-box` 二进制文件，之前通过 `setcap` 写入的扩展属性（xattr）会随之消失，必须重新执行一次 `setcap` 命令。这也是很多人“升级内核后突然开不了 TUN”的常见原因。

如果遇到赋予能力后依然报权限受限，还要检查系统是否启用了 SELinux（Fedora/RHEL）或 AppArmor（Ubuntu/Debian），以及容器环境是否丢弃了 `NET_ADMIN` 能力，详见 [Linux 权限与依赖问题排查](/troubleshooting/linux/permission-dependency/)。

---

## 三、systemd 服务配置与实用管理技巧

在 Linux 上，不要用 `nohup ... &` 或 `screen` 长期挂着网络客户端——机器重启不会自启、进程崩溃不会拉起、日志散落一地。学会 `systemd` 的几项常用操作，后续维护会轻松很多。

### 1. 修改系统自带服务时用 drop-in 覆盖，不要直接改 `/usr/lib/systemd/system/`

如果客户端是通过 `apt`、`dnf` 或 `pacman` 安装的，它的默认 unit 文件通常在 `/usr/lib/systemd/system/`。直接编辑该文件，下次软件更新时修改会被包管理器覆盖掉。

正确做法是使用 `systemctl edit` 创建增量覆盖配置：

```bash
sudo systemctl edit sing-box
```

这会自动创建 `/etc/systemd/system/sing-box.service.d/override.conf`，你只需要在里面写需要改动或追加的项（例如调整 `RestartSec`、增加环境变量或补充 `ReadWritePaths`），然后重载即可：

```bash
sudo systemctl daemon-reload
sudo systemctl restart sing-box
```

### 2. 系统级服务与用户级服务的区别

- **系统级服务（`sudo systemctl ...`）**：开机无需登录桌面即启动，支持 `AmbientCapabilities` 开启 TUN，适合常驻后台的内核服务。
- **用户级服务（`systemctl --user ...`）**：随当前用户登录会话启动，配置文件放在 `~/.config/systemd/user/`，适合不需要 TUN 的本地代理端口或桌面辅助工具。注意默认情况下用户注销后用户级服务会被终止，如需保持常驻需要执行 `loginctl enable-linger $USER`。

### 3. 用 `journalctl` 精准筛查日志

```bash
# 按时间段查看最近 10 分钟日志
journalctl -u sing-box --since "10 minutes ago" --no-pager

# 只看警告和错误级别
journalctl -u sing-box -p warning..emerg --no-pager

# 查看完整 unit 生效配置（含所有 drop-in 覆盖）
systemctl cat sing-box
```

### 4. 为网络服务添加 systemd 沙盒加固

除了使用普通用户和 `AmbientCapabilities` 缩小权限之外，还可以在 `[Service]` 段加入几条低侵入的 systemd 沙盒指令，进一步限制客户端进程能触碰的系统范围：

```ini
[Service]
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
ReadWritePaths=/var/lib/sing-box
```

这几条指令的实际效果很明确：

- **`NoNewPrivileges=yes`**：禁止进程及其子进程通过 SUID 等方式再次提权。
- **`ProtectSystem=strict`**：将整个根文件系统挂载为只读，仅放行 `ReadWritePaths` 中声明的状态目录（如 `/var/lib/sing-box`）可写，确保服务即使异常也无法篡改系统配置。
- **`ProtectHome=yes`**：隐藏 `/home` 与 `/root`，防止后台网络服务接触个人文档与 SSH 私钥。
- **`PrivateTmp=yes`**：为服务分配隔离的临时目录，避免与其他进程争抢 `/tmp` 文件。

如果你的配置文件里启用了外部规则集自动下载并写入 `/var/lib/sing-box`，只要该目录已在 `ReadWritePaths` 中放行，这些加固项完全不会影响日常运行，但能显著收紧安全边界。

遇到启动失败时，优先结合 [Linux 服务启动失败排查](/troubleshooting/linux/startup-failed/) 与 [客户端日志阅读与分析指南](/guides/advanced/client-logs/) 交叉定位。

---

## 四、TUN 设备、内核参数与路由表检查

启用 TUN 模式时，客户端本质上做了三件事：打开 `/dev/net/tun` 字符设备、创建一块三层虚拟网卡并分配内网 IP、写入路由规则把流量引向这块网卡。

### 1. 确认宿主机具备 `/dev/net/tun` 设备

在精简虚拟机或容器里，有时根本没有加载 `tun` 内核模块：

```bash
ls -l /dev/net/tun
```

正常应显示字符设备权限 `crw-rw-rw- 1 root root 10, 200 /dev/net/tun`。如果提示文件不存在，先检查模块状态：`sudo modprobe tun`。在 Docker 容器中运行时，还需要通过 `--device /dev/net/tun --cap-add NET_ADMIN` 显式透传给容器。

### 2. 看懂 `ip route` 与 `ip rule`

开启 TUN 后如果发现断网、局域网连不上或流量没有按预期分流，用 `iproute2` 工具集直接看内核当前状态最靠谱：

```bash
# 查看虚拟网卡状态与分配的 IP
ip link show
ip addr show

# 查看主路由表
ip route show

# 查看策略路由规则（许多客户端使用 fwmark 和独立路由表）
ip rule show

# 测试访问某个目标 IP 实际会走哪块网卡和网关
ip route get 1.1.1.1
ip route get 192.168.1.1
```

`ip route get <目标IP>` 是极好用的诊断命令：输入家里路由器 IP（如 `192.168.1.1`），正常应该显示走物理网卡（如 `eth0` 或 `wlan0`）；输入公网测试 IP（如 `1.1.1.1`），在开启全局 TUN 时应该显示走 `tun` 虚拟网卡。如果两个结果反了，立刻就能确认是路由排除规则没写对。

### 3. 开启局域网透明转发时的内核开关

如果你打算把一台 Linux 机器当成局域网旁路网关，让同一网段的其他设备把网关指向这台 Linux，则必须开启 IPv4 转发，否则内核会直接丢弃非本机目标的数据包：

```bash
# 查看当前转发状态
sysctl net.ipv4.ip_forward

# 持久化开启（写入 /etc/sysctl.d/99-ip-forward.conf）
echo "net.ipv4.ip_forward = 1" | sudo tee /etc/sysctl.d/99-ip-forward.conf
sudo sysctl --system
```

仅本机上网使用 TUN 模式时，一般无需手动修改 `ip_forward`。

---

## 五、Linux 代理环境变量的生效范围与避坑指南

不开 TUN 模式时，Linux 命令行生态主要依靠一组约定俗成的环境变量来指定代理：`http_proxy`、`https_proxy`、`all_proxy`、`no_proxy`（以及它们的大写形式）。这里隐藏着好几个极易踩坑的细节。

### 1. 大小写兼容性问题

Linux 社区并没有把环境变量大小写完全统一：

- `curl` 和大多数现代工具同时识别小写与大写，但部分工具（如老版本 Python 库、某些 Go/Java 工具或 `wget`）只认其中一种。
- 最稳妥的写法是在需要时成对设置小写变量，或在脚本里同时导出大小写，避免个别命令漏网。

### 2. `no_proxy` 千万别漏写

不写 `no_proxy` 的典型后果是：本机服务互相调用 `127.0.0.1`、`localhost` 或内网 GitLab/Harbor 地址时，请求也被拐进了代理端口，不仅变慢，还可能触发本地回环报错。基础白名单建议至少包含：

```bash
export no_proxy="localhost,127.0.0.1,::1,.local,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16"
export NO_PROXY="$no_proxy"
```

### 3. 不同工具的作用域差异

| 工具 / 场景 | 是否读取当前 Shell 的 `export` | 推荐配置方式 |
|---|---|---|
| `curl` / `wget` / `git` / `pip` / `npm` | 是 | 在当前终端 `export` 或写进快捷函数按需开关 |
| `sudo apt` / `sudo dnf` | 默认否（`sudo` 会清空环境） | 使用 `sudo -E`，或给 `apt`/`dnf` 单独写配置 |
| `docker pull`（拉取镜像） | 否（由 `dockerd` 守护进程发起） | 通过 `sudo systemctl edit docker` 写入 `Environment="HTTPS_PROXY=..."` |
| `systemd` 托管的其他后台服务 | 否（不读取 `~/.bashrc`） | 在对应服务的 unit 文件或 drop-in 中添加 `Environment=` |

### 4. 用 Shell 函数按需开关代理（不污染默认环境）

不建议把写死的 `export http_proxy=...` 直接丢进 `~/.bashrc` 或 `~/.zshrc` 里永久生效——万一哪天你关掉了代理客户端，终端里所有联网命令都会报 `Connection refused`。更优雅的做法是在 `~/.bashrc` 或 `~/.zshrc` 里加一对快捷函数：

```bash
proxy_on() {
  export http_proxy="http://127.0.0.1:7890"
  export https_proxy="http://127.0.0.1:7890"
  export all_proxy="socks5h://127.0.0.1:7890"
  export HTTP_PROXY="$http_proxy"
  export HTTPS_PROXY="$https_proxy"
  export ALL_PROXY="$all_proxy"
  export no_proxy="localhost,127.0.0.1,::1,10.0.0.0/8,192.168.0.0/16"
  export NO_PROXY="$no_proxy"
  echo "Terminal proxy enabled (127.0.0.1:7890)"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY no_proxy NO_PROXY
  echo "Terminal proxy disabled"
}
```

需要时敲 `proxy_on`，验证用 `curl -I https://www.google.com/generate_204`，用完敲 `proxy_off`，干净利落。

---

## 六、常见问题（FAQ）

### 1. 给客户端二进制执行了 `setcap` 后，为什么系统更新后 TUN 又打不开了？

因为 `setcap` 把权限信息写在文件系统的扩展属性里，一旦通过包管理器或手动拷贝替换了新的二进制文件，新文件默认不带旧属性。系统级服务建议改用 systemd 的 `AmbientCapabilities`，这样升级二进制后无需重复赋权。

### 2. 配置文件放在 `/etc/sing-box/config.json`，为什么普通用户直接 `cat` 看不到？

这是正常的权限保护结果。配置文件里包含节点密码与订阅信息，按照最小权限原则设为 `root:sing-box` 且权限 `640`，只有 `root` 和 `sing-box` 组成员能读，普通本地账号无法直接查看。需要编辑时使用 `sudoedit /etc/sing-box/config.json` 即可。

### 3. `curl --proxy socks5://` 和 `socks5h://` 到底有什么区别？

`socks5://` 会在本机先做 DNS 解析，然后把解析出来的 IP 发给代理；如果本地 DNS 被污染，连接就会失败。`socks5h://` 会把原始域名直接交给代理端解析，能有效避免本地 DNS 污染，日常测试强烈建议统一使用 `socks5h://`。

### 4. 在 `~/.bashrc` 里配置了代理环境变量，为什么桌面点击图标启动的 IDE 还是不走代理？

图形桌面会话启动器通常不会加载交互式非登录 Shell 的 `~/.bashrc`，因此从桌面菜单点开的程序看不到里面的 `export`。要么在 IDE 自身的网络设置里填写代理端口，要么直接开启客户端的 TUN 模式接管整机流量。

### 5. `docker pull` 总是超时，即使已经在当前终端运行了 `proxy_on`？

拉取镜像的实际网络请求是由后台 `dockerd` 守护进程发出的，而不是前台的 `docker` 客户端命令。需要执行 `sudo systemctl edit docker`，在 `[Service]` 下添加 `Environment="HTTP_PROXY=http://127.0.0.1:7890"` 与 `HTTPS_PROXY`、`NO_PROXY`，再重启 `docker` 服务。

### 6. 在 Docker 容器里运行 sing-box 时为什么无法创建 TUN 网卡？

容器默认隔离了设备节点并剥离了网络管理权限。启动容器时必须显式挂载 `/dev/net/tun` 设备并授予 `NET_ADMIN` 能力（`--device /dev/net/tun --cap-add NET_ADMIN`），同时确保宿主机内核已经加载 `tun` 模块。

### 7. 怎么检查当前有哪些进程正在监听代理端口？

使用 `ss -tulnp`（加 `sudo` 可以看到非当前用户进程的 PID 和程序名）。相比已经逐渐被淘汰的 `netstat`，`ss` 属于现代 Linux 默认预装的 `iproute2` 套件，输出更快更准确。

### 8. 开启 TUN 后，使用 `ip route show` 看不见默认路由变化，但流量确实走了 TUN，为什么？

现代内核客户端常采用 **策略路由（Policy Routing）** 而不是粗暴覆盖主路由表的 `default` 记录：它们先通过 `ip rule` 匹配未打标记（`fwmark`）的数据包，再导向一张独立的路由表。用 `ip rule show` 和 `ip route show table all` 就能看到完整路径。

### 9. 修改 systemd 服务文件后直接 `systemctl restart`，为什么新加的配置没生效？

修改任何 `.service` 文件或 drop-in 覆盖文件后，必须先执行 `sudo systemctl daemon-reload` 让 systemd 重新解析磁盘上的单元定义，之后再 `restart` 才会按新参数启动。

### 10. 开启代理环境变量后，本机运行的 `localhost` 开发服务突然报 502 错误怎么办？

这是因为 `no_proxy` 没有包含 `localhost` 和 `127.0.0.1`，导致访问本地开发端口的请求被送去了代理客户端。把 `localhost,127.0.0.1,::1` 加入 `no_proxy` 和 `NO_PROXY` 后立刻恢复正常。

### 11. 使用 `sudoedit` 和 `sudo vim` 编辑配置文件有什么区别？

`sudoedit` 会先用当前普通用户的编辑器配置打开临时副本，保存后再由特权进程安全写回目标文件，既保留了你的个人编辑器习惯，又避免了以 `root` 身份直接运行复杂编辑器插件带来的安全风险，是修改 `/etc/` 下配置文件的更规范方式。

---

## 延伸阅读

- [Linux 网络客户端选择与安装指南](/guides/linux/linux-client-guide/)
- [Linux 下的 sing-box 基础使用教程](/guides/linux/sing-box-guide/)
- [Linux 权限与依赖问题排查](/troubleshooting/linux/permission-dependency/)
- [Linux 服务启动失败排查](/troubleshooting/linux/startup-failed/)
- [DNS 解析异常与排查指南](/troubleshooting/network/dns-issues/)
