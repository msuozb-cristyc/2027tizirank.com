import fs from 'node:fs'
import path from 'node:path'

interface PageAudit {
  pageId: string
  url: string
  filePath: string
  title: string
  description: string
  pageType: string
  tier: 'A' | 'B' | 'C' | 'D' | 'E' | 'F'
  primaryKeyword: string
  effectiveChars: number
  targetChars: number
  gap: number
  h1Count: number
  h2Count: number
  h3Count: number
  internalLinks: number
  hasFaq: boolean
  status: 'PASS' | 'NEEDS_EXPANSION' | 'FUNCTIONAL'
  updatedAt: string
}

const docsDir = path.resolve(process.cwd(), 'docs')
const reportsDir = path.resolve(process.cwd(), 'reports')
fs.mkdirSync(reportsDir, { recursive: true })

function classifyPage(url: string): {
  pageType: string
  tier: PageAudit['tier']
  targetChars: number
  isFunctional: boolean
} {
  if (url === '/' || url === '/about/' || url === '/privacy/' || url === '/disclaimer/' || url === '/news/') {
    return { pageType: '功能/站点辅助页', tier: 'F', targetChars: 0, isFunctional: true }
  }
  if (url === '/rankings/' || url === '/rankings/2027/') {
    return { pageType: '核心总榜/年度榜', tier: 'A', targetChars: 8000, isFunctional: false }
  }
  if (url.startsWith('/rankings/')) {
    return { pageType: '分类排行榜', tier: 'B', targetChars: 5000, isFunctional: false }
  }
  if (url === '/brands/') {
    return { pageType: '品牌索引中心', tier: 'B', targetChars: 5000, isFunctional: false }
  }
  if (url.startsWith('/brands/')) {
    return { pageType: '品牌深度档案', tier: 'C', targetChars: 6000, isFunctional: false }
  }
  if (url === '/compare/') {
    return { pageType: '品牌横向对比', tier: 'A', targetChars: 6000, isFunctional: false }
  }
  if (url === '/plans/' || url === '/coupons/') {
    return { pageType: '套餐/优惠专题', tier: 'B', targetChars: 5000, isFunctional: false }
  }
  if (url.startsWith('/clients/')) {
    return { pageType: '客户端教程/中心', tier: 'D', targetChars: 5000, isFunctional: false }
  }
  if (url.startsWith('/ai/')) {
    return { pageType: 'AI 专题', tier: 'B', targetChars: 5000, isFunctional: false }
  }
  if (url.startsWith('/guides/') || url.startsWith('/troubleshooting/') || url.startsWith('/safety/') || url === '/methodology/') {
    return { pageType: '教程/故障/技术百科', tier: 'E', targetChars: 5000, isFunctional: false }
  }
  return { pageType: '内容页面', tier: 'E', targetChars: 5000, isFunctional: false }
}

/**
 * 计算有效中文正文字符数：
 * 剔除 frontmatter、Vue/HTML 标签、Markdown 语法符号、URL、代码块符号与空白字符
 * 保留真实中文汉字、有效英文/数字正文词元（不含组件属性与 JSON 配置）
 */
function countEffectiveChars(body: string): number {
  let clean = body
  // Remove Vue component tags and their attributes (including FAQAccordion JSON props — counted separately if needed, or strip raw JSON syntax)
  clean = clean.replace(/<[A-Z][A-Za-z0-9]*[^>]*\/>/g, ' ')
  clean = clean.replace(/<[^>]+>/g, ' ')
  // Remove markdown URLs keep anchor text
  clean = clean.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  // Remove code fences markers
  clean = clean.replace(/```[a-zA-Z0-9_-]*/g, '')
  // Remove markdown formatting chars
  clean = clean.replace(/[#>*`|_~\-]/g, ' ')
  // Count CJK characters + alphanumeric words/numbers
  const cjk = (clean.match(/[\u4e00-\u9fff]/g) || []).length
  const asciiWords = (clean.match(/[A-Za-z0-9]+/g) || []).length
  return cjk + asciiWords
}

const audits: PageAudit[] = []
const paragraphMap = new Map<string, string[]>()

function walk(dir: string) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walk(full)
    } else if (entry.name.endsWith('.md')) {
      const raw = fs.readFileSync(full, 'utf-8')
      const rel = path.relative(docsDir, full).replace(/\\/g, '/')
      const url =
        rel === 'index.md'
          ? '/'
          : rel.endsWith('/index.md')
            ? '/' + rel.slice(0, -'index.md'.length)
            : '/' + rel.replace(/\.md$/, '/')

      const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
      const fm = fmMatch ? fmMatch[1] : ''
      const body = fmMatch ? raw.slice(fmMatch[0].length) : raw

      const title = (fm.match(/^title:\s*(.+)$/m)?.[1] || '').trim()
      const description = (fm.match(/^description:\s*(.+)$/m)?.[1] || '').trim()
      const updatedAt = (fm.match(/^updatedAt:\s*(.+)$/m)?.[1] || '2026-12-28').trim()
      const primaryKeyword = (fm.match(/^primaryKeyword:\s*(.+)$/m)?.[1] || title.split('｜')[0] || '').trim()

      const { pageType, tier, targetChars, isFunctional } = classifyPage(url)
      const effectiveChars = countEffectiveChars(body)
      const h1Count = (body.match(/^#\s+.+$/gm) || []).length
      const h2Count = (body.match(/^##\s+.+$/gm) || []).length
      const h3Count = (body.match(/^###\s+.+$/gm) || []).length
      const internalLinks = (body.match(/\]\(\/[^)]+\)/g) || []).length
      const hasFaq = /FAQ|常见问题|FAQAccordion/i.test(body)

      const gap = isFunctional ? 0 : Math.max(0, targetChars - effectiveChars)
      const status: PageAudit['status'] = isFunctional
        ? 'FUNCTIONAL'
        : effectiveChars >= targetChars
          ? 'PASS'
          : 'NEEDS_EXPANSION'

      // Track long paragraphs (>80 chars) for duplicate detection
      const paras = body
        .split(/\r?\n\r?\n/)
        .map((p) => p.trim())
        .filter((p) => p.length > 80 && !p.startsWith('|') && !p.startsWith('<'))
      for (const p of paras) {
        const key = p.slice(0, 120)
        const list = paragraphMap.get(key) || []
        list.push(url)
        paragraphMap.set(key, list)
      }

      audits.push({
        pageId: url === '/' ? 'home' : url.replace(/^\/|\/$/g, '').replace(/\//g, '-'),
        url,
        filePath: `docs/${rel}`,
        title,
        description,
        pageType,
        tier,
        primaryKeyword,
        effectiveChars,
        targetChars,
        gap,
        h1Count,
        h2Count,
        h3Count,
        internalLinks,
        hasFaq,
        status,
        updatedAt
      })
    }
  }
}

walk(docsDir)
audits.sort((a, b) => a.tier.localeCompare(b.tier) || a.url.localeCompare(b.url))

const contentPages = audits.filter((a) => a.status !== 'FUNCTIONAL')
const passedPages = contentPages.filter((a) => a.status === 'PASS')
const pendingPages = contentPages.filter((a) => a.status === 'NEEDS_EXPANSION')
const totalChars = contentPages.reduce((s, a) => s + a.effectiveChars, 0)
const avgChars = contentPages.length ? Math.round(totalChars / contentPages.length) : 0
const duplicateGroups = Array.from(paragraphMap.entries()).filter(([, urls]) => urls.length > 1)

// 1. Write reports/content-inventory.md
const inventoryLines = [
  '# 2027梯子推荐榜｜全站内容资产盘点清单 (content-inventory)',
  '',
  `- **生成时间**：${new Date().toISOString().slice(0, 10)}`,
  `- **扫描页面总数**：${audits.length} 页（内容型页面 ${contentPages.length} 页，功能/辅助页 ${audits.length - contentPages.length} 页）`,
  `- **内容页已达标**：${passedPages.length} 页｜**待扩写**：${pendingPages.length} 页`,
  `- **内容页有效总字数**：${totalChars.toLocaleString()} 字｜**平均字数**：${avgChars.toLocaleString()} 字`,
  '',
  '| Tier | pageId | URL | 页面类型 | 主关键词 | 当前有效字数 | 目标字数 | 差距 | H2/H3 | 内链 | 状态 |',
  '|---|---|---|---|---|---:|---:|---:|---|---:|---|',
  ...audits.map(
    (a) =>
      `| ${a.tier} | \`${a.pageId}\` | \`${a.url}\` | ${a.pageType} | ${a.primaryKeyword.replace(/\|/g, ' ')} | ${a.effectiveChars} | ${a.targetChars || '—'} | ${a.gap || 0} | ${a.h2Count}/${a.h3Count} | ${a.internalLinks} | ${a.status} |`
  )
]
fs.writeFileSync(path.join(reportsDir, 'content-inventory.md'), inventoryLines.join('\n') + '\n', 'utf-8')

// 2. Write reports/content-length-report.md
const lengthLines = [
  '# 2027梯子推荐榜｜全站正文有效字数审计报告',
  '',
  `- **达标页面数**：${passedPages.length} / ${contentPages.length}`,
  `- **未达标页面数**：${pendingPages.length}`,
  `- **总有效正文字符数**：${totalChars.toLocaleString()}`,
  `- **平均有效正文字符数**：${avgChars.toLocaleString()}`,
  '',
  '## 已达标页面',
  ...(passedPages.length
    ? passedPages.map((a) => `- \`${a.url}\` — **${a.effectiveChars}** / ${a.targetChars} 字（${a.pageType}）`)
    : ['- 暂无']),
  '',
  '## 待扩写页面（按差距降序）',
  ...pendingPages
    .sort((a, b) => b.gap - a.gap)
    .map((a) => `- \`${a.url}\` — 当前 **${a.effectiveChars}** 字 / 目标 ${a.targetChars} 字（差距 **${a.gap}** 字，${a.pageType}）`)
]
fs.writeFileSync(path.join(reportsDir, 'content-length-report.md'), lengthLines.join('\n') + '\n', 'utf-8')

// 3. Write reports/content-quality-report.md
const qualityLines = [
  '# 2027梯子推荐榜｜全站内容质量与重复度审计报告',
  '',
  `- **扫描页面总数**：${audits.length}`,
  `- **内容页达标率**：${passedPages.length}/${contentPages.length} (${contentPages.length ? Math.round((passedPages.length / contentPages.length) * 100) : 0}%)`,
  `- **疑似跨页重复长段落组数**：${duplicateGroups.length}`,
  `- **缺少 FAQ 的内容页数**：${contentPages.filter((a) => !a.hasFaq).length}`,
  '',
  '## 跨页重复长段落检测（>80字）',
  ...(duplicateGroups.length
    ? duplicateGroups.slice(0, 30).map(([snippet, urls]) => `- 出现于 ${urls.length} 页（${urls.slice(0, 5).join(', ')}）：\`${snippet.replace(/\r?\n/g, ' ')}...\``)
    : ['- ✅ 未检出跨页重复长段落'])
]
fs.writeFileSync(path.join(reportsDir, 'content-quality-report.md'), qualityLines.join('\n') + '\n', 'utf-8')

console.log(
  `📊 Content Audit Complete: ${audits.length} pages scanned | Content pages: ${contentPages.length} | PASS: ${passedPages.length} | NEEDS_EXPANSION: ${pendingPages.length} | Total chars: ${totalChars} | Avg: ${avgChars} | Duplicate groups: ${duplicateGroups.length}`
)
