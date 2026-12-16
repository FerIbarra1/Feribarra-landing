// Datos del sitio que no se traducen: contacto, enlaces y rutas de descarga.
// El texto visible vive en src/i18n/{es,en}.ts.

// Host canónico. Vercel redirige feribarra.dev → www.feribarra.dev, así que todo
// lo que apunta al sitio (canonical, sitemap, Open Graph, JSON-LD) usa www.
export const SITE_URL = "https://www.feribarra.dev"

// Fecha (ISO) de la última vez que cambió el contenido; alimenta `lastmod` del
// sitemap y `dateModified` del JSON-LD. Actualízala cuando edites el contenido.
export const LAST_UPDATED = "2026-12-16"

export const NAME = "Fernando Ibarra"
export const EMAIL = "fernandooibarra@gmail.com"
export const LINKEDIN_URL = "https://www.linkedin.com/in/feribarra1/"
export const GITHUB_URL = "https://github.com/Feribarra1"
export const EMPLOYER = { name: "Rocket Code", url: "https://therocketcode.com" }

export const CV = {
  es: { href: "/cv/fernando-ibarra-cv-es.pdf", file: "fernando-ibarra-cv-es.pdf" },
  en: { href: "/cv/fernando-ibarra-cv-en.pdf", file: "fernando-ibarra-cv-en.pdf" },
} as const
