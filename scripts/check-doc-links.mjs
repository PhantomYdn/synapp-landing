import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve('dist')
const docs = resolve(root, 'docs')
const files = (await readdir(docs)).filter((name) => name.endsWith('.html'))
const cache = new Map()
async function htmlAt(pathname) {
  const path = resolve(root, `.${pathname}${pathname.endsWith('/') ? 'index.html' : ''}`)
  assert.ok(path.startsWith(`${root}/`), `Link escapes output: ${pathname}`)
  if (!cache.has(path)) {
    let html
    try { html = await readFile(path, 'utf8') } catch {
      html = await readFile(`${path}.html`, 'utf8')
    }
    cache.set(path, html)
  }
  return cache.get(path)
}
let checked = 0
const broken = []
for (const file of files) {
  const source = new URL(`/docs/${file}`, 'https://build.local')
  const html = await htmlAt(source.pathname)
  for (const [, raw] of html.matchAll(/href="([^"]+)"/g)) {
    const target = new URL(raw.replaceAll('&amp;', '&'), source)
    if (target.origin !== source.origin || !target.pathname.startsWith('/docs/')) continue
    if (/\.(?:css|js|svg|png|ico|woff2?)$/.test(target.pathname)) continue
    const destination = await htmlAt(decodeURIComponent(target.pathname))
    if (target.hash) {
      const id = decodeURIComponent(target.hash.slice(1))
      if (!destination.includes(`id="${id}"`)) broken.push(`Missing anchor ${raw} in ${file}`)
    }
    checked++
  }
}
assert.deepEqual(broken, [], 'Broken documentation anchors')
console.log(`Documentation links passed: ${checked} links across ${files.length} rendered pages.`)
