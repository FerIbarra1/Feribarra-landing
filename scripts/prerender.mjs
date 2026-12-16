// Pre-renderiza cada ruta a HTML estático después de `vite build`.
//
// Entrada:  dist/index.html (la plantilla que dejó Vite, con los marcadores)
//           dist-ssr/entry-server.js (build de servidor: render, ROUTES, buildSitemap)
// Salida:   dist/<ruta>/index.html por página, más dist/sitemap.xml
//
// Sin esto el sitio llega como <div id="root"></div> y los bots que no ejecutan
// JavaScript (ChatGPT, Claude, Perplexity) no ven nada de contenido.
import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dist = path.join(root, "dist")

const { render, ROUTES, buildSitemap } = await import(
  pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href
)

const template = await readFile(path.join(dist, "index.html"), "utf8")

const HEAD = /<!--app-head-start-->[\s\S]*?<!--app-head-end-->/
const ROOT = "<!--app-html-->"
if (!HEAD.test(template) || !template.includes(ROOT)) {
  throw new Error("prerender: faltan los marcadores app-head-start/end o app-html en dist/index.html")
}

for (const route of ROUTES) {
  const { html, head } = render(route)

  const page = template
    .replace(/<html lang="[^"]*"/, `<html lang="${route.lang}"`)
    // Función de reemplazo: `$&` y `$1` dentro del HTML no se interpretan.
    .replace(HEAD, () => head)
    .replace(ROOT, () => html)

  // Si algo se rompe en silencio, que falle el build y no el posicionamiento.
  for (const needle of ["<h1", '<link rel="canonical"', "application/ld+json"]) {
    if (!page.includes(needle)) {
      throw new Error(`prerender: ${route.path} no contiene «${needle}»`)
    }
  }

  const dir = path.join(dist, route.path)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, "index.html"), page)
  console.log(`prerender  ${route.path.padEnd(16)} ${(page.length / 1024).toFixed(1)} kB`)
}

await writeFile(path.join(dist, "sitemap.xml"), buildSitemap())
console.log(`prerender  sitemap.xml      ${ROUTES.length} URLs`)
