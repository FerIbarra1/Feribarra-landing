import type { Lang } from "@/i18n/context"

// Única fuente de verdad de las páginas: la leen el cliente (main.tsx), el
// render del servidor, el selector de idioma y el generador del sitemap.
// Cada URL termina en «/» (vercel.json fuerza trailingSlash) para que no haya
// dos direcciones por página.

export type PageId = "home" | "services"

export type Route = {
  path: string
  lang: Lang
  page: PageId
}

export const ROUTES: readonly Route[] = [
  { path: "/", lang: "es", page: "home" },
  { path: "/en/", lang: "en", page: "home" },
  { path: "/servicios/", lang: "es", page: "services" },
  { path: "/en/services/", lang: "en", page: "services" },
]

/** Ruta que corresponde a un pathname; si no hay coincidencia, la portada en español. */
export function findRoute(pathname: string): Route {
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`
  return ROUTES.find((r) => r.path === normalized) ?? ROUTES[0]
}

/** La misma página en el otro idioma (la propia ruta si no existe). */
export function alternateRoute(route: Route): Route {
  return ROUTES.find((r) => r.page === route.page && r.lang !== route.lang) ?? route
}

/** La misma página en un idioma concreto. */
export function routeFor(page: PageId, lang: Lang): Route {
  return ROUTES.find((r) => r.page === page && r.lang === lang) ?? ROUTES[0]
}
