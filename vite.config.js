import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { home, notFound, pages } from './src/data/pages.js'

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/* Writes dist/impressum.html, dist/kontakt.html … so that every page opens by
   its own address even when the host has no rewrite rule to index.html. */
function pageFiles() {
  let out
  return {
    name: 'page-files',
    apply: 'build',
    configResolved(config) {
      out = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const index = readFileSync(resolve(out, 'index.html'), 'utf8')
      const swap = (html, pattern, value) => {
        if (!pattern.test(html)) throw new Error(`index.html: ${pattern} not found`)
        return html.replace(pattern, (_, before, after) => before + escape(value) + after)
      }
      const write = (file, { title, description }) => {
        let html = swap(index, /(<title>)[^<]*(<\/title>)/, title)
        html = swap(html, /(<meta name="description" content=")[^"]*(")/, description)
        html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, title)
        html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, description)
        writeFileSync(resolve(out, file), html)
      }
      for (const [path, page] of Object.entries(pages)) write(`${path.slice(1)}.html`, page)
      write('404.html', { ...home, ...notFound })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageFiles()],
})
