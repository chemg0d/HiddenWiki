import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const output = 'docs/.vitepress/dist'
const base = `${(process.env.BASE_PATH || '').replace(/\/$/, '')}/`
const vietnamese = readdirSync('docs/guide').filter(file => file.endsWith('.md')).sort()
const english = readdirSync('docs/en/guide').filter(file => file.endsWith('.md')).sort()
assert.deepEqual(vietnamese, english, 'Both languages must have the same guide pages')

function htmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? htmlFiles(path) : path.endsWith('.html') ? [path] : []
  })
}

const pages = htmlFiles(output)
assert.equal(pages.length, vietnamese.length * 2 + 3, 'Expected translated guides, homepages and 404')

for (const file of pages) {
  const html = readFileSync(file, 'utf8')
  const pagePath = relative(output, file).replaceAll('\\', '/')
  const pageUrl = new URL(`${base}${pagePath}`, 'https://wiki.example')
  assert(html.includes(`<html lang="${pagePath.startsWith('en/') ? 'en' : 'vi'}"`), `Wrong language: ${file}`)
  for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = new URL(href, pageUrl)
    if (target.origin !== pageUrl.origin || href.startsWith('#')) continue
    assert(target.pathname.startsWith(base), `Link escapes base path: ${file} -> ${href}`)
    let path = decodeURIComponent(target.pathname.slice(base.length))
    if (!path || path.endsWith('/')) path += 'index.html'
    assert(existsSync(join(output, path)), `Missing local target: ${file} -> ${href}`)
  }
}

console.log(`Checked ${pages.length} HTML pages: locale parity, language tags, local links and assets at ${base}`)
