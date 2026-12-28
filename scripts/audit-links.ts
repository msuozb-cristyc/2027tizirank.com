import fs from 'node:fs'
import path from 'node:path'

const docsDir = path.resolve(process.cwd(), 'docs')
const validRoutes = new Set<string>(['/'])
const mdFiles: string[] = []

function collect(dir: string) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      collect(full)
    } else if (entry.name.endsWith('.md')) {
      mdFiles.push(full)
      const rel = path.relative(docsDir, full).replace(/\\/g, '/')
      if (rel === 'index.md') {
        validRoutes.add('/')
      } else if (rel.endsWith('/index.md')) {
        const route = '/' + rel.slice(0, -'/index.md'.length)
        validRoutes.add(route)
        validRoutes.add(route + '/')
      } else {
        const route = '/' + rel.slice(0, -'.md'.length)
        validRoutes.add(route)
        validRoutes.add(route + '/')
      }
    }
  }
}

collect(docsDir)

const broken: string[] = []
const linkRegex = /\[[^\]]*\]\((\/[^)#?\s]*)/g

for (const file of mdFiles) {
  const rel = path.relative(docsDir, file)
  const content = fs.readFileSync(file, 'utf-8')
  let m: RegExpExecArray | null
  while ((m = linkRegex.exec(content)) !== null) {
    const target = m[1]
    if (!validRoutes.has(target)) {
      broken.push(`${rel} -> ${target}`)
    }
  }
}

if (broken.length > 0) {
  console.error('❌ Internal link audit failed:')
  for (const b of broken) console.error('  -', b)
  process.exit(1)
}

console.log(`✅ Internal link audit passed: ${mdFiles.length} Markdown files checked, 0 broken internal links.`)
