# 页面性能与资源体积报告（page-speed-final）

- **构建产物 CSS 总计（含全站按需分包）**：83.9 KB
- **构建产物 JS 总计（含全部路由懒加载分包）**：2691.0 KB
- **图片资源**：全部品牌、客户端与 AI Logo 已本地化托管于 `/images/`，无外部图床防盗链风险。
- **缓存与压缩**：`.htaccess` 已启用 Brotli + Deflate 压缩与 `/assets/` 1 年 `immutable` 缓存。
- **线上 Core Web Vitals / Lighthouse**：`NOT_VERIFIED`（当前线上域名未部署，需上线 HTTPS 后在 PageSpeed Insights 实测）。