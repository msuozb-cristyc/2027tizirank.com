# Google / Bing 收录就绪报告（indexation-readiness）

- **Sitemap 状态**：`docs/.vitepress/dist/sitemap.xml` 已自动生成，共 128 条规范 URL（重复数 0）。
- **IndexNow 集成**：已实现 `scripts/indexnow-submit.ts`（环境变量注入 `INDEXNOW_KEY`，不泄露密钥至源码库）。
- **Google Search Console**：`NOT_VERIFIED` — 需用户在正式服务器部署 `docs/.vitepress/dist/` 且域名恢复 HTTPS 200 后，在 GSC 验证域名属性并提交 `https://2027tizirank.com/sitemap.xml`。
- **Bing Webmaster Tools**：`NOT_VERIFIED` — 需用户部署上线后验证域名、提交 Sitemap，并在网站根目录放置 `<INDEXNOW_KEY>.txt` 后执行 `npm run indexnow:submit`。