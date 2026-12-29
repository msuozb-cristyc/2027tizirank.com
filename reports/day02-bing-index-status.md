# 2027梯子推荐榜｜DAY 02 Bing 核心页面检查报告（day02-bing-index-status）

- **检查日期**：2026-12-29
- **检查方法**：实测抓取线上 9 个核心页面 HTML/HTTP 响应 + 对照用户 2026-12-29 Bing Webmaster Tools 后台截图（Sitemaps 与 Site Explorer）

## 一、核心页面线上可访问性与技术合规实测

| 核心页面 | HTTP | HTML 体积 | H1 | Canonical | Meta Robots | 重定向 | 重复内容 | Bing 发现 | Bing 收录 |
|---|---:|---:|---|---|---|---|---|---|---|
| `/`（首页） | 200 | 231 KB | 1 | `https://2027tizirank.com/` | `index, follow` | 无 | 无 | 已发现 | 0（新站待入库） |
| `/rankings/` | 200 | 182 KB | 1 | `.../rankings/` | `index, follow` | 无 | 无 | 已发现 | 0（新站待入库） |
| `/rankings/2027/` | 200 | 181 KB | 1 | `.../rankings/2027/` | `index, follow` | 无 | 无 | 已发现 | 0（新站待入库） |
| `/rankings/stability/` | 200 | 85 KB | 1 | `.../rankings/stability/` | `index, follow` | 无 | 无 | 已发现 | 0（新站待入库） |
| `/rankings/value/` | 200 | 119 KB | 1 | `.../rankings/value/` | `index, follow` | 无 | 无 | 已发现 | 0（新站待入库） |
| `/rankings/cheap/` | 200 | 76 KB | 1 | `.../rankings/cheap/` | `index, follow` | 无 | 无 | 已发现 | 0（新站待入库） |
| `/brands/edgenova/` | 200 | 68 KB | 1 | `.../brands/edgenova/` | `index, follow` | 无 | 无 | 已发现 | 0（新站待入库） |
| `/brands/jilianyun/` | 200 | 56 KB | 1 | `.../brands/jilianyun/` | `index, follow` | 无 | 无 | 已发现 | 0（新站待入库） |
| `/brands/guangnianti/` | 200 | 53 KB | 1 | `.../brands/guangnianti/` | `index, follow` | 无 | 无 | 已发现 | 0（新站待入库） |

## 二、诊断结论

- **未收录不等于技术错误**：上述 9 个核心页面全部返回 HTTP `200`、静态 HTML 正文完整、单一 H1、Canonical 指向准确、`index, follow` 正常且 Sitemap 已由 Bing 成功发现全部 128 URLs（0 错 0 警）。
- **唯一待补技术项**：在 Cloudflare Dashboard 补齐 `www.2027tizirank.com → 2027tizirank.com` 的 301 Redirect Rule，避免 `www` 副本分散抓取预算。
- **建议人工动作**：在 Bing Webmaster Tools → `URL Inspection` 对上述前 5 个核心页执行一次 `Live URL` 检查并点击 `Request indexing`。
