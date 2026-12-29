# 全站索引扫描总报告（sitewide-index-audit）

- **扫描时间 (UTC)**：2026-12-29T07:45:10.960Z
- **扫描范围**：线上 `https://2027tizirank.com/sitemap.xml` 全部 **198 个 URL**（含原 128 页 + V2.0 新增 70 页），使用 **Bingbot/2.0 UA** 逐页实测。
- **完整明细表**：[sitewide-index-audit.csv](./sitewide-index-audit.csv)

## 一、核心交付汇总表（页面状态分类）

| 页面状态 | 数量 | 处理方式 | 说明 |
|---|---:|---|---|
| **A. 技术上允许索引** | **198** / 198 | 保持 | HTTP 200、无 noindex、无 X-Robots-Tag、单条正确 Canonical、完整 SSR 正文 |
| **公共配置阻断（D/E）** | **0** | 一次性修复（无需改码） | 全站无全局 noindex、无 robots.txt 误屏蔽、无 X-Robots-Tag 阻断 |
| **单页技术错误（F/G）** | **0** | 定点修复 | HTTP 错误=0，Canonical 异常=0 |
| **B. 已发现未抓取** | **NOT_VERIFIED**（已知 `/rankings/` 1 页） | 改善抓取路径 | 搜索引擎端状态无法由爬虫脚本直接读取；已核实全站内链可达，孤立页=0 |
| **C. 已抓取未收录** | **NOT_VERIFIED**（已知首页已请求索引） | 提升内容质量与等待复抓 | 需在 Bing WMT / GSC 后台核查；新域上线不足 48 小时属正常观察期 |
| **H. 低价值重复页** | **0** | 合并或改进 | 重复标题=0，薄正文(<300字)=0 |
| **I. 暂时不应索引页面** | **0**（生产 Sitemap 内） | 保持隔离 | 预览域 `*.pages.dev` 由 Cloudflare 自动保留 `X-Robots-Tag: noindex` |

## 二、全局域名入口实测（Bingbot UA）

| 入口 URL | 重定向链与最终状态 | 最终地址 | X-Robots-Tag | 是否合规 |
|---|---|---|---|---|
| `https://2027tizirank.com/` | `200` | `https://2027tizirank.com/` | `--` | PASS（生产规范域） |
| `https://www.2027tizirank.com/` | `200` | `https://www.2027tizirank.com/` | `--` | **需在 Cloudflare 后台配置 301 → 根域** |
| `http://2027tizirank.com/` | `301 -> https://2027tizirank.com/ 200` | `https://2027tizirank.com/` | `--` | PASS |
| `http://www.2027tizirank.com/` | `301 -> https://www.2027tizirank.com/ 200` | `https://www.2027tizirank.com/` | `--` | 跳至 https://www，配好 www 301 后自动归一 |
| `https://2027tizirank-com.pages.dev/` | `200` | `https://2027tizirank-com.pages.dev/` | `noindex, nofollow` | PASS（已隔离预览域） |

## 三、孤立页面与内容厚度统计

- **孤立页面数（0 站内入链）**：0
- **正文最短 Top 5 页面**：
  - `/disclaimer/`：可见正文 1177 字符，入链 5
  - `/safety/`：可见正文 1225 字符，入链 2
  - `/news/`：可见正文 1227 字符，入链 2
  - `/privacy/`：可见正文 1231 字符，入链 2
  - `/about/`：可见正文 1241 字符，入链 2
