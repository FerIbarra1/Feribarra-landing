import { createElement } from "react"
import { renderToString } from "react-dom/server"
import App from "@/App"
import type { Route } from "@/lib/routes"
import { buildHead, buildSitemap } from "@/lib/seo"

// Punto de entrada del build de servidor (vite build --ssr). Lo importa
// scripts/prerender.mjs para escribir el HTML de cada ruta en dist/.
export { ROUTES } from "@/lib/routes"
export { buildSitemap }

export function render(route: Route) {
    return {
        html: renderToString(createElement(App, { route })),
        head: buildHead(route),
    }
}
