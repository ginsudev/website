import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const BASE_URL = 'https://noahlittle.net'
const packagesPath = resolve('public/repo/packageInfo/packages.json')
const outputPath = resolve('dist/sitemap.xml')

const packageIds = JSON.parse(readFileSync(packagesPath, 'utf8'))

const urls = [
  '/',
  '/repo',
  '/gushi',
  '/subatomic',
  '/privacy',
  '/jinsb',
  ...packageIds.flatMap((id) => [
    `/depiction/${encodeURIComponent(id)}`,
    `/versions/${encodeURIComponent(id)}`
  ])
]

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((path) => `  <url><loc>${BASE_URL}${path}</loc></url>`),
  '</urlset>',
  ''
].join('\n')

writeFileSync(outputPath, xml, 'utf8')
console.log(`Generated sitemap.xml with ${urls.length} URLs`)
