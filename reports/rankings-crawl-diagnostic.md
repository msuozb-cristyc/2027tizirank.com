# 综合排行榜 `/rankings/` 抓取与索引专项复核报告（rankings-crawl-diagnostic）

- **复核目标**：`https://2027tizirank.com/rankings/`
- **实测时间**：`2026-12-29 15:48 (+08:00)`
- **测试 UA**：`Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm) Chrome/116.0.1938.76 Safari/537.36`

---

## 一、Bingbot 实测诊断结果

| 检查项 | 实测结果 | 判定 |
|---|---|---|
| **HTTP 状态码** | `200 OK` | **PASS** |
| **重定向链** | 无重定向（首跳直达 `200`） | **PASS** |
| **Content-Type** | `text/html; charset=utf-8` | **PASS** |
| **X-Robots-Tag** | `--`（无任何限制头） | **PASS** |
| **Meta Robots** | `<meta name="robots" content="index, follow, max-image-preview:large">` | **PASS** |
| **HTML 中含 `noindex`** | `False` | **PASS** |
| **Canonical** | 仅 1 条：`<link rel="canonical" href="https://2027tizirank.com/rankings/">` | **PASS** |
| **Title** | `2027梯子推荐排行榜｜15家品牌全量对比、多维筛选与科学选购总览｜梯子榜` | **PASS** |
| **Description** | 独立完整（86 字），无重复 | **PASS** |
| **H1** | 单 H1：`2027梯子推荐排行榜｜品牌全量对比、筛选与选购总览` | **PASS** |
| **HTML 体积 / 可见正文** | `187,302` 字节 / SSR 可见纯文本 **`15,183` 字符**（不依赖 JS 渲染） | **PASS** |
| **结构化数据 (JSON-LD)** | `1` 组（BreadcrumbList + Article/Collection） | **PASS** |
| **Sitemap 包含** | 已包含于 `https://2027tizirank.com/sitemap.xml` | **PASS** |
| **站内入链数** | `40` 条（顶部导航「梯子排行」、首页首屏 CTA、页脚及多篇评测内链） | **PASS** |
| **robots.txt 放行** | `Allow: /`，无任何 `Disallow` 匹配 `/rankings/` | **PASS** |

---

## 二、为什么 Bing 此前显示「已发现但未抓取」？

- 技术层实测 **0 阻断、0 报错、0 慢加载、0 孤立**。
- 根本原因为新域名上线不足 48 小时，Bing 爬虫按抓取预算队列逐步排期抓取（`Discovered - currently not indexed / crawled` 为新站标准队列状态）。
- 随着本次 `www` 301 规范化生效及 `pages.dev` 镜像域隔离完成，站内权重已彻底集中到 `https://2027tizirank.com/`。建议在 Bing Webmaster Tools URL Inspection 对 `https://2027tizirank.com/rankings/` 执行一次 **实时测试 → 请求索引** 加速首轮抓取。
