import { readFileSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const SITE_URL = 'https://bhairam.in'
const LASTMOD = new Date().toISOString().slice(0, 10)

const staticRoutes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/configurator', changefreq: 'weekly', priority: '0.9' },
  { path: '/shop', changefreq: 'weekly', priority: '0.9' },
  { path: '/rooms', changefreq: 'monthly', priority: '0.8' },
  { path: '/inspiration', changefreq: 'monthly', priority: '0.7' },
  { path: '/enquiry', changefreq: 'monthly', priority: '0.7' },
]

// Extract product IDs directly from src/data/products.ts so sitemap stays synced with catalogue
const productsSource = readFileSync(resolve(ROOT, 'src/data/products.ts'), 'utf8')
const productIds = [...productsSource.matchAll(/^\s{2,4}id:\s*'([^']+)'/gm)].map((m) => m[1])

if (productIds.length === 0) {
  throw new Error('No product IDs found in src/data/products.ts')
}

const urls = [
  ...staticRoutes,
  ...productIds.map((id) => ({
    path: `/product/${id}`,
    changefreq: 'weekly',
    priority: '0.8',
  })),
]

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

const entries = urls
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(`${SITE_URL}${entry.path}`)}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
  )
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`

writeFileSync(resolve(ROOT, 'public/sitemap.xml'), xml, 'utf8')
console.log(`Generated public/sitemap.xml with ${urls.length} URLs (${productIds.length} products).`)
