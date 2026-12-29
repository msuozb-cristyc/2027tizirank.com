# 2027梯子推荐榜｜DAY 02 Google Search Console 状态报告（day02-google-index-status）

- **检查日期**：2026-12-29
- **账号授权状态**：**待授权（NOT_VERIFIED）** — 本地环境无用户 Google Search Console 账号 OAuth 权限，**严禁伪造 Google 索引数据**。
- **公开可见搜索抽查**：`site:2027tizirank.com` 公开检索当前尚未返回已收录结果（新域名上线第 2 天正常现象）。

## 区分 Google 收录阶段

| 阶段 | 当前状态 | 说明 |
|---|---|---|
| **Google 已发现（Discovered）** | 无法验证（待授权） | 需在 GSC 后台查看 Sitemap 与 Page Indexing 报表 |
| **Google 已抓取（Crawled）** | 无法验证（待授权） | 需在 GSC → URL Inspection 逐页确认 |
| **Google 已收录（Indexed）** | 公开 `site:` 暂为 0 / 精确数据待授权 | 新站通常需 3–14 天进入首批自然收录 |

## 需你手动完成的 4 步 GSC 操作

1. 打开 https://search.google.com/search-console ，确认已添加并验证 **`2027tizirank.com`（Domain 域属性或 `https://2027tizirank.com/` URL 前缀属性）**。
2. 点击左侧 **Sitemaps（网站地图）**，提交 `https://2027tizirank.com/sitemap.xml`，确认状态为绿色 **Success** 且发现 **128** 个页面。
3. 在顶部 **URL Inspection（网址检查）** 依次检查以下 5 个核心页面，若显示未编入索引，点击 **Request Indexing（请求编入索引）**：
   - `https://2027tizirank.com/`
   - `https://2027tizirank.com/rankings/`
   - `https://2027tizirank.com/rankings/2027/`
   - `https://2027tizirank.com/brands/edgenova/`
   - `https://2027tizirank.com/guides/`
4. 完成后把 GSC 的 Sitemap 与首页 URL Inspection 截图发我，即可在 DAY 03 回填真实 Google 基线数据。
