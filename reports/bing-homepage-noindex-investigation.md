# Bing 首页「允许索引：否」排查与验证报告

- **排查目标**：`https://2027tizirank.com/`
- **排查时间**：`2026-12-29 15:38 (+08:00)`
- **Bing 异常快照时间**：`2026-12-28 19:15`（允许抓取：是｜页面获取：成功｜允许索引：否｜规范 URL：`--`）

---

## 一、8 项核心问题直接结论

| # | 问题 | 实测结论 |
|---|---|---|
| 1 | **是否发现 `noindex`？** | **否**。全站源码、生产构建 `docs/.vitepress/dist/index.html`、正式线上 Chrome/Bingbot 响应中均 **0 处 `noindex`**。 |
| 2 | **如果有，具体在哪个文件？** | 无任何文件存在 `noindex`。唯一 robots 配置在 `docs/.vitepress/config.ts:60`，明确输出 `index, follow, max-image-preview:large`。 |
| 3 | **是否存在 `X-Robots-Tag`？** | **否**。`docs/public/_headers` 未配置 `X-Robots-Tag`；正式线上 4 个地址及 Bingbot UA 响应头均无 `X-Robots-Tag`。 |
| 4 | **Canonical 为什么没有显示（`--`）？** | 线上 HTML 已正确输出单条 `<link rel="canonical" href="https://2027tizirank.com/">`。Bing 显示 `--` 的原因有三：① 昨天 19:15 属于新域上线后首次发现抓取（18:52 首次建站推送），Bing 尚未完成整站规范化聚类；② `https://www.2027tizirank.com/` 当前仍返回 `200 OK`（未在 Cloudflare 后台配置 `301` 跳转到根域），导致双主机镜像分散规范信号；③ 若 Bing 在 DNS 刚切换瞬间抓到过域名商停放页或 `.pages.dev` 过渡页，快照尚未刷新。 |
| 5 | **是否已经修复？** | **代码与构建层无 `noindex` 缺陷**（无需改动页面源码，避免无意义修改）；**仍需在 Cloudflare 后台补齐一项配置**：将 `www.2027tizirank.com` 301 永久重定向至 `2027tizirank.com`（见第四节）。 |
| 6 | **正式线上是否允许索引？** | **技术层面完全允许索引**（HTTP `200 OK`、`robots.txt` 允许 `/`、`meta robots` 为 `index, follow, max-image-preview:large`、无 `X-Robots-Tag`、SSR 可见正文 `10,707` 字符、单条有效 Canonical）。 |
| 7 | **是否已成功部署？** | **是**。最新生产版本（commit `d81ad7f`，全站 `198` 页）已成功部署至 Cloudflare Pages 并实测在线返回 `200 OK`。 |
| 8 | **是否需要你在 Bing 手动重新请求索引？** | **需要**。请先在 Bing URL Inspection 点击 **「实时测试（Test Live URL）」** 确认实时状态，再点击 **「请求索引（Request Indexing）」**（见第五节）。 |

---

## 二、源码与生产构建产物检查结果

### 2.1 全站源码检索（`docs/` 排除 `dist/` 与 `cache/`）
- 搜索关键词：`noindex`、`X-Robots-Tag`、`bingbot`、`googlebot`、`name="robots"`
- **命中结果（仅 1 条，正向允许索引）**：
  - `docs/.vitepress/config.ts:60`: `heads.push(['meta', { name: 'robots', content: 'index, follow, max-image-preview:large' }])`
- `docs/index.md` Frontmatter：无 `robots` / `noindex` 字段。
- `docs/public/_headers`：仅含安全头（`X-Content-Type-Options`、`X-Frame-Options`、`Referrer-Policy`、`Permissions-Policy`）及静态资源缓存头，**无 `X-Robots-Tag`**。
- `docs/public/robots.txt`：
  ```txt
  User-agent: *
  Allow: /

  Disallow: /internal/
  Disallow: /drafts/

  Sitemap: https://2027tizirank.com/sitemap.xml
  ```

### 2.2 生产构建产物 `docs/.vitepress/dist/index.html` 实测
- 文件总大小：`236,693` 字节
- 去除 `<script>` / `<style>` 后的 SSR 可见正文：`10,707` 字符（搜索引擎无需执行 JS 即可读取完整榜单、品牌与导航）
- 是否包含 `noindex`：`False`
- `<title>`：`梯子榜｜梯子推荐、2027梯子推荐、梯子权威排名榜单与梯子选购指南`
- `<h1>`（单 H1）：`2027梯子推荐榜`
- `<meta name="robots">`：`<meta name="robots" content="index, follow, max-image-preview:large">`（仅 1 条）
- `<link rel="canonical">`：`<link rel="canonical" href="https://2027tizirank.com/">`（仅 1 条，无重复）

---

## 三、正式线上 4 入口与 Bingbot 实测响应

测试时间：`2026-12-29 15:38 (+08:00)`（禁止自动跟随重定向，记录首跳真实状态）

| 测试地址 | UA | HTTP 状态 | Location | X-Robots-Tag | Content-Type | Robots Meta | Canonical |
|---|---|---:|---|---|---|---|---|
| `https://2027tizirank.com/` | Chrome | **200** | `--` | `--` | `text/html; charset=utf-8` | `index, follow, max-image-preview:large` | `https://2027tizirank.com/` |
| `https://2027tizirank.com/` | **Bingbot/2.0** | **200** | `--` | `--` | `text/html; charset=utf-8` | `index, follow, max-image-preview:large` | `https://2027tizirank.com/` |
| `https://www.2027tizirank.com/` | Chrome | **200**（需改为 301） | `--` | `--` | `text/html; charset=utf-8` | `index, follow, max-image-preview:large` | `https://2027tizirank.com/` |
| `http://2027tizirank.com/` | Chrome | **301** | `https://2027tizirank.com/` | `--` | `text/html; charset=UTF-8` | `--` | `--` |
| `http://www.2027tizirank.com/` | Chrome | **301** | `https://www.2027tizirank.com/` | `--` | `text/html; charset=UTF-8` | `--` | `--` |
| `https://2027tizirank.com/robots.txt` | **Bingbot/2.0** | **200** | `--` | `--` | `text/plain; charset=utf-8` | `--` | `--` |

---

## 四、真正发现的风险项与成因分析

虽然**站内完全不存在 `noindex` 或 `X-Robots-Tag`**，但排查定位出 2 个会影响 Bing 首页索引与规范 URL 判定的真实因素：

1. **新域首次抓取窗口与快照陈旧（2026-12-28 19:15）**
   - 网站首次推送上线时间为 `2026-12-28 18:52`，Bing 抓取时间为 `19:15`（上线仅 23 分钟后）。此时域名的 DNS/SSL 与 Cloudflare Pages 刚完成绑定，且全新域名在 Bing 端经常会在首次发现阶段先标记为“未进入索引 / 规范 URL 未选定”，待复抓与质量校验通过后才放行。
   - 特别提醒：如果在 Bing Webmaster Tools 点开 **「实时测试（Test Live URL）」** 后仍显示红色警告，请查看右侧展开的具体提示文案——若是“网页不符合 Bing 质量指南（Bing Webmaster Guidelines）”或“站点级策略限制”，则属于 Bing 审核策略层面（而非 HTML `noindex`），需要通过 Bing Webmaster Support 提交人工复核，而非修改 meta 标签。
2. **`www.2027tizirank.com` 尚未做 301 跳转（当前返回 `200 OK`）**
   - 当前 `https://www.2027tizirank.com/` 与 `https://2027tizirank.com/` 返回完全相同的 `237,060` 字节 HTML。
   - 请在 Cloudflare Dashboard（当前工具无 Cloudflare 后台登录权限，需你手动点击）配置 Redirect Rule：
     - 路径：`2027tizirank.com` → **Rules** → **Redirect Rules** → **Create rule**
     - 规则名称：`Redirect www to apex`
     - 匹配条件（Custom filter expression）：`(http.host eq "www.2027tizirank.com")`
     - 跳转类型：**Dynamic**
     - 表达式：`concat("https://2027tizirank.com", http.request.uri.path)`
     - 状态码：**301**，勾选 **Preserve query string**。

---

## 五、你现在需要在 Bing Webmaster Tools 执行的操作

1. 打开 Bing Webmaster Tools → 左侧 **URL Inspection（网址检查）** → 输入 `https://2027tizirank.com/`。
2. 点击页面右上角 **「实时测试（Test Live URL）」**：
   - 如果实时测试显示 **允许索引：是**，说明昨天 19:15 只是上线初期的旧快照，直接点击 **「请求索引（Request Indexing）」** 即可刷新。
   - 如果实时测试**依然显示「允许索引：否」**，请点击页面上的详情/提示信息并截图发给我（重点看 Bing 给出的具体原因，例如是否提示检测到 `noindex` 或是否提示不符合 Bing 网站管理员指南），以便针对性处理或提交 Bing 官方复核。
3. 同时建议把 Cloudflare 的 `www` → 根域 `301` Redirect Rule 配置好，彻底消除双域名镜像。
