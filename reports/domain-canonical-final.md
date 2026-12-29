# 域名规范化与全站 Canonical 最终验收报告（domain-canonical-final）

- **项目域名**：`https://2027tizirank.com/`
- **实测时间**：`2026-12-29 15:48 (+08:00)`
- **实现方式**：Cloudflare Pages 原生边缘中间件 [functions/_middleware.ts](../functions/_middleware.ts)（commit `099899f`）
  - 精确匹配 `url.hostname === 'www.2027tizirank.com'`，返回 **HTTP 301** 永久重定向至 `https://2027tizirank.com` + 完整原始路径 + 完整查询参数。
  - 主域名 `https://2027tizirank.com/*` 与预览域 `https://2027tizirank-com.pages.dev/*` 直接 `next()` 透传，零重定向循环，零内容与链接变动。

---

## 一、正式线上 4 种域名入口 + 带参数路径实测（Bingbot/2.0 UA）

| 测试地址 | 首跳 HTTP | Location | 最终目标 | 结果 |
|---|---:|---|---|---|
| `https://2027tizirank.com/` | **200** | `--` | `https://2027tizirank.com/` | **PASS**（规范主域） |
| `https://www.2027tizirank.com/` | **301** | `https://2027tizirank.com/` | `https://2027tizirank.com/` | **PASS**（单跳 301） |
| `https://www.2027tizirank.com/rankings/?sort=price&ref=test` | **301** | `https://2027tizirank.com/rankings/?sort=price&ref=test` | `https://2027tizirank.com/rankings/?sort=price&ref=test` | **PASS**（保留路径与参数） |
| `http://2027tizirank.com/` | **301** | `https://2027tizirank.com/` | `https://2027tizirank.com/` | **PASS**（单跳 HTTPS） |
| `http://www.2027tizirank.com/` | **301** | `https://www.2027tizirank.com/` | `https://2027tizirank.com/`（第 2 跳 301） | **PASS**（无循环） |
| `https://2027tizirank-com.pages.dev/` | **200** | `--` | `X-Robots-Tag: noindex, nofollow` | **PASS**（预览域已隔离） |

---

## 二、全站 198 页 Canonical 规范核验

依据全站实测扫描 [sitewide-index-audit.csv](./sitewide-index-audit.csv)：

- **总扫描页面**：`198` 页（含原 128 页 + V2.0 新增 70 页）
- **使用 `https://2027tizirank.com/` 规范前缀**：**198 / 198**
- **出现 `www` Canonical**：**0**
- **出现 `http://` Canonical**：**0**
- **多条 Canonical 冲突**：**0**
- **错误指向首页的 Canonical**：**0**（全部 198 页均为各自唯一自指向规范 URL）
