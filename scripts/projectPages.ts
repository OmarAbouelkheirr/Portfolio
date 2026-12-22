import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin, ResolvedConfig } from 'vite'
import { projects } from '../src/data/projectCatalog.ts'

const SITE_URL = 'https://3mora.tech'
const AUTHOR = 'Omar Abouelkheir'

function escapeAttr(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function setMeta(html: string, attr: 'name' | 'property', key: string, value: string) {
  const pattern = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`)
  if (!pattern.test(html)) throw new Error(`projectPages: <meta ${attr}="${key}"> not found in index.html`)
  return html.replace(pattern, `$1${escapeAttr(value)}$2`)
}

function renderProjectPage(template: string, project: (typeof projects)[number], hasOgImage: boolean) {
  const url = `${SITE_URL}/projects/${project.id}`
  const title = `${project.title} · ${AUTHOR}`
  const image = hasOgImage ? `${SITE_URL}/og/${project.id}.jpg` : `${SITE_URL}/og-image.jpg`

  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
  html = setMeta(html, 'name', 'description', project.summary)
  html = setMeta(html, 'property', 'og:type', 'article')
  html = setMeta(html, 'property', 'og:title', title)
  html = setMeta(html, 'property', 'og:description', project.summary)
  html = setMeta(html, 'property', 'og:url', url)
  html = setMeta(html, 'property', 'og:image', image)
  html = setMeta(html, 'property', 'og:image:alt', title)
  html = setMeta(html, 'name', 'twitter:image', image)

  // Crawlers without JavaScript still get the project name and summary.
  return html.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript>
      <div style="padding: 2rem; color: #fff; background: #0b0d10;">
        <h1>${escapeAttr(project.title)}</h1>
        <p>${escapeAttr(project.summary)}</p>
        <p><a href="/" style="color: #c9a86a;">${AUTHOR} — Software Engineer</a></p>
      </div>
    </noscript>`,
  )
}

function renderSitemap() {
  const urls = [
    `  <url><loc>${SITE_URL}/</loc><priority>1.0</priority></url>`,
    ...projects.map((project) => `  <url><loc>${SITE_URL}/projects/${project.id}</loc><priority>0.8</priority></url>`),
  ]
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

/**
 * After the build, writes dist/projects/<id>.html for every project with its own
 * title, description, canonical URL and share image, so links shared on LinkedIn,
 * WhatsApp, etc. preview the project instead of the home page. Also writes sitemap.xml.
 */
export function projectPages(): Plugin {
  let config: ResolvedConfig
  return {
    name: 'project-pages',
    apply: 'build',
    configResolved(resolved) {
      config = resolved
    },
    closeBundle() {
      const outDir = join(config.root, config.build.outDir)
      const template = readFileSync(join(outDir, 'index.html'), 'utf-8')
      for (const project of projects) {
        const hasOgImage = existsSync(join(config.publicDir, 'og', `${project.id}.jpg`))
        // projects/<id>.html is served at /projects/<id> without a trailing-slash redirect.
        mkdirSync(join(outDir, 'projects'), { recursive: true })
        writeFileSync(join(outDir, 'projects', `${project.id}.html`), renderProjectPage(template, project, hasOgImage))
      }
      writeFileSync(join(outDir, 'sitemap.xml'), renderSitemap())
    },
  }
}
