import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * 2027 TiziRank IndexNow URL Submission Tool
 *
 * Security rule: Never hardcode or commit INDEXNOW_KEY to source control.
 * Usage:
 *   $env:INDEXNOW_KEY="your-32-char-hex-key"
 *   npx tsx scripts/indexnow-submit.ts
 *   npx tsx scripts/indexnow-submit.ts --urls https://2027tizirank.com/ https://2027tizirank.com/rankings/
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SITEMAP = path.join(ROOT, 'docs', '.vitepress', 'dist', 'sitemap.xml')
const LOG_FILE = path.join(ROOT, 'reports', 'indexnow-log.md')
const HOST = '2027tizirank.com'

function extractSitemapUrls(): string[] {
  if (!fs.existsSync(SITEMAP)) return []
  const xml = fs.readFileSync(SITEMAP, 'utf-8')
  const matches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
  return [...new Set(matches)]
}

function appendLog(entry: string) {
  fs.mkdirSync(path.dirname(LOG_FILE), { recursive: true })
  if (!fs.existsSync(LOG_FILE)) {
    fs.writeFileSync(
      LOG_FILE,
      '# IndexNow 提交日志（2027tizirank.com）\n\n| 时间 (UTC) | 状态 | 提交 URL 数 | 备注 |\n|---|---|---:|---|\n',
      'utf-8'
    )
  }
  fs.appendFileSync(LOG_FILE, `${entry}\n`, 'utf-8')
}

async function main() {
  const key = process.env.INDEXNOW_KEY?.trim()
  const now = new Date().toISOString()

  const urlsFlagIdx = process.argv.indexOf('--urls')
  const urls =
    urlsFlagIdx >= 0
      ? [...new Set(process.argv.slice(urlsFlagIdx + 1).filter((u) => u.startsWith(`https://${HOST}/`)))]
      : extractSitemapUrls()

  if (!key) {
    console.warn('⚠️ INDEXNOW_KEY environment variable is not set. Skipping live submission.')
    console.warn('   Deploy https://2027tizirank.com/<YOUR_KEY>.txt first, then set INDEXNOW_KEY and re-run.')
    appendLog(`| ${now} | NOT_RUN | 0 | 缺少 INDEXNOW_KEY 环境变量（未提交，需用户配置线上 Key 文件后执行） |`)
    return
  }

  if (urls.length === 0) {
    console.warn('⚠️ No valid URLs found to submit. Run `npm run build` first or pass `--urls`.')
    return
  }

  const payload = {
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList: urls
  }

  const endpoints = [
    { name: 'www.bing.com/indexnow', url: 'https://www.bing.com/indexnow' },
    { name: 'api.indexnow.org/indexnow', url: 'https://api.indexnow.org/indexnow' }
  ]

  for (const ep of endpoints) {
    try {
      const res = await fetch(ep.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload)
      })
      const statusText = `${res.status} ${res.statusText}`
      if (res.ok) {
        console.log(`✅ [${ep.name}] submitted ${urls.length} URLs (${statusText})`)
        appendLog(`| ${now} | PASS (${res.status}) | ${urls.length} | 成功提交至 ${ep.name} |`)
      } else {
        const body = await res.text()
        console.error(`❌ [${ep.name}] failed (${statusText}): ${body}`)
        appendLog(`| ${now} | FAIL (${res.status}) | ${urls.length} | ${ep.name}: ${body.slice(0, 120).replace(/\|/g, '/')} |`)
        process.exitCode = 1
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      console.error(`❌ [${ep.name}] network error: ${msg}`)
      appendLog(`| ${now} | ERROR | ${urls.length} | ${ep.name}: ${msg.slice(0, 120).replace(/\|/g, '/')} |`)
      process.exitCode = 1
    }
  }
}

main()
