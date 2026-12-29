# 2027梯子推荐榜｜DAY 02 IndexNow 核实报告（day02-indexnow-verification）

- **核实日期**：2026-12-29（本次仅做只读核验，**未重复提交全部 128 个 URL**）

## 一、脚本与线上验证文件逐项核查

| 核查项 | 实测结果 | 状态 |
|---|---|---|
| 本地 Key 文件存在 | `docs/public/3a8c1508fd0446bc84398c569f0354b0.txt` 存在（旧测试 Key 已清理） | **PASS** |
| 线上 Key URL 可公开访问 | `https://2027tizirank.com/3a8c1508fd0446bc84398c569f0354b0.txt` → HTTP `200 OK` | **PASS** |
| Key 内容完全一致 | 实测响应体 `3a8c1508fd0446bc84398c569f0354b0`（32 字节 UTF-8，无 BOM/换行冗余） | **PASS** |
| `scripts/indexnow-submit.ts` 请求格式 | 标准 JSON POST（`host` / `key` / `keyLocation` / `urlList`），双端直推 `www.bing.com/indexnow` + `api.indexnow.org/indexnow` | **PASS** |
| 规范 URL 一致性 | 实测 `sitemap.xml` 共 128 条 URL，全部以 `https://2027tizirank.com/` 开头 | **PASS** |
| 重复 URL 数量 | `0` | **PASS** |
| 错误 `www` URL 数量 | `0` | **PASS** |
| 错误 `http://` URL 数量 | `0` | **PASS** |

## 二、严格区分 IndexNow 与搜索引擎收录状态

| 阶段状态 | 当前真实情况 | 说明 |
|---|---|---|
| **IndexNow 通知成功** | **已完成（200 OK）** | 仅代表 Bing / IndexNow 服务端验证 Key 通过并签收了通知请求，**不代表已入库索引** |
| **Bing 已发现（Discovered）** | **已完成（128 URLs）** | 2026-12-29 Bing Webmaster Tools → Sitemaps 实证显示 `Success · 128 URLs discovered` |
| **Bing 已抓取（Crawled）** | **部分进行中 / 需后台逐页查** | Sitemap 已于 `12/28/2026` 抓取；单页抓取状态需在 Bing `URL Inspection` 查看 |
| **Bing 已收录（Indexed）** | **0（待入库）** | 2026-12-29 Bing `Site Explorer` 截图显示 `No data available`（新站上线第 2 天正常现象） |
| **Bing IndexNow Insights 面板** | **未刷新（仍显示 Get Started）** | 微软后台报表存在 24–48h+ 异步同步延迟，不影响接口已签收的 `200 OK` 通知 |

> 后续原则：仅在页面**实质新增或修改**时通过 `--urls` 增量推送变更 URL，不再无差别重复推送全部 128 条。
