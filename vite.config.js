import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { BASE, ROUTES, SITE } from './src/data.js'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function head({ path, title, description, image, noindex }) {
  const url = SITE + (path && `${path}/`)
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:url" content="${url}">`,
    image && `<meta property="og:image" content="${SITE}${image}">`,
    image && `<meta name="twitter:card" content="summary_large_image">`,
    noindex && `<meta name="robots" content="noindex">`,
  ].filter(Boolean).join('\n  ')
}

// Write one index.html per route so direct links work on GitHub Pages.
function staticRoutes() {
  let outDir
  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir },
    closeBundle() {
      const html = readFileSync(join(outDir, 'index.html'), 'utf8')
      const render = (route) => html.replace(/<title>.*<\/title>/, () => head(route))
      for (const route of ROUTES) {
        mkdirSync(join(outDir, route.path), { recursive: true })
        writeFileSync(join(outDir, route.path, 'index.html'), render(route))
      }
      writeFileSync(join(outDir, '404.html'),
        html.replace(/<title>.*<\/title>/, '<title>Page not found</title>\n  <meta name="robots" content="noindex">'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: BASE,
  plugins: [react(), staticRoutes()],
})
