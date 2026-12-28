import fs from 'node:fs'
import path from 'node:path'

const docsDir = path.resolve(process.cwd(), 'docs')
const errors: string[] = []
const titles = new Map<string, string>()

function walk(dir: string) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walk(full)
    } else if (entry.name.endsWith('.md')) {
      const content = fs.readFileSync(full, 'utf-8')
      const rel = path.relative(docsDir, full)
      const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
      if (!fmMatch) {
        errors.push(`Missing frontmatter: ${rel}`)
        continue
      }
      const fm = fmMatch[1]
      const titleMatch = fm.match(/^title:\s*(.+)$/m)
      const descMatch = fm.match(/^description:\s*(.+)$/m)
      const isHome = /^layout:\s*home$/m.test(fm)

      if (!titleMatch) errors.push(`Missing title in frontmatter: ${rel}`)
      else {
        const t = titleMatch[1].trim()
        if (titles.has(t)) errors.push(`Duplicate title "${t}" in ${rel} and ${titles.get(t)}`)
        titles.set(t, rel)
      }

      if (!descMatch) errors.push(`Missing description in frontmatter: ${rel}`)

      if (!isHome) {
        const body = content.slice(fmMatch[0].length).replace(/```[\s\S]*?```/g, '')
        const h1Matches = body.match(/^#\s+.+$/gm) || []
        if (h1Matches.length !== 1) {
          errors.push(`Expected exactly 1 H1 in ${rel}, found ${h1Matches.length}`)
        }
      }
    }
  }
}

walk(docsDir)

if (errors.length > 0) {
  console.error('❌ SEO audit failed:')
  for (const e of errors) console.error('  -', e)
  process.exit(1)
}

console.log(`✅ SEO audit passed: ${titles.size} Markdown pages verified with unique titles, descriptions, and single H1.`)
