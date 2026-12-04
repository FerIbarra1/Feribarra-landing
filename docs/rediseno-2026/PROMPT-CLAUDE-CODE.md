Pega esto en Claude Code, abierto en la carpeta Feribarra-landing:

---

Implementa el rediseño 2026 de este sitio siguiendo `docs/rediseno-2026/SPEC.md` al pie de la letra. La referencia visual está en `docs/rediseno-2026/design/Main.dc.html` (landing, con tokens dark/light en `renderVals()`) y `docs/rediseno-2026/design/Brand.dc.html` (logo, color y tipografía); son archivos de un editor de diseño, úsalos solo como referencia de layout, estilos y textos, no los copies tal cual.

Antes de escribir código:
1. Lee `README.md`, `SPEC.md`, `src/globals.css`, `src/i18n/es.ts` y los componentes de `src/components/`.
2. Dame un plan corto: qué componentes reescribes, cuáles creas (Logo, WorkSection, LiveSitesSection, etc.), cuáles borras, y qué claves de i18n cambian. Espera mi OK.

Al implementar:
- Los favicons, la imagen OG, los CV, la foto y las capturas ya están en el repo (SPEC §2): solo conéctalos.
- Respeta las reglas de SPEC §0, sobre todo el nombre exacto de la carrera y no mencionar nada del VPS.
- Mantén ES y EN completos y con el mismo tipo `Dict`.
- Animaciones de SPEC §4 con CSS e `IntersectionObserver`, respetando `prefers-reduced-motion`.
- Al terminar corre `pnpm lint` y `pnpm build`, revisa en `pnpm dev` a 375 / 768 / 1440 px en tema oscuro y claro, y arregla lo que falle.
- No hagas commit ni push. Al final dame un resumen de los cambios y lo que quede pendiente.
