import fs from 'node:fs'
import path from 'node:path'

const outDir = path.resolve(process.cwd(), 'docs/public/images/brands')
fs.mkdirSync(outDir, { recursive: true })

const logos = [
  {
    slug: 'edgenova',
    bg1: '#232323',
    bg2: '#0B0B0B',
    mark: '<path d="M14 15h20M14 24h13M14 33h20" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/><circle cx="33.5" cy="24" r="3.2" fill="#FFFFFF"/>'
  },
  {
    slug: 'jilianyun',
    bg1: '#2E2E2E',
    bg2: '#161616',
    mark: '<circle cx="19" cy="24" r="6.5" stroke="#FFFFFF" stroke-width="2.7"/><circle cx="29" cy="24" r="6.5" stroke="#FFFFFF" stroke-width="2.7" stroke-opacity="0.82"/>'
  },
  {
    slug: 'guangnianti',
    bg1: '#262626',
    bg2: '#131313',
    mark: '<path d="M14 32L24 14l10 18" stroke="#FFFFFF" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.5 26.5h11" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>'
  },
  {
    slug: 'yunjing',
    bg1: '#F3F3F1',
    bg2: '#E3E3DF',
    mark: '<rect x="13" y="13" width="22" height="22" rx="7" stroke="#171717" stroke-width="2.6"/><circle cx="24" cy="24" r="4.5" fill="#171717"/>'
  },
  {
    slug: 'yuntu',
    bg1: '#F3F3F1',
    bg2: '#E5E5E1',
    mark: '<path d="M13 29.5c0-4.6 3.7-8.3 8.3-8.3 1.1 0 2.1.2 3 .6a6.8 6.8 0 0 1 10.7 5.6c0 3.4-2.7 6.1-6.1 6.1H18.2c-2.9 0-5.2-1.7-5.2-4z" stroke="#171717" stroke-width="2.5" stroke-linejoin="round"/>'
  },
  {
    slug: 'kunpeng',
    bg1: '#2A2A2A',
    bg2: '#151515',
    mark: '<path d="M13 31c4.5-9 10.5-14 22-16-4 7-9 13-16 17l-6-1z" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round"/>'
  },
  {
    slug: 'sujie',
    bg1: '#F3F3F1',
    bg2: '#E4E4E0',
    mark: '<path d="M14 20h18l-5.5-5.5M34 28H16l5.5 5.5" stroke="#171717" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'
  },
  {
    slug: 'kuaili',
    bg1: '#282828',
    bg2: '#141414',
    mark: '<path d="M15 16l9 7 9-7-3 15.5-6 4.5-6-4.5L15 16z" stroke="#FFFFFF" stroke-width="2.5" stroke-linejoin="round"/>'
  },
  {
    slug: 'shunyun',
    bg1: '#F3F3F1',
    bg2: '#E4E4E0',
    mark: '<path d="M26 12L15 26h9l-2 10 11-14h-9l2-10z" stroke="#171717" stroke-width="2.5" stroke-linejoin="round"/>'
  },
  {
    slug: 'yunjiexian',
    bg1: '#262626',
    bg2: '#141414',
    mark: '<path d="M12 24h24" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/><path d="M16 18c4-4 12-4 16 0M16 30c4 4 12 4 16 0" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>'
  },
  {
    slug: 'dalaoyun',
    bg1: '#222222',
    bg2: '#101010',
    mark: '<path d="M14 31V17l5 5 5-7 5 7 5-5v14H14z" stroke="#FFFFFF" stroke-width="2.5" stroke-linejoin="round"/>'
  },
  {
    slug: 'huanqiuti',
    bg1: '#F3F3F1',
    bg2: '#E3E3DF',
    mark: '<circle cx="24" cy="24" r="11" stroke="#171717" stroke-width="2.5"/><ellipse cx="24" cy="24" rx="5" ry="11" stroke="#171717" stroke-width="2"/><path d="M13 24h22" stroke="#171717" stroke-width="2"/>'
  },
  {
    slug: 'shandianshu',
    bg1: '#292929',
    bg2: '#141414',
    mark: '<path d="M27 13L16 25h8l-3 10 11-12h-8l3-10z" fill="#FFFFFF"/>'
  },
  {
    slug: 'liulianyun',
    bg1: '#F3F3F1',
    bg2: '#E4E4E0',
    mark: '<polygon points="24,12 34,18 34,30 24,36 14,30 14,18" stroke="#171717" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="24" r="3.5" fill="#171717"/>'
  },
  {
    slug: 'shenxing',
    bg1: '#242424',
    bg2: '#111111',
    mark: '<path d="M14 30l10-14 10 14M18 30l6-8 6 8" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'
  }
]

for (const l of logos) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" role="img" aria-label="${l.slug} logo">
  <defs>
    <linearGradient id="g-${l.slug}" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${l.bg1}"/>
      <stop offset="100%" stop-color="${l.bg2}"/>
    </linearGradient>
  </defs>
  <rect width="48" height="48" rx="15" fill="url(#g-${l.slug})"/>
  ${l.mark}
</svg>\n`
  fs.writeFileSync(path.join(outDir, `${l.slug}.svg`), svg, 'utf-8')
}

console.log(`✅ Generated ${logos.length} SVG brand logos in docs/public/images/brands/`)
