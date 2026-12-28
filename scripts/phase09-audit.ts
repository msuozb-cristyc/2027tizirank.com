import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { GUIDE_ARTICLES } from '../data/guides'
import { TROUBLE_ARTICLES } from '../data/troubleshooting'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DOCS = path.join(ROOT, 'docs')
const REPORTS = path.join(ROOT, 'reports')

const AI_CLICHES = [
  /核心结论/,
  /并非[\s\S]{0,40}?而是/,
  /值得注意的是/,
  /综上所述/,
  /总而言之/,
  /归根结底/,
  /至关重要/,
  /底层逻辑/,
  /深度解答/,
  /深度排障/
]

interface AuditRow {
  id: string
  url: string
  filePath: string
  exists: boolean
  title: string
  description: string
  primaryKeyword: string
  h1Count: number
  h2Count: number
  faqCount: number
  internalLinks: number
  effectiveChars: number
  clicheHits: string[]
  pass3000: boolean
}

function stripToEffectiveBody(raw: string): string {
  let text = raw.replace(/^---[\s\S]*?---\s*/m, '')
  text = text.replace(/```[\s\S]*?```/g, ' ')
  text = text.replace(/`[^`]*`/g, ' ')
  text = text.replace(/<[A-Z][A-Za-z0-9]*[^>]*\/>/g, ' ')
  text = text.replace(/<[^>]+>/g, ' ')
  text = text.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
  text = text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  text = text.replace(/https?:\/\/\S+/g, ' ')
  text = text.replace(/[#>*_\-|~]+/g, ' ')
  text = text.replace(/\s+/g, '')
  return text
}

function parseFrontmatter(raw: string): Record<string, string> {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) return {}
  const out: Record<string, string> = {}
  for (const line of m[1].split(/\r?\n/)) {
    const idx = line.indexOf(':')
    if (idx > 0) {
      out[line.slice(0, idx).trim()] = line.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '')
    }
  }
  return out
}

function auditArticle(meta: { id: string; url: string; primaryKeyword: string }): AuditRow {
  const rel = meta.url.replace(/^\/|\/$/g, '')
  const fp = path.join(DOCS, rel, 'index.md')
  if (!fs.existsSync(fp)) {
    return {
      id: meta.id,
      url: meta.url,
      filePath: fp,
      exists: false,
      title: '',
      description: '',
      primaryKeyword: meta.primaryKeyword,
      h1Count: 0,
      h2Count: 0,
      faqCount: 0,
      internalLinks: 0,
      effectiveChars: 0,
      clicheHits: [],
      pass3000: false
    }
  }

  const raw = fs.readFileSync(fp, 'utf-8')
  const fm = parseFrontmatter(raw)
  const bodyNoFm = raw.replace(/^---[\s\S]*?---\s*/m, '')
  const bodyNoCode = bodyNoFm.replace(/```[\s\S]*?```/g, '')

  const h1Count = (bodyNoCode.match(/^# [^\n]+/gm) || []).length
  const h2Count = (bodyNoCode.match(/^## [^\n]+/gm) || []).length
  const faqSection = bodyNoCode.split(/^## .*?(?:FAQ|常见问题|常见疑问)/im)[1] || ''
  const faqCount = (faqSection.match(/^### [^\n]+/gm) || []).length
  const internalLinks = (bodyNoCode.match(/\]\(\/[^)]+\)/g) || []).length
  const effectiveChars = stripToEffectiveBody(raw).length
  const clicheHits = AI_CLICHES.filter((re) => re.test(raw)).map((re) => re.source)

  return {
    id: meta.id,
    url: meta.url,
    filePath: fp,
    exists: true,
    title: fm.title || '',
    description: fm.description || '',
    primaryKeyword: fm.primaryKeyword || meta.primaryKeyword,
    h1Count,
    h2Count,
    faqCount,
    internalLinks,
    effectiveChars,
    clicheHits,
    pass3000: effectiveChars >= 3000
  }
}

function writeSectionReports(prefix: 'tutorial' | 'troubleshooting', label: string, rows: AuditRow[]) {
  const existing = rows.filter((r) => r.exists)
  const passed = rows.filter((r) => r.pass3000)
  const avg = existing.length
    ? Math.round(existing.reduce((s, r) => s + r.effectiveChars, 0) / existing.length)
    : 0
  const totalCliches = rows.reduce((s, r) => s + r.clicheHits.length, 0)

  const inventoryMd = [
    `# 2027梯子推荐榜｜${label}资产盘点报告`,
    '',
    `- **规划总数**：${rows.length}`,
    `- **已创建**：${existing.length}`,
    `- **3000字达标**：${passed.length}/${rows.length}`,
    `- **平均有效字符**：${avg}`,
    `- **AI 套话命中**：${totalCliches}`,
    '',
    '| ID | URL | 有效字符 | 达标 | H1 | H2 | FAQ | 内链 | AI套话 |',
    '|---|---|---:|---|---:|---:|---:|---:|---:|',
    ...rows.map(
      (r) =>
        `| ${r.id} | ${r.url} | ${r.effectiveChars} | ${r.pass3000 ? 'PASS' : 'SHORT'} | ${r.h1Count} | ${r.h2Count} | ${r.faqCount} | ${r.internalLinks} | ${r.clicheHits.length} |`
    )
  ].join('\n')

  const lengthMd = [
    `# ${label}正文长度报告`,
    '',
    ...rows.map(
      (r) =>
        `- \`${r.url}\`: **${r.effectiveChars}** 字（目标 3000，${r.pass3000 ? '达标' : `差 ${3000 - r.effectiveChars} 字`}）`
    )
  ].join('\n')

  const keywordMd = [
    `# ${label}关键词归属映射表`,
    '',
    '| URL | 主关键词 | Title |',
    '|---|---|---|',
    ...rows.map((r) => `| ${r.url} | ${r.primaryKeyword} | ${r.title} |`)
  ].join('\n')

  fs.mkdirSync(REPORTS, { recursive: true })
  fs.writeFileSync(path.join(REPORTS, `${prefix}-inventory.md`), inventoryMd, 'utf-8')
  fs.writeFileSync(path.join(REPORTS, `${prefix}-length-report.md`), lengthMd, 'utf-8')
  fs.writeFileSync(path.join(REPORTS, `${prefix}-keyword-map.md`), keywordMd, 'utf-8')

  return { existing: existing.length, passed: passed.length, avg, totalCliches }
}

const tutorialRows = GUIDE_ARTICLES.map(auditArticle)
const troubleRows = TROUBLE_ARTICLES.map(auditArticle)

const tStats = writeSectionReports('tutorial', '教程中心', tutorialRows)
const fStats = writeSectionReports('troubleshooting', '故障排查中心', troubleRows)

// Check duplicate keywords across all 60
const kwMap = new Map<string, string[]>()
for (const r of [...tutorialRows, ...troubleRows]) {
  const k = r.primaryKeyword.trim().toLowerCase()
  if (!k) continue
  kwMap.set(k, [...(kwMap.get(k) || []), r.url])
}
const dupKeywords = [...kwMap.entries()].filter(([, urls]) => urls.length > 1)

console.log(
  `📘 Tutorials: ${tStats.existing}/${tutorialRows.length} created | ${tStats.passed} >= 3000 chars | avg ${tStats.avg} | cliches ${tStats.totalCliches}`
)
console.log(
  `🛠️ Troubleshooting: ${fStats.existing}/${troubleRows.length} created | ${fStats.passed} >= 3000 chars | avg ${fStats.avg} | cliches ${fStats.totalCliches}`
)
console.log(`🔑 Duplicate primary keywords: ${dupKeywords.length}`)
if (dupKeywords.length) {
  for (const [k, urls] of dupKeywords) console.log(`   - "${k}": ${urls.join(', ')}`)
}

const shortRows = [...tutorialRows, ...troubleRows].filter((r) => !r.pass3000)
if (shortRows.length) {
  console.log(`⚠️ Under 3000 chars (${shortRows.length}):`)
  for (const r of shortRows) console.log(`   - ${r.url}: ${r.effectiveChars} chars (exists=${r.exists})`)
}
const clicheRows = [...tutorialRows, ...troubleRows].filter((r) => r.clicheHits.length > 0)
if (clicheRows.length) {
  console.log(`⚠️ AI cliche hits (${clicheRows.length} files):`)
  for (const r of clicheRows) console.log(`   - ${r.url}: ${r.clicheHits.join(', ')}`)
}
