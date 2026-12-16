// Build local, subsetted web fonts from Google Fonts (Fontshare equivalent for CJK).
// Usage: node scripts/build-fonts.mjs
import { readdir, readFile, mkdir, writeFile, stat, rm } from 'node:fs/promises'
import { join, extname } from 'node:path'

const root = process.cwd()
const srcDir = join(root, 'src')
const outDir = join(root, 'public', 'fonts')
const cssPath = join(srcDir, 'styles', 'fonts.css')

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const p = join(dir, entry.name)
    if (entry.isDirectory()) files.push(...(await walk(p)))
    else if (['.ts', '.tsx', '.html', '.md'].includes(extname(entry.name))) files.push(p)
  }
  return files
}

const files = [...(await walk(srcDir)), join(root, 'index.html')]
let corpus = ''
for (const f of files) corpus += '\n' + (await readFile(f, 'utf8'))

const ensure = new Set()
// printable ASCII, latin punctuation commonly used by the UI
for (let i = 32; i <= 126; i++) ensure.add(String.fromCharCode(i))
// CJK + punctuation actually used anywhere in source
for (const ch of corpus) {
  const cp = ch.codePointAt(0)
  if (cp > 126 && !/\s/.test(ch)) ensure.add(ch)
}
// extra glyphs used dynamically or desirable in fallback/aria labels
for (const ch of '，。、；：？！“”‘’（）《》〈〉「」『』【】—–−·…→←↑↓↗↘↖↙×÷±°№©®™') ensure.add(ch)

const cjkText = [...ensure].sort().join('')
const monoText = [...new Set([...Array.from({ length: 95 }, (_, i) => String.fromCharCode(i + 32)), ...'→←↑↓↗↘−–—…·×/'] )].join('')

const families = [
  { name: 'Noto Serif SC', query: 'Noto+Serif+SC:wght@500;600', text: cjkText, prefix: 'noto-serif-sc' },
  { name: 'Noto Sans SC', query: 'Noto+Sans+SC:wght@400;500', text: cjkText, prefix: 'noto-sans-sc' },
  { name: 'JetBrains Mono', query: 'JetBrains+Mono:wght@400;500', text: monoText, prefix: 'jetbrains-mono' },
]

await mkdir(outDir, { recursive: true })
const existing = await readdir(outDir)
for (const name of existing) {
  if (/^(noto-serif-sc|noto-sans-sc|jetbrains-mono)[.-]/.test(name)) await rm(join(outDir, name), { force: true })
}
const ua =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

let cssOut = `/* Subsetted locally from Google Fonts. Regenerate with: node scripts/build-fonts.mjs */\n`
for (const fam of families) {
  const url = `https://fonts.googleapis.com/css2?family=${fam.query}&display=swap&text=${encodeURIComponent(fam.text)}`
  console.log(`fetching ${fam.name} (${fam.text.length} chars)`)
  const res = await fetch(url, { headers: { 'User-Agent': ua } })
  if (!res.ok) throw new Error(`${fam.name}: ${res.status} ${await res.text()}`)
  const css = await res.text()
  const blocks = css.split('@font-face').slice(1)
  const downloaded = new Map()
  for (const block of blocks) {
    const weight = /font-weight:\s*([^;]+);/.exec(block)?.[1]?.trim() ?? '400'
    const urlMatch = /url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/.exec(block)
    if (!urlMatch) {
      console.warn('  could not find URL in', block.slice(0, 120))
      continue
    }
    const fontUrl = urlMatch[1]
    const ext = /format\('woff2'\)/.test(block) || /\.woff2(\?|$)/.test(fontUrl) ? 'woff2' : 'woff'
    let file = downloaded.get(fontUrl)
    if (!file) {
      file = `${fam.prefix}.${ext}`
      const resFont = await fetch(fontUrl, { headers: { 'User-Agent': ua } })
      if (!resFont.ok) throw new Error(`font download failed: ${fontUrl}`)
      const buf = Buffer.from(await resFont.arrayBuffer())
      await writeFile(join(outDir, file), buf)
      downloaded.set(fontUrl, file)
      console.log(`  ${file} ${(buf.length / 1024).toFixed(1)} KB (${fam.name})`)
    }
    cssOut += `@font-face {\n  font-family: '${fam.name}';\n  font-style: normal;\n  font-weight: ${weight};\n  font-display: swap;\n  src: url('/fonts/${file}') format('${ext === 'woff2' ? 'woff2' : 'woff'}');\n}\n\n`
  }
}

await writeFile(cssPath, cssOut)
const total = await Promise.all(
  (await readdir(outDir)).map(async (f) => (await stat(join(outDir, f))).size),
)
console.log(`wrote ${cssPath}; total font payload ${(total.reduce((a, b) => a + b, 0) / 1024).toFixed(0)} KB`)
