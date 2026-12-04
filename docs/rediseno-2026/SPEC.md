# Rediseño 2026 · feribarra.dev

Especificación para implementar el rediseño en este repositorio. La fuente visual es el canvas de diseño (`design/Main.dc.html`, `design/Brand.dc.html`); este documento manda cuando haya diferencia.

## 0. Reglas que no se rompen

- **La carrera se escribe exactamente así:** «Ingeniería en Sistemas Computacionales», Tecnológico Nacional de México, Campus Hermosillo, ago 2017 – dic 2024, **titulado**. En inglés: «Bachelor's Degree in Computer Systems Engineering (Ingeniería en Sistemas Computacionales)». No la cambies a «Ingeniería de Software» ni a nada parecido.
- **Nada del VPS ni de hosting / renta de servidores** en el sitio (ni vps-edge, ni Caddy, ni PanelVPS).
- **Proyectos privados (Quálitas, Promass):** solo el resumen de qué resuelven, como está en este documento. Sin código, sin nombres internos de servicios, sin capturas.
- Todo texto visible vive en `src/i18n/es.ts` y `src/i18n/en.ts` (el tipo `Dict` sale de `es`). No metas copy en los componentes.
- Tailwind 4 no usa `tailwind.config.js`: tokens, escala y utilidades van en `src/globals.css` (`@theme`, `@utility`).
- Sin `localStorage` nuevo salvo el que ya usa el tema. Sin dependencias pesadas de animación: CSS + `IntersectionObserver` (ya existe `src/hooks/use-in-view.ts`). Respeta `prefers-reduced-motion`.

## 1. Identidad

**Logo:** `<fi/>` (archivo `docs/rediseno-2026/brand/mark.svg`). Chevrons en color «muted», letras F e i en color de texto, punto de la i y diagonal en el acento. En la barra va el logo + «fernando**.**ibarra» (el punto en acento). Hazlo componente `Logo` con `currentColor`/variables para que cambie con el tema.

**Tipografía:** Geist (títulos 600 con `letter-spacing: -0.04em`, texto 400) y Geist Mono (etiquetas, fechas, stack, terminal). Usa `@fontsource/geist-sans` y `@fontsource/geist-mono` (o Google Fonts con `display=swap`).

**Color:** un solo acento violeta que cambia de tono por tema para mantener contraste AA.

| Token | Dark | Light |
|---|---|---|
| `--bg` | `#0A0A12` | `#F6F6FA` |
| `--surface` | `#12121C` | `#FFFFFF` |
| `--surface-2` | `#1A1A27` | `#EFEFF6` |
| `--border` | `#272739` | `#E1E1EC` |
| `--text` | `#EDEDF5` | `#111119` |
| `--muted` | `#A3A3BD` | `#55556E` |
| `--accent` | `#8B7BFF` | `#5B45E6` |
| `--accent-ink` (texto sobre acento) | `#0A0A12` | `#FFFFFF` |
| `--grid` (puntos de fondo) | `rgba(255,255,255,.07)` | `rgba(17,17,25,.08)` |
| verde de estado | `#34D399` | `#34D399` |

Tema oscuro por defecto; el toggle sol/luna ya existe (`theme-toggle.tsx`), solo reestilízalo. Mantén el script anti-flash de `index.html`.

## 2. Assets ya colocados

| Archivo | Uso |
|---|---|
| `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`, `public/icon-192.png`, `public/icon-512.png` | Favicons nuevos. Enlázalos en `index.html` (svg primero, ico de respaldo, apple-touch-icon) y crea `public/site.webmanifest` con los dos PNG, `theme_color: #0A0A12`. |
| `public/og.png` | Tarjeta Open Graph / Twitter nueva (1200×630). Ya reemplaza la anterior. |
| `public/cv/fernando-ibarra-cv-es.pdf`, `public/cv/fernando-ibarra-cv-en.pdf` | CV actualizados (mismo nombre, los links siguen funcionando). |
| `src/assets/profile/fernando.jpg` | Foto de perfil 4:5 para el hero. `fernando-square.jpg` es la versión cuadrada (para JSON-LD `image`). |
| `src/assets/projects/*.jpg` | Capturas reales de los sitios en vivo, 16:10: `pstextil`, `votometrica`, `videoremixes`, `wfacturas`, `realdeal`, `entrify`. Reemplazan a `src/assets/Proyecto*.png` y `src/assets/optimized/*` (bórralos si ya nadie los importa). |
| `docs/rediseno-2026/brand/mark.svg` | Logo vectorial. |

Actualiza también en `index.html`: `<title>`, meta description, OG/Twitter (título «Fernando Ibarra · Tech Lead, Backend & Full Stack»), y el JSON-LD `Person` (`jobTitle: "Tech Lead"`, `worksFor: Rocket Code`, `alumniOf` con el nombre exacto de la carrera arriba).

## 3. Estructura de la página (en orden)

Contenedor máximo 1200 px, padding lateral 24 px. Debe verse bien a 375 px.

1. **Nav fija** con blur: logo · Trabajo / Experiencia / Stack / Contacto · ES/EN (ya existe `language-toggle`) · toggle de tema · botón «CV» (descarga según idioma).
2. **Hero** sobre fondo de puntos (`radial-gradient` 1px, 28 px).
   - Pastilla «Disponible para proyectos freelance» con punto verde que pulsa.
   - H1: «Construyo los sistemas que mueven **crédito, pagos** y operación real.» (la parte en negritas en acento).
   - Párrafo: «Soy Fernando Ibarra, Tech Lead en Rocket Code desde Hermosillo, México. Diseño backends distribuidos con NestJS y Spring Boot, lidero equipos y llevo productos a producción con React, Next.js y Angular.»
   - Botones: «Ver el trabajo» (acento) y «Hablemos» (secundario). Línea mono con el stack.
   - Derecha: foto 4:5 con radio 28 px, anillo punteado girando lento detrás, y una tarjeta-terminal flotante (`~ fer --status` → rol tech lead, empresa Rocket Code, base Hermosillo, MX · remoto, cursor parpadeando).
3. **Franja de cifras** (4 columnas, cuentan hacia arriba con `use-count-up.ts` al entrar en vista): 4+ años en producción · 53 estrategias de pago tras un solo dispatcher · 11 microservicios NestJS con arquitectura hexagonal · 18 certificaciones.
4. **01 / Trabajo seleccionado** — tarjetas tipo bento (flex-wrap; destacada `flex: 2 1 620px`, normales `flex: 1 1 360px`). Etiqueta mono arriba, candado «Privado» cuando aplique, mini-visual hecho con divs, chips de tecnología.
   - **SICRED · Crédito digital de punta a punta** — «Rocket Code → Pink Elephant · Quálitas · 2026». Originar, analizar, autorizar y desembolsar créditos a la red comercial de una aseguradora; expediente digital con firma electrónica, verificación de identidad y consulta a Buró con consentimiento; trazabilidad para auditoría. Visual: pipeline Solicitud → Identidad → Buró → Dictamen → Firma → Desembolso con conectores animados. Cifra: «3–21 días → <24 h · objetivo del proceso». Chips: Java 21, Spring Boot, Angular, Oracle, OpenAPI, GCP.
   - **SGCG · Cuentas de gobierno** — «Pink Elephant · Quálitas». Administrador de cuentas y motor de automatización de flujos: alertas, reportes y paquete de auditoría, con infraestructura como código y CI de seguridad. Visual: 3 filas de alertas con punto de color. Chips: Java 21, Spring Boot, Angular, Oracle, Terraform, Docker.
   - **Plataforma de seguros multi-inquilino** — «Rocket Code → Promass · 2025–2026». Flota de microservicios para marcas minoristas nacionales; área: pagos, pólizas, reportes y documentos; una BD por inquilino resuelta desde el JWT. Visual: cuadrícula de 11 servicios con «pagos» resaltado + «53 estrategias · 4 métodos × 18 dominios». Chips: NestJS, RabbitMQ, Redis, Prisma, SQL Server, Keycloak.
   - **Punto Textil Mayoreo** — «Cliente propio · 2026 · En producción» (punto verde). Tienda en línea y consolas de operación: almacén, entregas, caja, kiosko en tablet, pantallas en tiempo real e impresión DTF, sincronizado con el ERP de las tiendas. Visual: Pedido → Almacén → Entregas → **Pago**. Chips: NestJS, Next.js 16, PostgreSQL, Prisma, Socket.IO, S3.
   - Debajo, una banda con 4 columnas de «otros sistemas»: Seguros (onboarding y servicio de pólizas para un bróker internacional), Retail (gestión de leads), Salud (API y dashboard para una aseguradora de vida), Documentos (hoja de aceptación digital).
   - Reutiliza/reemplaza `enterprise-case-section.tsx` y `metrics-section.tsx`; conserva la nota honesta de que es trabajo en equipo.
5. **02 / Sitios en vivo** — cuadrícula `repeat(auto-fit, minmax(300px, 1fr))`, 6 tarjetas con captura (zoom suave al hover), nombre, flecha ↗ y una línea:
   - Punto Textil Mayoreo — https://app.pstextil.com — Tienda de ropa y promocionales al mayoreo con consolas de operación.
   - Votométrica — https://www.votometrica.com — Inteligencia electoral en tiempo real con mapas por sección.
   - VR Remixes Pack — https://videoremixespacks.com — Record pool para DJs: audio, video y karaoke por suscripción.
   - WFacturas — https://wfacturas.com — Facturación y timbrado CFDI con autofactura.
   - RealDeal — https://www.realdealjc.com — Marketplace de compra y venta en varios países.
   - Entrify — https://www.entrify.mx — Control de acceso físico basado en identidad y QR.
   Links con `target="_blank" rel="noopener"`, imágenes `loading="lazy"` con `width/height`.
6. **03 / Experiencia** — lista con filas divididas por línea: fecha (mono) · empresa + puesto (acento) · resumen + stack (mono).
   - OCT 2026 — HOY · Rocket Code · Tech Lead — Lidero el desarrollo de plataformas para Quálitas como parte del equipo de Pink Elephant: crédito digital (SICRED) y gestión de cuentas de gobierno (SGCG), de la arquitectura a la entrega. · Java 21 · Spring Boot · Angular · Oracle · Terraform · GCP
   - NOV 2025 — NOV 2026 · Rocket Code · Senior Backend · asignado a Promass — Microservicios de una plataforma de seguros multi-inquilino para marcas minoristas nacionales: pagos dirigidos por mensajería, RPC con correlationId, transacciones atómicas y análisis de lógica legacy. · NestJS · RabbitMQ · Redis · Prisma · SQL Server · Docker
   - DIC 2023 — NOV 2025 · INOWU Development · Full Stack Developer — Aplicaciones web y APIs REST; sincronización entre sistemas legacy y plataformas cloud con procesos automatizados. · React · Next.js · NestJS · PostgreSQL
   - MAY 2023 — DIC 2024 · IGRTEC · Líder de React Native · antes React Native Developer — Entré como developer (prácticas, may–sep 2023) y pasé a liderar el departamento móvil: buenas prácticas, revisión de código y rendimiento de apps multiplataforma. · React Native · TypeScript · Git
   - 2026 — HOY · Independiente · Producto completo para cliente — Tienda en línea y consolas de operación para Punto Textil Mayoreo, de la base de datos al despliegue. · NestJS · Next.js · PostgreSQL · Prisma
7. **04 / Stack** — 4 tarjetas: Backend (NestJS, Spring Boot, Node.js, Java 21, REST · OpenAPI, WebSockets) · Frontend (React 19, Next.js 16, Angular, React Native, TypeScript, Tailwind) · Datos y mensajería (PostgreSQL, SQL Server, Oracle, Prisma, RabbitMQ, Redis · BullMQ) · Infra y calidad (Docker, Terraform, GCP, GitLab CI, GitHub Actions, Keycloak). Debajo, marquesina infinita: Clean Architecture / Hexagonal / DDD / Microservicios / Pagos / Multi-tenant / Event-driven / Legacy → Cloud.
8. **Credenciales** — 3 tarjetas: Formación (nombre exacto de la carrera, «titulado») · Certificaciones (3 Microsoft · LinkedIn + 15 DevTalles, botón «Ver las 18» que abre/expande la sección de certificaciones existente con sus imágenes) · CV (descargas ES / EN).
9. **05 / Contacto** — tarjeta grande con fondo de puntos: «¿Construimos algo?», texto corto, botón de correo en acento, LinkedIn y GitHub. Conserva el formulario de EmailJS existente (puede ir debajo o en un modal), reestilizado.
10. **Footer** — © 2026 Fernando Ibarra · Hermosillo, MX · «Volver arriba ↑».

El inglés (`en.ts`) es traducción fiel de todo lo anterior. Los nombres de empresas, productos y tecnologías no se traducen.

## 4. Animaciones

- Entrada del hero escalonada (`fade + translateY(18px)`, 0.8 s, `cubic-bezier(.2,.7,.2,1)`, retrasos de 80 ms).
- Secciones y tarjetas aparecen al entrar en vista (usa `use-in-view.ts`), una sola vez.
- Contadores de cifras con `use-count-up.ts`.
- Tarjetas: hover `translateY(-4px)`, borde en acento y sombra suave del color del acento.
- Pulso del punto «disponible», cursor de terminal parpadeando, anillo punteado girando (18 s), tarjeta-terminal flotando (6 s), conectores del pipeline avanzando, marquesina (38 s).
- Imágenes de sitios: `scale(1.04)` al hover.
- Todo dentro de `@media (prefers-reduced-motion: no-preference)` o desactivado con `reduce`.

## 5. Accesibilidad y calidad

- Contraste AA en ambos temas (los tokens ya lo cumplen; no uses colores más tenues para texto).
- Botones reales, `aria-label` en los de solo ícono, `alt` descriptivo en capturas («Captura de Votométrica»), foco visible.
- Objetivos táctiles ≥ 44 px.
- Debe pasar `pnpm lint` y `pnpm build` sin errores. Revisa a 375, 768 y 1440 px en dark y light.

## 6. Qué no tocar

- La lógica de i18n, el envío por EmailJS y el script de tema, salvo para reestilizar.
- No hagas commit ni push: deja los cambios listos para que Fernando los revise.
