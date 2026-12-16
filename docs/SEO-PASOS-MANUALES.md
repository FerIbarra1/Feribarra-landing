# SEO: lo que se hace fuera del código

El código ya deja el sitio legible para Google y para los bots de IA (ver
«SEO and pre-rendering» en el README). Lo que sigue no se puede hacer desde el
repo y es lo que más pesa para búsquedas como «desarrollador freelance en
Hermosillo». Van en orden de impacto.

**Expectativa realista:** por tu nombre sales en semanas; por búsquedas genéricas
locales tarda meses y depende más de tus perfiles y de quién te enlaza que del
sitio. ChatGPT te cita si estás indexado en Google/Bing y si otros sitios hablan
de ti con el mismo nombre. No hay forma de «forzarlo».

## 0. Publicar

Haz push y deja que Vercel despliegue. Comprueba en producción:

```bash
curl -s https://www.feribarra.dev/servicios/ | grep -o "<h1[^>]*>.\{0,80\}"   # debe traer texto
curl -s https://www.feribarra.dev/sitemap.xml | grep -c "<loc>"                # 4
curl -sI https://www.feribarra.dev/en | head -3                                # redirige a /en/
```

## 1. Vercel → Domains (5 min)

- `www.feribarra.dev` como dominio principal, sin redirección.
- `feribarra.dev` → redirige a `www.feribarra.dev` con **308 (Permanent)**. Hoy es
  un 307 temporal.
- Verifica: `curl -sI https://feribarra.dev/ | head -3` debe decir `308`.

Todo el sitio (canonical, sitemap, Open Graph, JSON-LD) ya apunta a `www`; esto
hace que el servidor diga lo mismo.

## 2. Google Search Console (15 min)

1. Agrega una propiedad de tipo **Dominio**: `feribarra.dev`. Te da un registro
   TXT que pones en el DNS de tu dominio (en Vercel si ahí están los nameservers;
   si no, en tu registrador).
2. *Sitemaps* → envía `https://www.feribarra.dev/sitemap.xml`.
3. *Inspección de URL* → pega cada una de las 4 URLs y pulsa «Solicitar
   indexación»:
   `/`, `/en/`, `/servicios/`, `/en/services/` (todas con `https://www.feribarra.dev`).
4. A la semana revisa *Páginas*: debe decir «Indexada». Si dice «Rastreada,
   actualmente sin indexar», es normal en sitios nuevos; no la reenvíes cada día.

## 3. Bing Webmaster Tools (5 min)

Entra a <https://www.bing.com/webmasters> → *Importar desde Google Search
Console* → envía el mismo sitemap. Bing alimenta Copilot y DuckDuckGo y es una de
las fuentes de la búsqueda de ChatGPT.

## 4. Google Business Profile (para Maps y búsquedas «cerca de mí»)

Esto es lo único que te hace salir en el mapa de Hermosillo.

- Crea el perfil como **negocio de área de servicio** y **oculta tu domicilio**.
  Área: Hermosillo y alrededores (no agregues estados ni países).
- Nombre: tu nombre real de negocio, tal cual (p. ej. «Fernando Ibarra»). Meter
  palabras clave en el nombre viola las reglas y puede suspender el perfil.
- Categoría: la más cercana que ofrezca Google para desarrollo de software o
  consultoría informática.
- Sitio web: `https://www.feribarra.dev/servicios/`.
- **Riesgo:** Google exige contacto en persona con clientes. Si la verificación
  se rechaza, no insistas con otra cuenta; las demás palancas de esta lista
  siguen funcionando sin él.
- Pide reseñas a clientes reales (con el enlace corto de reseñas del perfil). Son
  el factor que más pesa en Maps. No compres ni te autoreseñes.

## 5. LinkedIn (reclutadores te buscan aquí primero)

- **Titular:** `Tech Lead · Desarrollador Full Stack (NestJS, Spring Boot, React) · Hermosillo`
- Ubicación: Hermosillo, Sonora. Sitio web: `https://www.feribarra.dev/`.
- *Acerca de*: repite lo del sitio, con «desarrollador full stack», «freelance» y
  «Hermosillo» en la primera frase.
- Activa **Open to Work** visible solo para reclutadores y la sección
  **Servicios** (categoría de desarrollo de software) enlazando a `/servicios/`.
- Destacados: el sitio y el CV.

## 6. GitHub

- Campos **Website**, **Location** y **Bio** del perfil, con el mismo titular.
- README de perfil: ya está publicado en el repositorio `FerIbarra1/FerIbarra1`.
  La versión con los datos corregidos (rol Senior Full Stack, 47 estrategias,
  12 microservicios, 3+ años, enlaces a `www` y servicios) está en
  `docs/PROFILE-README.corregido.md`; falta subirla.
- Fija (pin) 4–6 repositorios con descripción y *topics*.

## 7. Plataformas freelance y de talento

Workana, Upwork, Torre, GetOnBoard, Contra: perfil con **el mismo nombre, foto
(`fernando-square.jpg`) y titular**, y el enlace a tu sitio. «Fernando Ibarra» es
un nombre común: esa coherencia es lo que usan Google y los asistentes para saber
que todos esos perfiles son la misma persona.

## 8. Detalles pendientes

- **CV en PDF:** el autor de los dos archivos aparece como «Writer». Ponle
  «Fernando Ibarra» al exportarlos la próxima vez.
- **Cada vez que cambies contenido:** actualiza `LAST_UPDATED` en `src/lib/site.ts`.
- **Contenido que genera enlaces** (opcional, el de más retorno a largo plazo):
  uno o dos artículos técnicos (p. ej. llaves de idempotencia en pagos,
  base de datos por inquilino resuelta desde el JWT) publicados en tu sitio o en
  dev.to y compartidos en LinkedIn. Los enlaces entrantes pesan más que cualquier
  etiqueta.

## 9. Medir

- **Search Console**, a las 4–8 semanas: *Rendimiento* → consultas e impresiones.
  Lo importante es que aparezcan consultas con «Hermosillo», «desarrollador» y
  tu stack.
- **Asistentes de IA**, una vez al mes, con las mismas preguntas fijas:
  «desarrollador NestJS freelance en Hermosillo», «quién es Fernando Ibarra,
  Tech Lead», «desarrolladores full stack en Hermosillo». No hay panel oficial;
  apunta si apareces y qué fuente citan.

## Datos verificados contra el código (dic 2026)

Las cifras del sitio salen de contar el código, no de memoria:

| Dato | Valor | De dónde sale |
|---|---|---|
| Estrategias de pago | **47** (4 métodos × 18 dominios) | clases registradas en las 4 factories del servicio de pagos. Los 53 anteriores eran archivos `*.strategy.ts`, que incluyen 6 clases base |
| Microservicios NestJS | **12** | los repos de microservicios de la plataforma, todos con rama de producción |
| Certificaciones | **19** (3 + 16) | README de GitHub; faltaba «GIT+GitHub: Control de versiones desde Cero» |
| Años de experiencia | **3+** | primer trabajo: may 2023. «4+» será cierto desde may 2027 |
| Rol en Promass | **Senior Full Stack** | cientos de commits propios en el frontend React y en varios servicios backend |
| Liverpool / Suburbia | cadenas departamentales de alcance nacional | Liverpool: ~125 tiendas departamentales (2T 2026); Suburbia: ~196 tiendas en casi todo el país, propiedad de Liverpool desde 2016 |

## Pendiente

- **CV en PDF** (`public/cv/`): corrige «más de 4 años» → «más de 3», «53
  estrategias» → «47», «11 microservicios» → «12», el rol «Senior Backend
  Developer» → «Senior Full Stack Developer» y el autor del PDF («Writer»).
- **README de perfil de GitHub:** publicar la versión con los mismos datos.
- Dos proyectos secundarios del sitio («API y dashboard de salud» y «Hoja de
  aceptación digital») tienen poca huella propia en los repos locales. Si
  participaste de otra forma, déjalos; si no, conviene quitarlos o suavizarlos.
