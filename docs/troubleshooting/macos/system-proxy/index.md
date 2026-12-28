---
title: Mac 系统代理设置异常怎么办？Wi-Fi 代理残留与 scutil 诊断修复
description: 解决 Mac 关闭客户端后断网、Safari 与终端代理状态不一致、Wi-Fi 代理残留无法清除等问题。详解 scutil --proxy 与 networksetup 命令诊断修复、多网络位置排查及验证流程。
primaryKeyword: Mac 系统代理异常
categoryLabel: 故障排查 · macOS
updatedAt: 2026-12-28
schemaType: Article
---

# Mac 系统代理设置异常怎么办？Wi-Fi 代理残留与 scutil 诊断修复

在 macOS 上用久了代理客户端，十个人里有八个遇到过这种怪事：明明已经把代理软件退出了，Safari 和 Chrome 却突然全站打不开，提示“无法连接到代理服务器”；或者客户端里明明点了“开启系统代理”，浏览器却依然直连，完全不走分流。

这类问题通常不是软件坏了，而是 macOS 自身的系统网络配置里出现了代理残留、多网卡配置错位，或者客户端因为异常退出没来得及把代理开关复原。下面结合 macOS 图形界面和内置终端命令，带你一步步把系统代理彻底理顺。

## 系统代理异常的典型表现

如果你遇到下面任意一种情况，基本可以锁定是系统代理层面出了偏差：

1. **退出客户端后立刻断网**：浏览器打不开任何网站（连国内常见站点都打不开），但重新打开代理客户端反而又通了。这是最经典的“系统代理残留”，浏览器仍在傻傻地往一个已经关闭的本地端口发请求。
2. **微信、飞书能发消息，网页却全部转圈**：聊天软件和部分桌面应用不一定严格遵循系统 HTTP 代理，而浏览器高度依赖它，所以会出现一半通、一半断的割裂现象。
3. **App Store、iCloud 或系统更新一直转圈**：苹果自家系统组件对失效的 PAC 脚本或错误的 SOCKS 代理极其敏感，残留一条无效配置就会让系统更新卡死。
4. **切了网络或插拔扩展坞后代理失效**：在家里连 Wi-Fi 好好的，到公司插上有线网线就走不了代理，拔掉网线又好了。

如果你还不确定自己该用系统代理还是 TUN 增强模式，可以先看看 [macOS 客户端配置指南](/guides/macos/macos-client-guide/) 里关于两种接管方式的对比，再决定保留哪一种工作模式。

## 为什么 Mac 容易留下系统代理残留

macOS 的代理设置不是全局只有一份，而是绑定在每一个“网络服务（Network Service）”和“网络位置（Location）”上的。常见触发残留的场景包括：

- **强制退出或闪退**：通过 `Command + Option + Esc` 强杀客户端，或者系统死机重启，客户端没机会执行退出前的清理动作，写入系统的 `127.0.0.1:7890` 就永远留在了网卡设置里。
- **多个工具互相覆盖**：先后装过 Clash Verge、Surge、Stash、抓包工具（Charles、Proxyman）或浏览器脚本，A 软件写的配置被 B 软件改掉，退出时谁也没清干净。
- **休眠前切换了网络**：连着 Wi-Fi 时开了代理，合盖带到另一个地方换了手机热点或 USB-C 有线网卡，原本那个接口的开关状态被原封不动存了下来。

## 第一步：用 `scutil --proxy` 一眼看清当前状态

在动手改任何设置之前，先让 macOS 自己告诉你它现在到底认为代理是什么状态。打开“终端”，输入：

```bash
scutil --proxy
```

你会看到类似下面的一段字典输出（不同配置数值会不同）：

```text
<dictionary> {
  ExceptionsList : <array> {
    0 : 127.0.0.1
    1 : localhost
    2 : *.local
  }
  HTTPEnable : 1
  HTTPPort : 7890
  HTTPProxy : 127.0.0.1
  HTTPSEnable : 1
  HTTPSPort : 7890
  HTTPSProxy : 127.0.0.1
  ProxyAutoConfigEnable : 0
  SOCKSEnable : 1
  SOCKSPort : 7890
  SOCKSProxy : 127.0.0.1
}
```

看懂这几个关键字段，排查效率能翻倍：

- **`HTTPEnable` / `HTTPSEnable` / `SOCKSEnable`**：`1` 代表开启，`0` 代表关闭。如果你已经退出了代理客户端，这里却还是 `1`，那就是实打实的代理残留。
- **`HTTPProxy` 与 `HTTPPort`**：指向本地的代理地址和端口。核对一下这个端口是不是你当前客户端正在监听的端口。很多时候用户换了新客户端（比如从 `7890` 换成了 `6152`），结果系统里还指着旧端口。
- **`ProxyAutoConfigEnable` 与 `ProxyAutoConfigURLString`**：自动代理配置（PAC）。如果你曾经用过老式客户端或公司内网脚本，这里如果为 `1`，即使你关掉了 HTTP 和 SOCKS 代理，浏览器依然会去加载那个早已失效的 PAC 地址。
- **`ExceptionsList`**：绕过代理的例外名单。如果这里少了 `127.0.0.1` 和 `localhost`，本地开发服务（比如本地启动的网页预览）也会被送进代理导致报错。

## 第二步：用 `networksetup` 定位并清理具体网卡残留

`scutil --proxy` 看到的是当前生效的汇总结果，要精准修改，得用到 macOS 自带的 `networksetup` 命令。

### 1. 列出电脑上所有网络服务

```bash
networksetup -listallnetworkservices
```

终端会列出所有网络接口名称，例如：

- `Wi-Fi`
- `USB 10/100/1000 LAN`
- `Thunderbolt Bridge`
- `iPhone USB`

注意带星号 `*` 的行表示该服务当前被停用，忽略即可。记下你实际在用的服务名（名称带空格时在命令里必须用英文双引号括起来）。

### 2. 逐项查看该网卡的代理配置

以 `Wi-Fi` 为例，运行下面四条命令分别查看 HTTP、HTTPS、SOCKS 和 PAC 状态：

```bash
networksetup -getwebproxy "Wi-Fi"
networksetup -getsecurewebproxy "Wi-Fi"
networksetup -getsocksfirewallproxy "Wi-Fi"
networksetup -getautoproxyurl "Wi-Fi"
```

如果返回 `Enabled: Yes`，并且 `Server` 和 `Port` 指向一个已经关闭的本地端口，就需要手动把它们关掉。

### 3. 一键彻底关闭残留代理

执行以下四条命令（如果提示需要管理员授权，系统会弹窗或要求输入密码，也可以在每条命令前加 `sudo`）：

```bash
networksetup -setwebproxystate "Wi-Fi" off
networksetup -setsecurewebproxystate "Wi-Fi" off
networksetup -setsocksfirewallproxystate "Wi-Fi" off
networksetup -setautoproxystate "Wi-Fi" off
```

如果你平时还插着 USB-C 扩展坞上网，记得把 `"Wi-Fi"` 换成 `networksetup -listallnetworkservices` 里查到的有线网卡名字（比如 `"USB 10/100/1000 LAN"`）再执行一遍。

清理完立刻再跑一次 `scutil --proxy`。正常情况下，所有的 `Enable` 字段都应该变成 `0`，此时不开启任何代理软件，浏览器应该就能立刻恢复直连上网。

## 第三步：在系统设置图形界面中核对与修正

如果你更习惯用鼠标操作，或者想顺便检查“忽略列表”，可以走 macOS 的图形设置路径：

1. 打开 **系统设置 -> 网络**。
2. 点击当前正在使用的连接（如 **Wi-Fi**），再点右侧的 **详细信息...**。
3. 在左侧菜单中选择 **代理**。
4. 逐个检查右侧的开关：
   - **自动发现代理**：通常保持关闭。
   - **自动代理配置（PAC）**：如果不是公司内网强制要求，保持关闭。
   - **网页代理（HTTP）**、**安全网页代理（HTTPS）**、**SOCKS 代理**：在客户端关闭状态下，这三个开关必须全部处于关闭状态。
5. 点击右下角 **好** 保存更改。一定要点“好”，直接关窗口不会生效。

在同一个页面底部，还能看到 **忽略这些主机与域的代理设置**。如果你需要开启系统代理，同时又要访问本地开发服务、路由器后台或局域网 NAS，建议确认里面包含常见本地段：

```text
127.0.0.1, localhost, *.local, 192.168.0.0/16, 10.0.0.0/8, 172.16.0.0/12
```

## 第四步：排查“网络位置”与隐藏的环境变量冲突

很多人把 Wi-Fi 代理关干净了，重启一下软件或者换个终端窗口，发现代理依然不对劲。这时候要查两个最容易被忽略的角落。

### 检查 macOS 网络位置（Location）

在 **系统设置 -> 网络** 页面最下方，点击带三个点的圆圈按钮，看看 **位置** 菜单里是不是建了多个配置（比如“自动”“公司”“家里”）。每个位置都有自己独立的一套代理参数。如果之前在某个特定位置里残留了配置，切回“自动”或删掉废弃的位置可以省去很多反复折腾。

### 检查终端 Shell 与 Git 残留的代理变量

macOS 的“系统代理”和终端里的“环境变量代理”是两套独立机制。很多人在教程里复制过 `export http_proxy=...` 写进了 `~/.zshrc` 或 `~/.bash_profile`，后来换了客户端端口甚至停用了客户端，结果终端里跑 `brew`、`pip`、`npm` 或 `git clone` 依然死活报错。

在终端里运行下面两条命令排查：

```bash
env | grep -i proxy
git config --global --list | grep -i proxy
```

如果 `env` 输出了指向旧端口的 `http_proxy`、`https_proxy` 或 `all_proxy`，打开 `~/.zshrc` 检查有没有写死的 `export` 语句，删掉或注释后执行 `source ~/.zshrc` 重新加载。如果 `git` 输出了残留代理，用以下命令清掉：

```bash
git config --global --unset http.proxy
git config --global --unset https.proxy
```

## 系统代理模式与 TUN 模式怎么选才不打架

在 [Clash Verge macOS 使用指南](/guides/macos/clash-verge-macos/)、[Surge 配置指南](/guides/macos/surge-guide/) 和 [Stash 使用指南](/guides/macos/stash-guide/) 中，客户端通常同时提供“系统代理”和“TUN / 增强模式”两个开关。

- **只开系统代理**：轻量、不需要虚拟网卡权限，适合日常只用浏览器和少数支持系统代理的软件。缺点是终端命令、部分桌面客户端和游戏默认不走它。
- **开启 TUN 增强模式**：通过虚拟网卡接管全机流量，浏览器、终端、桌面应用通吃。此时一般可以关闭系统代理，减少端口转发层级和代理残留风险；如果你在少数软件里发现必须靠系统代理识别，才考虑两者同时开启，但要确保绕过列表配置完整。

另外，如果你装了抓包调试工具（如 Charles、Proxyman、Whistle），它们在启动时也会主动接管 macOS 系统代理。用完抓包工具务必正常退出，而不是直接强杀进程，否则同样会把系统代理卡死在抓包端口上。

## 修复后的三步验证流程

清理或重新配置完系统代理后，按下面顺序确认一遍，避免留隐患：

1. **退出客户端做基线测试**：彻底退出代理软件，终端运行 `scutil --proxy` 确认所有代理开关为 `0`，然后浏览器打开国内常用网站，确认直连流畅无报错。
2. **开启客户端并核对端口一致**：重新启动客户端并开启系统代理，运行 `scutil --proxy` 与 `lsof -nP -iTCP -sTCP:LISTEN`，确认 `scutil` 里写的 `HTTPPort`/`SOCKSPort` 和客户端实际监听的端口完全一致。
3. **测试浏览器与终端行为**：在浏览器无痕窗口验证分流是否生效；如果同时在用终端工具，用 `curl -I https://www.apple.com` 确认没有被残留的环境变量拦住。

## 常见问题解答（FAQ）

### 1. 明明在系统设置里把代理开关关了，过几秒它自己又弹回开启状态？

这说明后台有某个程序正在持续守护并重写系统代理配置。常见元凶是没彻底退出的代理客户端、后台运行的辅助进程（Helper）、抓包工具，或者企业电脑安装的管控配置描述文件。打开“活动监视器”搜索代理软件名称和 `clash`、`mihomo`、`surge`、`proxy` 等关键词，把残留进程结束掉；若是公司配发的 Mac，去 **系统设置 -> 通用 -> VPN 与设备管理** 看看有没有锁死代理的配置描述文件。

### 2. 关闭代理客户端后 Safari 断网，但 Chrome 还能上网是怎么回事？

大概率是 Chrome 里装了代理切换插件（例如 SwitchyOmega），并且插件当前选的是“直连”模式，它覆盖了 Chrome 对系统代理的读取；而 Safari 严格跟随 macOS 系统代理，所以直接撞上了残留的无效端口。用 `networksetup` 清掉系统代理残留，Safari 就会立刻恢复。

### 3. 开启系统代理时，macOS 频繁弹出“需要输入密码以修改网络配置”怎么办？

这是因为客户端没有安装或未启用授权辅助服务（Helper），每次开关系统代理都要临时向系统申请管理员权限。可以检查客户端设置里有没有“服务模式”或“安装辅助工具”选项，并在 **系统设置 -> 通用 -> 登录项与扩展** 中允许它在后台运行，授权一次之后切换开关就不会再反复弹窗。

### 4. `scutil --proxy` 里出现 `ProxyAutoConfigEnable : 1`，这是什么？

这代表系统启用了 PAC（自动代理配置）脚本。系统会去读取 `ProxyAutoConfigURLString` 指向的 `.pac` 文件来决定哪些域名走代理。如果那个本地或远程的 PAC 地址已经失效，浏览器和系统服务都会卡顿。除非公司内网明确要求，否则直接用 `networksetup -setautoproxystate "Wi-Fi" off` 关掉即可。

### 5. 为什么客户端开启了系统代理，但终端执行 `curl` 或 `git` 还是直连？

macOS 的系统代理设置只对调用了系统网络框架（CFNetwork/URLSession）的应用生效。大多数 Unix 命令行工具（`curl`、`wget`、`git`、`npm`、`pip`）默认不读 macOS 系统代理，只认环境变量 `http_proxy`/`https_proxy`/`all_proxy`。你可以按客户端提供的“复制终端代理命令”临时导出变量，或者直接开启 TUN 模式让系统底层接管所有流量。

### 6. 插上 USB-C 扩展坞有线网卡后，客户端的“系统代理”开关对有线网不生效？

部分客户端默认只修改当前活跃的主网络服务，或者在你插上网线前就已经写入了 Wi-Fi 的代理，插上网线后没有重新同步。先在客户端里把“系统代理”关掉再重新打开一次；如果还不行，用 `networksetup -listallnetworkservices` 确认有线网卡名称，检查它是不是被排在了 Wi-Fi 上面且代理状态未开启。

### 7. 修改了代理绕过列表（ExceptionsList），为什么本地 `localhost:3000` 还是走了代理？

先确认客户端开启系统代理时会不会自动覆盖你手动在系统设置里填的忽略列表。多数客户端每次开启系统代理，都会用自己设置里的“系统代理绕过域（Bypass）”覆盖 macOS 原有列表。因此不要只在系统设置里改，要去客户端自身的“系统代理设置 -> 忽略/绕过列表”里把 `localhost`、`127.0.0.1` 和内网段加进去。

### 8. 开启系统代理后，隔空投送（AirDrop）或接力功能变慢或失败？

AirDrop 和本地局域网发现依赖 `*.local` 域名和本地链路通信。如果代理忽略列表里漏掉了 `*.local` 或本地私有网段，或者错误开启了全局代理且没有绕过局域网，就可能干扰局域网服务发现。把 `*.local`、`<local>` 和 `169.254.0.0/16` 加入绕过列表通常就能恢复正常。

### 9. 用 `networksetup` 关闭代理时提示权限错误或找不到服务名？

有两个常见原因：一是网卡名称写错了（比如把 `Wi-Fi` 写成了 `WiFi` 漏了短横线，或者英文系统与中文系统下有线网卡名称不同），必须先跑 `networksetup -listallnetworkservices` 复制完全一致的名称并用双引号包住；二是系统锁住了网络偏好设置，在命令前加上 `sudo` 输入开机密码执行即可。

### 10. 既然系统代理容易残留，那是不是完全不该用系统代理？

不是。系统代理胜在轻量、对系统侵入小，而且不需要虚拟网卡扩展，也不容易和公司 VPN 或虚拟机网桥冲突。只要养成正常退出客户端（而不是强杀进程）的习惯，同时记住 `scutil --proxy` 和 `networksetup` 这两组检查命令，偶尔碰到残留一分钟就能清理干净。

### 11. 重置完系统代理后，还是有部分网页打不开怎么办？

如果 `scutil --proxy` 已经全部为 `0`，说明系统代理本身已经清干净了。此时继续打不开网页，通常是 DNS 缓存或手动残留的 DNS 服务器地址在作怪。可以去 **系统设置 -> 网络 -> Wi-Fi -> 详细信息 -> DNS** 清空异常条目，或者顺着 [macOS 故障排查专区](/troubleshooting/macos/) 继续排查本地路由与 DNS 问题。

---

**延伸阅读与关联排查**

- 想排查更全面的连接超时、时间同步与路由表问题，可以前往 [macOS 故障排查专区](/troubleshooting/macos/) 或 [故障排查中心](/troubleshooting/)。
- 需要对照具体客户端的系统代理配置位置，可参考 [Clash Verge macOS 使用指南](/guides/macos/clash-verge-macos/)、[Surge 配置指南](/guides/macos/surge-guide/) 或 [客户端汇总目录](/clients/)。
