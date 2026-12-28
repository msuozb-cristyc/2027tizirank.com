# 全站技术 SEO 审计报告（technical-seo-final）

- **静态 HTML 预渲染**：VitePress 1.6.4 完整静态输出（128 页）
- **Canonical 规范地址**：128/128 页输出 `https://2027tizirank.com/...` 规范链接
- **Robots 策略**：`docs/public/robots.txt` 允许公开索引并声明 Sitemap；意外 `noindex` 页面数：0
- **结构化数据 JSON-LD**：128/128 页覆盖（首页 `Organization + WebSite`，内页自动生成 `BreadcrumbList + Article`）
- **Apache `.htaccess`**：已配置单跳 `http/www → https://2027tizirank.com` 301 重定向、Brotli/Gzip 压缩、哈希静态资源 1 年不可变缓存与安全响应头。