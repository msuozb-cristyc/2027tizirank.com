# 2027tizirank.com SEO 独立变更日志（seo-change-log）

> 依据《最高级别保护协议 V3.0》维护，每次变更按 LEVEL 1（低风险）/ LEVEL 2（中风险）/ LEVEL 3（高风险）分类留痕；不覆盖唯一原始文件，支持随时按 `backups/` 压缩包或本地 Git 历史一键回滚。

| 日期 | 风险等级 | 修改范围 | 修改原因与内容 | 排名 URL 保护核验 | 验收结果 |
|---|---|---|---|---|---|
| 2027-01-02 | LEVEL 1 | `docs/.vitepress/theme/styles/markdown.css` | 表格增加边框、圆角、移动端触控横向滚动及青绿色（`#0F766E`）链接/引用强调 | 零 URL / Title / H1 / Canonical 改动 | **PASS** |
| 2027-01-02 | LEVEL 2 | `scripts/sync-json-db.ts`、`data/*.json` | 从既有 `data/brands.ts` 与 `data/plans.ts` 同步导出 `brands.json`、`packages.json`、`regions.json`、`verification.json`，保留全部 15 个品牌 ID、Logo 与推广链接 | 原 TS 数据库完整保留未删除，0 字段丢失 | **PASS** |
| 2027-01-02 | LEVEL 2 | `docs/knowledge/{budget-selection-guide,100gb-vs-200gb-traffic,more-nodes-better-or-not,main-and-backup-strategy}/index.md`、`docs/knowledge/index.md` | 新增 4 篇 5,500+ 字知识专题长文，解决不同预算、100G/200G 流量、节点数量与主备双线 4 个无重叠搜索意图 | 新增前已查重，0 关键词蚕食、0 旧页覆盖、0 坏链 | **PASS** |
| 2027-01-02 | LEVEL 1 | `scripts/seo-protection-snapshot.ts`、`data/seo-protected-urls.json`、`reports/seo-protection-*.md`、`backups/` | 建立 V3.0 全站 211 页只读 SHA-256 基线、16 个 P0 冻结保护 URL 清单与本地可恢复备份验证 | 零公开页面内容与元数据变更 | **PASS** |

## LEVEL 3 高风险操作审批记录
- 本轮 **0 项 LEVEL 3 高风险操作**（未删除任何已收录页面、未修改任何已有页面 URL、未批量修改 Title/Canonical、未修改全站 Robots、未更改域名规范、未删除旧数据库、未覆盖原有品牌资料与推广链接、未执行远程 `git push` 或 Cloudflare 部署）。
