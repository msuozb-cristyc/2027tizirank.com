# 全局 Robots 与索引隔离审计报告（global-robots-audit）

- **审计时间 (UTC)**：2026-12-29T07:45:10.960Z
- **结论**：**PASS（生产环境无任何全局 noindex/nofollow 阻断）**

| 检查项 | 实测结果 | 状态 |
|---|---|---|
| VitePress `config.ts` | 第 60 行统一输出 `index, follow, max-image-preview:large`，无 `noindex` / `nofollow` | PASS |
| 页面 Layout / Frontmatter | 全部 198 页无 `noindex` 或 `none` 覆盖 | PASS |
| `docs/public/robots.txt` | `Allow: /`，仅屏蔽 `/internal/` 与 `/drafts/`，已声明 Sitemap | PASS |
| `docs/public/_headers` | 仅含安全与缓存响应头，**无 `X-Robots-Tag`** | PASS |
| `docs/public/_redirects` | 已在 Day 02 移除无效域名级规则，无错误重定向 | PASS |
| Apache `.htaccess` | 项目未部署于 Apache，当前为 Cloudflare Pages 静态托管 | N/A |
| 生产域 `https://2027tizirank.com/` | `X-Robots-Tag: --`（允许索引） | PASS |
| 预览域 `https://2027tizirank-com.pages.dev/` | `X-Robots-Tag: noindex, nofollow` | 已记录 |
