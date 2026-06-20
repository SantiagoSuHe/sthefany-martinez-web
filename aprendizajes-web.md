# Playbook de desarrollo web (aprendizajes reutilizables)

> Destilado al construir la web de Tefa, pensado para **ahorrar trabajo en cualquier web futura**.
> Incluye preferencias de Santiago, decisiones de stack, SEO/IA, diseño, copy y flujo de trabajo.
> No es específico de psicología: aplica a sitios de marca, servicios, portafolios y landings.
>
> **Última actualización:** 2026-06-19

---

## 0. Cómo me gusta trabajar (Santiago)

Para que cualquier sesión futura arranque alineada:

- **Conclusión primero**, directo, sin relleno. Mostrar el resultado, no el plan.
- **Cuando la decisión es subjetiva (diseño, copy, nombres), dame opciones** (2-4) con una **recomendación marcada**, y dejo que elija. No asumir.
- **Iterar en ramas para comparar.** Probar variantes (paletas, estilos) en ramas `experiment/...` y compararlas con capturas antes de elegir. Dejar `main` limpio; no borrar ramas.
- **Quiero ver las cosas funcionando:** correr en local y pasar el link + capturas. Validar con el navegador, no solo "confiar".
- **Honestidad sobre placeholders y trade-offs.** Marcar lo que es de relleno; no inventar datos. Señalar lo que quedó pendiente.
- **Cuido el copy:** tono cálido y humano, gramática correcta, sin repeticiones. Si hay duda de género, ofrecer versión **neutral**.
- **Explicar antes de ejecutar** algo que pide aprobación; responder preguntas antes de actuar.

---

## 1. Stack y arquitectura (punto de partida por defecto)

Para un sitio de **contenido/marketing con foco en SEO y bajo costo**:

- **Astro + Tailwind CSS, estático, en GitHub Pages.** Es el default ganador: HTML estático (rápido y 100% rastreable), cero JS por defecto, deploy gratis.
- **Regla de oro de rastreabilidad:** el contenido debe estar en el HTML servido. **Nunca una SPA (React/Vue client-side) para un sitio de contenido**: los crawlers de IA no ejecutan JS y verían la página vacía. El riesgo de SEO viene del render con JS, no del hosting.
- **GitHub Pages, lo que hay que recordar:**
  - Usar **dominio propio** desde el inicio (CNAME), no `usuario.github.io` (marca + canonical estables).
  - Agregar `robots.txt` (permitir GPTBot, ClaudeBot, PerplexityBot, Google-Extended) y `sitemap.xml` (Astro lo genera con `@astrojs/sitemap`).
  - No hay servidor: formularios y agenda van por servicios externos (WhatsApp, Calendly/Cal.com embed, Formspree).
  - `404.html` propio (Astro lo genera).
- **Contenido data-driven:** poner textos/datos en archivos de datos (`site.ts`, `niches.ts`) y que las plantillas los rendericen. Un cambio se propaga a todas las páginas y mantiene consistencia (NAP, pasos, etc.).
- **Clúster de páginas:** home + una página por tema/problema (mejor SEO que meter todo en una). Una plantilla dinámica (`[slug].astro` con `getStaticPaths`) genera todas desde el archivo de datos.

---

## 2. SEO + visibilidad en IA (lo que de verdad mueve la aguja)

- **JSON-LD es la prioridad.** Un `@graph` con la entidad correcta:
  - Persona o marca: `Person` / `Organization`.
  - El "negocio" con su tipo (`MedicalBusiness`, `ProfessionalService`, `LocalBusiness`, etc.).
  - `WebSite`.
  - **`sameAs`** enlazando TODOS los perfiles (redes, directorios, plataformas): es lo que la IA cruza para verificar que la entidad es real.
  - `knowsAbout` (temas), `hasCredential` (credenciales), `areaServed`, `availableLanguage`.
- **Por página:** `FAQPage` + `BreadcrumbList` (+ `HowTo` si hay pasos). Las IAs citan las FAQ casi textuales.
- **Nunca inventar `aggregateRating` / reseñas.** En temas sensibles (salud, dinero = YMYL) es penalizable y poco ético. Solo datos reales y defendibles. Mientras no haya reseñas, usar una **franja de datos reales** (años de experiencia, clientes atendidos) como señal de autoridad.
- **Básicos en cada página:** `<title>` con fórmula `[keyword] | [beneficio] | Marca`, `meta description`, `canonical`, Open Graph.
- **Antes de construir, estudiar a un competidor fuerte:** su arquitectura de páginas, su copy y su JSON-LD. (Para Tefa analizamos Selia; ver `analisis-selia.md`.) Copiar lo que funciona, mejorar donde se pueda.

---

## 3. Diseño

- **Elegir el estilo a propósito**, no por defecto. Útil el skill `davila7-ui-ux-pro-max` (catálogo de estilos, paletas, font pairings, y reglas de UX por tipo de producto). Para confianza/credibilidad: **Trust & Authority** + algo de calidez.
- **Tokens de diseño en un solo lugar** (Tailwind v4 `@theme` en `global.css`). Definir roles: `bg`, `surface`, `primary`, `accent/CTA`, `ink` (texto), `muted`, `line` (bordes), tints. Así **cambiar de paleta = cambiar tokens** (un edit), sin tocar componentes.
- **Contraste del CTA:** el color de acción debe contrastar con su texto. Un dorado/amarillo vivo NO lleva texto blanco (usar texto oscuro); un coral/morado sí. Validar siempre.
- **Affordance (que se vea clicable):** las tarjetas que llevan a otra página necesitan una **señal persistente** (flecha en círculo, "Ver más →"), no solo efecto al hover. Regla del skill: en táctil no hay hover, así que la pista debe verse siempre.
- **No comprimir filas:** 4 tarjetas con texto se leen mejor en **2×2** que en 1×4 (que las aprieta). Ajustar columnas al contenido.
- **Tipografía:** un par serif + sans (ej. **Lora + Raleway**) da calidez + autoridad. Cargar por Google Fonts con `preconnect`.
- **Imágenes:** `object-cover` con `object-position` pensado para no cortar caras; `width`/`height` para evitar saltos; `loading="eager"` solo en el hero, `lazy` el resto; `alt` descriptivo (suma SEO).

---

## 4. Responsive (validar siempre)

- Probar en **móvil (~390), tablet (~768) y desktop (~1280)** con capturas reales.
- **Menú móvil de verdad:** nunca dejar el nav solo en desktop sin alternativa. Un `<details>` como hamburguesa **funciona sin JS** (ideal para estático).
- **Elegir bien el breakpoint del nav:** mostrar la navegación inline solo cuando **realmente cabe** (a menudo `lg`/1024px). En tablet (768) suele amontonarse → mejor hamburguesa también ahí.
- Cuidar que nada genere **scroll horizontal**; contenedores anchos (tablas, etc.) con `overflow-x-auto`.

---

## 5. Copywriting

- **Estructura de landing que convierte** (la "fórmula de 7 bloques", reutilizable para cualquier servicio):
  1. **Hero**: keyword + promesa emocional + CTA.
  2. **Espejo del dolor / necesidad** (que el visitante se reconozca).
  3. **Normalización** ("es normal", poner nombre a lo que siente).
  4. **Cómo funciona** (3-4 pasos; baja la fricción).
  5. **Prueba social** (testimonios que mencionan el problema resuelto).
  6. **Cierre emocional / reencuadre** + CTA.
  7. **FAQ** = objeciones respondidas (alimenta el `FAQPage`).
- **CTAs = verbo + beneficio** ("Agenda tu primera sesión"), repetidos tras cada bloque. Nunca "Enviar".
- **Reglas de texto:**
  - **Sin em dashes (—)** en texto público (delatan IA). Usar comas, paréntesis, dos puntos o frases separadas.
  - No repetir un keyword/idioma en todo el copy visible: decirlo una vez donde cuenta (H1/título) + el schema.
  - No limitar el alcance sin querer (ej. mencionar una ciudad/país cuando el servicio es global).
  - Mostrar credenciales/datos sensibles en **un solo lugar visible** + JSON-LD; no repetirlos en todos lados (suena legalista).
  - Diferenciadores explícitos cuando existan (ej. "proceso con inicio y fin, orientado a resultados").
  - **Género neutro al dirigirse al lector** (en español): evitar adjetivos/participios que marquen género ("tú sola", "estás listo"). Reformular con sustantivos o sin adjetivo ("por tu cuenta", "en soledad", "tener gente alrededor"). Los testimonios reales conservan la voz de quien habla.

---

## 6. Flujo de trabajo y git

- **Ramas para variantes:** `experiment/<algo>` para probar paletas/estilos; comparar con capturas; fusionar a `main` solo la elegida. No borrar ramas (sirven de historial).
- **Commits claros**, en español para este tipo de proyecto, con el trailer de co-autoría.
- **Documentos compañeros** que ahorran tiempo y context-switching:
  - `decisiones-web.md` — stack, arquitectura, paleta, JSON-LD (decisiones tomadas).
  - `analisis-<competidor>.md` — qué hace bien el referente y qué copiar.
  - este `aprendizajes-web.md` — playbook reutilizable.
- **Validar antes de cerrar:** `build` sin errores → correr en local → capturas en varios tamaños → confirmar.

---

## 7. Checklist rápido para una web nueva

```
[ ] Definir objetivo + público + 1 competidor de referencia (analizarlo)
[ ] Stack: Astro + Tailwind, estático (salvo que se necesite servidor)
[ ] Tokens de diseño (paleta por roles + tipografía) en un solo lugar
[ ] Elegir estilo a propósito (dar opciones + recomendación)
[ ] Contenido en archivos de datos; plantillas que los renderizan
[ ] Arquitectura: home + página por tema (clúster)
[ ] Copy con estructura de 7 bloques; CTAs verbo+beneficio; sin em dashes
[ ] JSON-LD: entidad (@graph con sameAs) + FAQPage/HowTo/Breadcrumb por página
[ ] Meta: title/description/canonical/OG; robots.txt (permitir IA) + sitemap
[ ] Responsive: menú móvil (hamburguesa <details>), validar 390/768/1280
[ ] Affordance: señales de clic persistentes; contraste de CTA correcto
[ ] No inventar datos (reseñas/ratings); placeholders marcados
[ ] Build OK → correr local → capturas → confirmar → commit
[ ] Deploy: dominio propio + CNAME (GitHub Pages)
```
