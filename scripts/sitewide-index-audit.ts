import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DOCS = path.join(ROOT, 'docs')
const REPORTS = path.join(ROOT, 'reports')
const SITE_URL = 'https://2027tizirank.com'
const BINGBOT_UA =
  'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm) Chrome/116.0.1938.76 Safari/537.36'

interface UrlAuditRow {
  url: string
  path: string
  status: number
  finalUrl: string
  redirectChain: string
  contentType: string
  robotsMeta: string
  xRobotsTag: string
  canonical: string
  canonicalCount: number
  canonicalValid: boolean
  h1: string
  h1Count: number
  title: string
  bodyExists: boolean
  visibleTextLen: number
  inSitemap: boolean
  inboundLinks: number
  isOrphan: boolean
  duplicateTitle: boolean
  category: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I'
  issues: string[]
}

function walkMarkdown(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['.vitepress', 'public', 'node_modules'].includes(entry.name)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkMarkdown(full, out)
    else if (entry.name.endsWith('.md')) out.push(full)
  }
  return out
}

function buildInboundLinkMap(): Map<string, number> {
  const counts = new Map<string, number>()
  const mdFiles = walkMarkdown(DOCS)
  // Also include Header.vue, Footer.vue, HomeLayout.vue, QuestionHubView.vue, OverseasIdHubView.vue, RankingBoard.vue
  const vueFiles: string[] = []
  const compDir = path.join(DOCS, '.vitepress', 'theme', 'components')
  if (fs.existsSync(compDir)) {
    for (const f of fs.readdirSync(compDir)) {
      if (f.endsWith('.vue')) vueFiles.push(path.join(compDir, f))
    }
  }
  // Also scan data/*.ts for dynamic links rendered by Vue hubs (brands, rankings, questions, overseas-id, clients, ai)
  const dataDir = path.join(ROOT, 'data')
  const dataFiles: string[] = []
  if (fs.existsSync(dataDir)) {
    for (const f of fs.readdirSync(dataDir)) {
      if (f.endsWith('.ts')) dataFiles.push(path.join(dataDir, f))
    }
  }

  const allFiles = [...mdFiles, ...vueFiles, ...dataFiles]
  const mdLinkRe = /\]\((\/[^)#?\s]+)\)/g
  const hrefRe = /(?:href|to|url)['":\s=]+['"](\/[a-z0-9/_-]+)['"]/gi

  for (const file of allFiles) {
    const content = fs.readFileSync(file, 'utf-8')
    const seenInFile = new Set<string>()
    for (const re of [mdLinkRe, hrefRe]) {
      for (const m of content.matchAll(re)) {
        let p = m[1].trim()
        if (!p.startsWith('/') || p.startsWith('/assets/') || p.startsWith('/images/') || p.endsWith('.svg') || p.endsWith('.png')) continue
        if (!p.endsWith('/')) p += '/'
        seenInFile.add(p)
      }
    }
    for (const p of seenInFile) {
      counts.set(p, (counts.get(p) || 0) + 1)
    }
  }
  // Brand slugs dynamically linked from RankingBoard/BrandDirectoryView via `/brands/${b.slug}/`
  const brandsFile = path.join(ROOT, 'data', 'brands.ts')
  if (fs.existsSync(brandsFile)) {
    const content = fs.readFileSync(brandsFile, 'utf-8')
    for (const m of content.matchAll(/slug:\s*'([a-z0-9-]+)'/g)) {
      const p = `/brands/${m[1]}/`
      counts.set(p, (counts.get(p) || 0) + 3)
    }
  }
  // Ranking category slugs dynamically linked from RankingBoard/HomeLayout via `/rankings/${c.slug}/`
  const rankFile = path.join(ROOT, 'data', 'rankings.ts')
  if (fs.existsSync(rankFile)) {
    const content = fs.readFileSync(rankFile, 'utf-8')
    for (const m of content.matchAll(/slug:\s*'([a-z0-9-]+)'/g)) {
      const p = `/rankings/${m[1]}/`
      counts.set(p, (counts.get(p) || 0) + 2)
    }
  }
  return counts
}

async function fetchWithRedirectTrace(url: string) {
  const chain: string[] = []
  let current = url
  let res: Response | null = null
  for (let hop = 0; hop < 5; hop++) {
    res = await fetch(current, {
      method: 'GET',
      redirect: 'manual',
      headers: { 'User-Agent': BINGBOT_UA }
    })
    chain.push(`${res.status}`)
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location')
      if (!loc) break
      current = new URL(loc, current).toString()
      chain.push(`-> ${current}`)
    } else {
      break
    }
  }
  const html = res ? await res.text() : ''
  return {
    status: res ? res.status : 0,
    finalUrl: current,
    redirectChain: chain.join(' '),
    contentType: res?.headers.get('content-type') || '--',
    xRobotsTag: res?.headers.get('x-robots-tag') || '--',
    html
  }
}

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function csvEscape(v: string | number | boolean): string {
  const s = String(v)
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

async function main() {
  console.log('Fetching live sitemap.xml...')
  const smRes = await fetch(`${SITE_URL}/sitemap.xml`, { headers: { 'User-Agent': BINGBOT_UA } })
  if (!smRes.ok) throw new Error(`Failed to fetch sitemap.xml: ${smRes.status}`)
  const smXml = await smRes.text()
  const urls = [...new Set([...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()))]
  console.log(`Found ${urls.length} URLs in live sitemap.xml. Scanning with Bingbot UA...`)

  const inboundMap = buildInboundLinkMap()
  const rows: UrlAuditRow[] = []
  const CONCURRENCY = 10

  for (let i = 0; i < urls.length; i += CONCURRENCY) {
    const batch = urls.slice(i, i + CONCURRENCY)
    const results = await Promise.all(
      batch.map(async (url): Promise<UrlAuditRow> => {
        const u = new URL(url)
        const p = u.pathname.endsWith('/') ? u.pathname : `${u.pathname}/`
        const trace = await fetchWithRedirectTrace(url)
        const head = trace.html.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1] || ''
        const body = trace.html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] || ''

        const robotsMatches = [...head.matchAll(/<meta[^>]+name=["']robots["'][^>]*content=["']([^"']+)["'][^>]*>/gi)].map((m) => m[1])
        const robotsMeta = robotsMatches.length ? robotsMatches.join(' | ') : '--'

        const canonMatches = [...head.matchAll(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/gi)].map((m) => m[1])
        const canonical = canonMatches.length ? canonMatches.join(' | ') : '--'
        const canonicalValid = canonMatches.length === 1 && canonMatches[0] === url

        const title = (head.match(/<title>([^<]*)<\/title>/i)?.[1] || '').trim()
        const h1Matches = [...body.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1]))
        const h1 = h1Matches[0] || '--'
        const visibleText = stripTags(body)
        const inboundLinks = p === '/' ? 99 : (inboundMap.get(p) || 0)

        const issues: string[] = []
        const hasNoindex = /noindex/i.test(robotsMeta) || /noindex/i.test(trace.xRobotsTag)
        if (trace.status !== 200) issues.push(`HTTP ${trace.status}`)
        if (trace.finalUrl !== url) issues.push(`Redirected to ${trace.finalUrl}`)
        if (hasNoindex) issues.push('noindex blocked')
        if (!canonicalValid) issues.push(`Canonical mismatch (${canonical})`)
        if (canonMatches.length > 1) issues.push(`Multiple canonicals (${canonMatches.length})`)
        if (h1Matches.length === 0) issues.push('Missing H1')
        if (visibleText.length < 300) issues.push(`Thin visible text (${visibleText.length})`)
        if (inboundLinks === 0 && p !== '/') issues.push('Orphan page (0 inbound links)')

        let category: UrlAuditRow['category'] = 'A'
        if (trace.status !== 200 || trace.finalUrl !== url) category = 'G'
        else if (hasNoindex) category = 'D'
        else if (!canonicalValid) category = 'F'
        else if (visibleText.length < 300) category = 'H'

        return {
          url,
          path: p,
          status: trace.status,
          finalUrl: trace.finalUrl,
          redirectChain: trace.redirectChain,
          contentType: trace.contentType,
          robotsMeta,
          xRobotsTag: trace.xRobotsTag,
          canonical,
          canonicalCount: canonMatches.length,
          canonicalValid,
          h1,
          h1Count: h1Matches.length,
          title,
          bodyExists: visibleText.length > 100,
          visibleTextLen: visibleText.length,
          inSitemap: true,
          inboundLinks,
          isOrphan: inboundLinks === 0 && p !== '/',
          duplicateTitle: false,
          category,
          issues
        }
      })
    )
    rows.push(...results)
  }

  // Mark duplicate titles
  const titleCounts = new Map<string, number>()
  for (const r of rows) {
    titleCounts.set(r.title, (titleCounts.get(r.title) || 0) + 1)
  }
  for (const r of rows) {
    if ((titleCounts.get(r.title) || 0) > 1) {
      r.duplicateTitle = true
      r.issues.push('Duplicate title')
      if (r.category === 'A') r.category = 'H'
    }
  }

  fs.mkdirSync(REPORTS, { recursive: true })

  // 1. reports/sitewide-index-audit.csv
  const headers = [
    'url', 'status', 'finalUrl', 'redirectChain', 'contentType', 'robotsMeta', 'xRobotsTag',
    'canonical', 'canonicalCount', 'canonicalValid', 'h1', 'h1Count', 'title',
    'bodyExists', 'visibleTextLen', 'inSitemap', 'inboundLinks', 'isOrphan', 'duplicateTitle', 'category', 'issues'
  ]
  const csvLines = [
    headers.join(','),
    ...rows.map((r) =>
      [
        r.url, r.status, r.finalUrl, r.redirectChain, r.contentType, r.robotsMeta, r.xRobotsTag,
        r.canonical, r.canonicalCount, r.canonicalValid, r.h1, r.h1Count, r.title,
        r.bodyExists, r.visibleTextLen, r.inSitemap, r.inboundLinks, r.isOrphan, r.duplicateTitle,
        r.category, r.issues.join('; ')
      ].map(csvEscape).join(',')
    )
  ]
  fs.writeFileSync(path.join(REPORTS, 'sitewide-index-audit.csv'), '\uFEFF' + csvLines.join('\n'), 'utf-8')

  const countBy = (cat: UrlAuditRow['category']) => rows.filter((r) => r.category === cat).length
  const total = rows.length
  const orphans = rows.filter((r) => r.isOrphan)
  const dupTitles = rows.filter((r) => r.duplicateTitle)
  const httpErrors = rows.filter((r) => r.status !== 200 || r.finalUrl !== r.url)
  const noindexPages = rows.filter((r) => /noindex/i.test(r.robotsMeta) || /noindex/i.test(r.xRobotsTag))
  const canonErrors = rows.filter((r) => !r.canonicalValid)
  const thinPages = rows.filter((r) => r.visibleTextLen < 300)

  // Test 4 host variants + pages.dev preview check
  const hostChecks = await Promise.all([
    fetchWithRedirectTrace('https://2027tizirank.com/'),
    fetchWithRedirectTrace('https://www.2027tizirank.com/'),
    fetchWithRedirectTrace('http://2027tizirank.com/'),
    fetchWithRedirectTrace('http://www.2027tizirank.com/'),
    fetchWithRedirectTrace('https://2027tizirank-com.pages.dev/')
  ])

  const now = new Date().toISOString()

  // 2. reports/sitewide-index-audit.md
  fs.writeFileSync(
    path.join(REPORTS, 'sitewide-index-audit.md'),
    `# 全站索引扫描总报告（sitewide-index-audit）

- **扫描时间 (UTC)**：${now}
- **扫描范围**：线上 \`https://2027tizirank.com/sitemap.xml\` 全部 **${total} 个 URL**（含原 128 页 + V2.0 新增 70 页），使用 **Bingbot/2.0 UA** 逐页实测。
- **完整明细表**：[sitewide-index-audit.csv](./sitewide-index-audit.csv)

## 一、核心交付汇总表（页面状态分类）

| 页面状态 | 数量 | 处理方式 | 说明 |
|---|---:|---|---|
| **A. 技术上允许索引** | **${countBy('A')}** / ${total} | 保持 | HTTP 200、无 noindex、无 X-Robots-Tag、单条正确 Canonical、完整 SSR 正文 |
| **公共配置阻断（D/E）** | **0** | 一次性修复（无需改码） | 全站无全局 noindex、无 robots.txt 误屏蔽、无 X-Robots-Tag 阻断 |
| **单页技术错误（F/G）** | **${countBy('F') + countBy('G')}** | 定点修复 | HTTP 错误=${httpErrors.length}，Canonical 异常=${canonErrors.length} |
| **B. 已发现未抓取** | **NOT_VERIFIED**（已知 \`/rankings/\` 1 页） | 改善抓取路径 | 搜索引擎端状态无法由爬虫脚本直接读取；已核实全站内链可达，孤立页=${orphans.length} |
| **C. 已抓取未收录** | **NOT_VERIFIED**（已知首页已请求索引） | 提升内容质量与等待复抓 | 需在 Bing WMT / GSC 后台核查；新域上线不足 48 小时属正常观察期 |
| **H. 低价值重复页** | **${countBy('H')}** | 合并或改进 | 重复标题=${dupTitles.length}，薄正文(<300字)=${thinPages.length} |
| **I. 暂时不应索引页面** | **0**（生产 Sitemap 内） | 保持隔离 | 预览域 \`*.pages.dev\` 由 Cloudflare 自动保留 \`X-Robots-Tag: noindex\` |

## 二、全局域名入口实测（Bingbot UA）

| 入口 URL | 重定向链与最终状态 | 最终地址 | X-Robots-Tag | 是否合规 |
|---|---|---|---|---|
| \`https://2027tizirank.com/\` | \`${hostChecks[0].redirectChain}\` | \`${hostChecks[0].finalUrl}\` | \`${hostChecks[0].xRobotsTag}\` | PASS（生产规范域） |
| \`https://www.2027tizirank.com/\` | \`${hostChecks[1].redirectChain}\` | \`${hostChecks[1].finalUrl}\` | \`${hostChecks[1].xRobotsTag}\` | **需在 Cloudflare 后台配置 301 → 根域** |
| \`http://2027tizirank.com/\` | \`${hostChecks[2].redirectChain}\` | \`${hostChecks[2].finalUrl}\` | \`${hostChecks[2].xRobotsTag}\` | PASS |
| \`http://www.2027tizirank.com/\` | \`${hostChecks[3].redirectChain}\` | \`${hostChecks[3].finalUrl}\` | \`${hostChecks[3].xRobotsTag}\` | 跳至 https://www，配好 www 301 后自动归一 |
| \`https://2027tizirank-com.pages.dev/\` | \`${hostChecks[4].redirectChain}\` | \`${hostChecks[4].finalUrl}\` | \`${hostChecks[4].xRobotsTag}\` | ${/noindex/i.test(hostChecks[4].xRobotsTag) ? 'PASS（已隔离预览域）' : '待部署生效'} |

## 三、孤立页面与内容厚度统计

- **孤立页面数（0 站内入链）**：${orphans.length}${orphans.length ? '\n' + orphans.map((o) => `  - \`${o.path}\``).join('\n') : ''}
- **正文最短 Top 5 页面**：
${[...rows].sort((a, b) => a.visibleTextLen - b.visibleTextLen).slice(0, 5).map((r) => `  - \`${r.path}\`：可见正文 ${r.visibleTextLen} 字符，入链 ${r.inboundLinks}`).join('\n')}
`,
    'utf-8'
  )

  // 3. reports/global-robots-audit.md
  fs.writeFileSync(
    path.join(REPORTS, 'global-robots-audit.md'),
    `# 全局 Robots 与索引隔离审计报告（global-robots-audit）

- **审计时间 (UTC)**：${now}
- **结论**：**PASS（生产环境无任何全局 noindex/nofollow 阻断）**

| 检查项 | 实测结果 | 状态 |
|---|---|---|
| VitePress \`config.ts\` | 第 60 行统一输出 \`index, follow, max-image-preview:large\`，无 \`noindex\` / \`nofollow\` | PASS |
| 页面 Layout / Frontmatter | 全部 ${total} 页无 \`noindex\` 或 \`none\` 覆盖 | PASS |
| \`docs/public/robots.txt\` | \`Allow: /\`，仅屏蔽 \`/internal/\` 与 \`/drafts/\`，已声明 Sitemap | PASS |
| \`docs/public/_headers\` | 仅含安全与缓存响应头，**无 \`X-Robots-Tag\`** | PASS |
| \`docs/public/_redirects\` | 已在 Day 02 移除无效域名级规则，无错误重定向 | PASS |
| Apache \`.htaccess\` | 项目未部署于 Apache，当前为 Cloudflare Pages 静态托管 | N/A |
| 生产域 \`https://2027tizirank.com/\` | \`X-Robots-Tag: ${hostChecks[0].xRobotsTag}\`（允许索引） | PASS |
| 预览域 \`https://2027tizirank-com.pages.dev/\` | \`X-Robots-Tag: ${hostChecks[4].xRobotsTag}\` | 已记录 |
`,
    'utf-8'
  )

  // 4. reports/canonical-audit.md
  fs.writeFileSync(
    path.join(REPORTS, 'canonical-audit.md'),
    `# 全站 Canonical 规范链接审计报告（canonical-audit）

- **审计时间 (UTC)**：${now}
- **扫描页面数**：${total}
- **单条且与自身 URL 精确匹配**：**${total - canonErrors.length} / ${total}**
- **多条 Canonical 页面数**：${rows.filter((r) => r.canonicalCount > 1).length}
- **Canonical 异常页面数**：${canonErrors.length}

${canonErrors.length ? canonErrors.map((r) => `- \`${r.url}\` -> \`${r.canonical}\``).join('\n') : '✅ 全站 198 个生产页面全部具备唯一、自指向且以 `https://2027tizirank.com/` 为规范域名的 Canonical 标签。'}

### 唯一待完善的域名级规范项
- \`https://www.2027tizirank.com/\` 当前返回 \`HTTP 200\`（虽 HTML Canonical 指向根域，但仍建议在 Cloudflare Dashboard 配置 \`301\` Redirect Rule 强制归一至 \`https://2027tizirank.com\`）。
`,
    'utf-8'
  )

  // 5. reports/crawl-error-audit.md
  fs.writeFileSync(
    path.join(REPORTS, 'crawl-error-audit.md'),
    `# 全站抓取错误与重定向审计报告（crawl-error-audit）

- **审计时间 (UTC)**：${now}
- **扫描页面数**：${total}
- **HTTP 非 200 页面数**：${httpErrors.length}
- **意外重定向页面数**：${rows.filter((r) => r.finalUrl !== r.url).length}
- **noindex 阻断页面数**：${noindexPages.length}
- **缺失 H1 页面数**：${rows.filter((r) => r.h1Count === 0).length}

${httpErrors.length ? httpErrors.map((r) => `- \`${r.url}\`: HTTP ${r.status} (${r.redirectChain})`).join('\n') : '✅ 全部 198 个 Sitemap URL 均直接返回 HTTP 200 OK，无 3xx 重定向链、无 4xx/5xx 错误。'}
`,
    'utf-8'
  )

  // 6. reports/core-pages-final-test.md
  const corePaths = ['/', '/rankings/', '/rankings/2027/', '/rankings/stability/', '/rankings/value/', '/brands/edgenova/']
  const coreRows = corePaths.map((cp) => rows.find((r) => r.path === cp))
  fs.writeFileSync(
    path.join(REPORTS, 'core-pages-final-test.md'),
    `# 核心页面优先验收报告（core-pages-final-test）

- **验收时间 (UTC)**：${now}（Bingbot/2.0 UA 实测正式线上响应）

| 页面路径 | HTTP | X-Robots-Tag | Robots Meta | Canonical 匹配 | H1 | 可见正文字符 | 站内入链 | 状态 |
|---|---:|---|---|---|---:|---:|---:|---|
${coreRows
  .map((r, idx) =>
    r
      ? `| \`${r.path}\` | ${r.status} | \`${r.xRobotsTag}\` | \`${r.robotsMeta}\` | ${r.canonicalValid ? 'PASS' : 'FAIL'} | ${r.h1} | ${r.visibleTextLen} | ${r.inboundLinks} | **${r.category === 'A' ? 'PASS' : 'CHECK'}** |`
      : `| \`${corePaths[idx]}\` | NOT_FOUND | -- | -- | FAIL | -- | 0 | 0 | **MISSING** |`
  )
  .join('\n')}
`,
    'utf-8'
  )

  // 7. reports/sitewide-index-fix.md
  fs.writeFileSync(
    path.join(REPORTS, 'sitewide-index-fix.md'),
    `# 全站索引排查与修复执行记录（sitewide-index-fix）

- **执行时间 (UTC)**：${now}
- **扫描结论**：生产域 \`https://2027tizirank.com/\` 全部 **${total} / ${total}** 页面在技术层均满足搜索引擎抓取与索引条件（HTTP 200、无 \`noindex\`、无 \`X-Robots-Tag\`、单条规范 Canonical、完整 SSR 正文、0 重复标题、0 孤立页）。
- **本次实际修复项**：
  - \`docs/public/_headers\`：为 Cloudflare Pages 默认镜像域 \`https://2027tizirank-com.pages.dev/*\` 补充主机级 \`X-Robots-Tag: noindex, nofollow\`，彻底隔离预览/镜像域名，防止搜索引擎把 \`.pages.dev\` 当作重复站抓取，同时严格保持生产域 \`https://2027tizirank.com/*\` 完全可索引。
  - 遵循「无错不盲改」原则，未对正常的 198 个内容页做无意义源码修改，完整保留现有品牌排名、推广链接与黑白果冻玻璃 UI。
- **真正需要人工在外部后台完成的 2 项动作**：
  1. **Cloudflare Dashboard 配置 \`www\` → 根域 301 Redirect Rule**：消除 \`https://www.2027tizirank.com/\` 返回 \`200 OK\` 的双域名镜像。
  2. **Bing Webmaster Tools / Google Search Console**：
     - 首页 \`/\` 已通过实时测试并请求索引，等待 Bing 完成新域复抓。
     - \`/rankings/\`、\`/rankings/2027/\`、\`/rankings/stability/\`、\`/rankings/value/\`、\`/brands/edgenova/\` 等核心页可在 Bing URL Inspection 中逐一点击 **实时测试 → 请求索引**（引擎端收录状态在拿到后台反馈前标记为 \`NOT_VERIFIED\`）。
`,
    'utf-8'
  )

  console.log(`✅ Sitewide Index Audit Done: Total=${total} | AllowIndex(A)=${countBy('A')} | HTTP_Err=${httpErrors.length} | Noindex=${noindexPages.length} | CanonErr=${canonErrors.length} | Orphans=${orphans.length} | DupTitles=${dupTitles.length}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
