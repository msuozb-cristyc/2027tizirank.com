import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { BRANDS } from '../data/brands'
import { PLANS } from '../data/plans'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DOCS = path.join(ROOT, 'docs')
const REPORTS = path.join(ROOT, 'reports')
const DATA_DIR = path.join(ROOT, 'data')
const SITE_URL = 'https://2027tizirank.com'

function sha256File(filePath: string): string {
  const buf = fs.readFileSync(filePath)
  return crypto.createHash('sha256').update(buf).digest('hex')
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

function extractFrontmatterField(raw: string, key: string): string {
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || ''
  const line = fm.split(/\r?\n/).find((l) => l.startsWith(`${key}:`))
  if (!line) return ''
  return line.slice(key.length + 1).trim().replace(/^['"]|['"]$/g, '')
}

function extractH1(raw: string): string {
  const noFm = raw.replace(/^---\r?\n[\s\S]*?\r?\n---/, '')
  const noCode = noFm.replace(/```[\s\S]*?```/g, '')
  const m = noCode.match(/^#\s+(.+)$/m)
  return m ? m[1].trim() : ''
}

function main() {
  const now = new Date().toISOString()
  const mdFiles = walkMarkdown(DOCS).sort()

  const pages = mdFiles
    .filter((f) => !f.endsWith('GITHUB-DUAL-ACCOUNT-AUTH.md'))
    .map((file) => {
      const rel = path.relative(DOCS, file).replace(/\\/g, '/')
      const clean = rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
      const urlPath = clean ? `/${clean.replace(/\/$/, '')}/` : '/'
      const raw = fs.readFileSync(file, 'utf-8')
      const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---/, '').replace(/```[\s\S]*?```/g, '')
      const cjkCount = (body.match(/[\u4e00-\u9fa5]/g) || []).length

      return {
        file: `docs/${rel}`,
        url: `${SITE_URL}${urlPath}`,
        path: urlPath,
        title: extractFrontmatterField(raw, 'title'),
        description: extractFrontmatterField(raw, 'description'),
        h1: extractH1(raw),
        primaryKeyword: extractFrontmatterField(raw, 'primaryKeyword'),
        canonical: `${SITE_URL}${urlPath}`,
        robots: 'index, follow, max-image-preview:large',
        cjkCount,
        sha256: sha256File(file)
      }
    })

  const criticalFiles = [
    'docs/.vitepress/config.ts',
    'docs/public/robots.txt',
    'docs/public/_headers',
    'functions/_middleware.ts',
    'data/brands.ts',
    'data/plans.ts',
    'data/coupons.ts',
    'data/brands.json',
    'data/packages.json',
    'data/regions.json',
    'data/verification.json'
  ]
    .filter((f) => fs.existsSync(path.join(ROOT, f)))
    .map((f) => ({
      file: f,
      sha256: sha256File(path.join(ROOT, f))
    }))

  const protectedPaths = new Set([
    '/',
    '/recommendations/',
    '/rankings/',
    '/rankings/2027/',
    '/rankings/stability/',
    '/rankings/value/',
    '/rankings/cheap/',
    '/rankings/speed/',
    '/brands/',
    '/brands/edgenova/',
    '/plans/',
    '/coupons/',
    '/faq/',
    '/knowledge/',
    '/safety/iepl-vs-iplc/',
    '/about/'
  ])

  const protectedUrls = pages
    .filter((p) => protectedPaths.has(p.path))
    .map((p) => ({
      url: p.url,
      path: p.path,
      file: p.file,
      protectionLevel: 'P0_FROZEN',
      lockedTitle: p.title,
      lockedH1: p.h1,
      lockedCanonical: p.canonical,
      lockedRobots: p.robots,
      sha256: p.sha256,
      gscImpressions: 'NOT_VERIFIED',
      gscClicks: 'NOT_VERIFIED',
      bingImpressions: 'NOT_VERIFIED',
      bingClicks: 'NOT_VERIFIED',
      note: '未经网站所有者明确批准，禁止修改 URL、删除页面、修改 Canonical/Robots/Title/H1 或大幅改变搜索意图。'
    }))

  fs.mkdirSync(REPORTS, { recursive: true })
  fs.mkdirSync(DATA_DIR, { recursive: true })

  // 1. data/seo-protected-urls.json
  fs.writeFileSync(
    path.join(DATA_DIR, 'seo-protected-urls.json'),
    JSON.stringify(
      {
        protocol: 'SEO_ASSETS_AND_RANKING_PROTECTION_V3.0',
        generatedAt: now,
        totalProtectedUrls: protectedUrls.length,
        searchConsoleDataStatus: 'NOT_VERIFIED (需站长从 Google Search Console 与 Bing Webmaster Tools 导出 CSV 补充)',
        SEO_PROTECTED_URLS: protectedUrls
      },
      null,
      2
    ) + '\n',
    'utf-8'
  )

  // 2. reports/seo-protection-baseline.json
  fs.writeFileSync(
    path.join(REPORTS, 'seo-protection-baseline.json'),
    JSON.stringify(
      {
        generatedAt: now,
        siteUrl: SITE_URL,
        totalPublicPages: pages.length,
        totalBrands: BRANDS.length,
        totalPlans: PLANS.length,
        criticalFiles,
        pages
      },
      null,
      2
    ) + '\n',
    'utf-8'
  )

  // 3. reports/seo-protection-baseline.md
  const md = `# 2027tizirank.com SEO 资产只读基线与 SHA-256 校验台账（V3.0）

- **快照时间 (UTC)**：${now}
- **公开页面总数**：${pages.length} 页（全部已记录 URL、Title、Description、H1、Canonical 与 SHA-256）
- **品牌数据库**：${BRANDS.length} 家品牌、${PLANS.length} 档套餐（唯一主推：边缘节点 EdgeNova）
- **P0 冻结保护核心页面**：${protectedUrls.length} 页（详见 \`data/seo-protected-urls.json\`）
- **GSC / Bing 曝光点击基线**：\`NOT_VERIFIED\`（当前无站长平台 OAuth 导出权限，请站长导出 GSC/Bing CSV 后填入，严禁虚构）

## 一、核心配置文件 SHA-256 校验值

| 文件 | SHA-256 |
|---|---|
${criticalFiles.map((c) => `| \`${c.file}\` | \`${c.sha256}\` |`).join('\n')}

## 二、P0 冻结保护页面清单（SEO_PROTECTED_URLS）

| 路径 | 锁定 Title | 有效汉字 | SHA-256（前 16 位） | GSC/Bing 数据 |
|---|---|---:|---|---|
${protectedUrls.map((u) => `| \`${u.path}\` | ${u.lockedTitle || '--'} | ${pages.find((p) => p.path === u.path)?.cjkCount ?? 0} | \`${u.sha256.slice(0, 16)}\` | NOT_VERIFIED |`).join('\n')}
`
  fs.writeFileSync(path.join(REPORTS, 'seo-protection-baseline.md'), md, 'utf-8')

  console.log(
    `✅ V3.0 Protection Snapshot Complete: ${pages.length} public pages hashed, ${criticalFiles.length} critical configs hashed, ${protectedUrls.length} P0_FROZEN URLs locked.`
  )
}

main()
