import { en } from "@/i18n/en"
import { es } from "@/i18n/es"
import type { Dict, Lang } from "@/i18n/context"
import { ROUTES, alternateRoute, routeFor } from "@/lib/routes"
import type { Route } from "@/lib/routes"
import {
  EMAIL,
  EMPLOYER,
  GITHUB_URL,
  LAST_UPDATED,
  LINKEDIN_URL,
  NAME,
  SITE_URL,
} from "@/lib/site"

// Todo lo que vive en <head> y que depende de la página: título, descripción,
// canonical, hreflang, Open Graph, Twitter y JSON-LD. Se ejecuta solo en el
// build (scripts/prerender.mjs) y devuelve HTML como texto.

const dictionaries: Record<Lang, Dict> = { es, en }

const OG_IMAGE: Record<Lang, string> = {
  es: `${SITE_URL}/og.png`,
  en: `${SITE_URL}/og-en.png`,
}

const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`

export const urlOf = (route: Route) => `${SITE_URL}${route.path}`

/** Escapa texto para meterlo en un atributo o nodo HTML. */
const esc = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")

/** JSON para <script>: «<» escapado para que nada pueda cerrar la etiqueta. */
const jsonLd = (data: unknown) => JSON.stringify(data).replaceAll("<", "\\u003c")

const AREA_SERVED = [
  { "@type": "City", name: "Hermosillo" },
  { "@type": "AdministrativeArea", name: "Sonora" },
  { "@type": "Country", name: "Mexico" },
  { "@type": "Country", name: "United States" },
]

function person(d: Dict, lang: Lang) {
  const servicesUrl = urlOf(routeFor("services", lang))
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: NAME,
    givenName: "Fernando",
    familyName: "Ibarra",
    alternateName: "feribarra",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/fernando-square.jpg`,
    jobTitle: d.seo.jobTitle,
    description: d.seo.about,
    // Sin teléfono a propósito: el JSON-LD lo leen los scrapers de spam.
    email: `mailto:${EMAIL}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hermosillo",
      addressRegion: "Sonora",
      addressCountry: "MX",
    },
    worksFor: { "@type": "Organization", name: EMPLOYER.name, url: EMPLOYER.url },
    hasOccupation: {
      "@type": "Occupation",
      name: d.seo.occupation,
      occupationLocation: { "@type": "City", name: "Hermosillo" },
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: d.credentials.education.school,
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: d.credentials.education.degree,
    },
    knowsLanguage: ["es", "en"],
    knowsAbout: [
      "NestJS", "Spring Boot", "Java", "Node.js", "TypeScript", "Microservices",
      "RabbitMQ", "Redis", "PostgreSQL", "Oracle", "SQL Server", "Prisma",
      "React", "Next.js", "Angular", "Docker", "Terraform",
    ],
    sameAs: [GITHUB_URL, LINKEDIN_URL],
    makesOffer: d.services.offers.items.map((item) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: item.title,
        description: item.desc,
        url: servicesUrl,
      },
    })),
  }
}

function website(d: Dict) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: NAME,
    alternateName: "feribarra.dev",
    description: d.seo.home.description,
    inLanguage: ["es", "en"],
    publisher: { "@id": PERSON_ID },
  }
}

function homeGraph(route: Route, d: Dict) {
  const url = urlOf(route)
  return [
    website(d),
    {
      "@type": "ProfilePage",
      "@id": `${url}#profilepage`,
      url,
      name: d.seo.home.title,
      inLanguage: route.lang,
      dateModified: LAST_UPDATED,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: person(d, route.lang),
    },
  ]
}

function servicesGraph(route: Route, d: Dict) {
  const url = urlOf(route)
  const homeUrl = urlOf(routeFor("home", route.lang))
  return [
    website(d),
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: d.seo.services.title,
      description: d.seo.services.description,
      inLanguage: route.lang,
      dateModified: LAST_UPDATED,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: d.nav.start, item: homeUrl },
        { "@type": "ListItem", position: 2, name: d.nav.services, item: url },
      ],
    },
    ...d.services.offers.items.map((item) => ({
      "@type": "Service",
      "@id": `${url}#${item.id}`,
      name: item.title,
      serviceType: item.title,
      description: item.desc,
      url,
      inLanguage: route.lang,
      provider: { "@type": "Person", "@id": PERSON_ID, name: NAME, url: homeUrl },
      areaServed: AREA_SERVED,
    })),
  ]
}

function structuredData(route: Route, d: Dict) {
  return {
    "@context": "https://schema.org",
    "@graph": route.page === "services" ? servicesGraph(route, d) : homeGraph(route, d),
  }
}

/** El contenido de <head> propio de una ruta, como HTML. */
export function buildHead(route: Route): string {
  const d = dictionaries[route.lang]
  const page = d.seo[route.page]
  const url = urlOf(route)
  const image = OG_IMAGE[route.lang]
  const alternate = alternateRoute(route)

  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<meta name="author" content="${NAME}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<link rel="canonical" href="${url}" />`,
    ...ROUTES.filter((r) => r.page === route.page).map(
      (r) => `<link rel="alternate" hreflang="${r.lang}" href="${urlOf(r)}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${urlOf(routeFor(route.page, "es"))}" />`,
    // Open Graph / Twitter: las URLs de imagen van absolutas, los scrapers no resuelven rutas relativas.
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:site_name" content="${NAME}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(d.seo.imageAlt)}" />`,
    `<meta property="og:locale" content="${d.seo.ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${dictionaries[alternate.lang].seo.ogLocale}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${jsonLd(structuredData(route, d))}</script>`,
  ]

  return tags.join("\n  ")
}

/** sitemap.xml con las alternas de idioma de cada página. */
export function buildSitemap(): string {
  const entries = ROUTES.map((route) => {
    const alternates = ROUTES.filter((r) => r.page === route.page)
      .map(
        (r) =>
          `    <xhtml:link rel="alternate" hreflang="${r.lang}" href="${urlOf(r)}" />`,
      )
      .concat(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${urlOf(routeFor(route.page, "es"))}" />`,
      )
      .join("\n")
    return `  <url>\n    <loc>${urlOf(route)}</loc>\n    <lastmod>${LAST_UPDATED}</lastmod>\n${alternates}\n  </url>`
  })

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`
}
