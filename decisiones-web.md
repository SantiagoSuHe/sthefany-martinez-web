# Decisiones de la web de Tefa

> Documento de decisiones para construir la web propia (Paso 8-11 del plan).
> Recoge: posicionamiento, arquitectura del sitio, estructura de páginas, stack
> tecnológico, hosting, diseño y estrategia de JSON-LD (copiada y adaptada de Selia).
>
> **Última actualización:** 2026-06-19
> Documentos relacionados: [tefa-visibilidad-ia.md](tefa-visibilidad-ia.md) (plan general), [analisis-selia.md](analisis-selia.md) (análisis del competidor).

---

## 0. Posicionamiento (base de todo)

Tefa es **psicóloga generalista online**. Atiende a hispanohablantes **en cualquier parte del mundo** (virtual); **en Bogotá, además, presencial** (híbrido). Atiende diversos temas; la experiencia migrante es **un tema más**, no el eje.

- **Titular:** "terapia online en español, estés donde estés".
- **La web refleja una práctica general:** home generalista + una página por problema. "Latinos en el extranjero" es **una página secundaria**, una más del conjunto.

---

## 1. Arquitectura del sitio (mapa de páginas)

```
/                          HOME (generalista)
/sobre-mi                  Quién es Tefa + credenciales (COLPSIC 187941, RETHUS)
/como-funciona             Cómo es la terapia (online en el mundo / presencial Bogotá)

  Páginas por problema  (cada una = misma plantilla de 7 bloques)
/terapia-de-pareja
/ansiedad
/autoestima
/dependencia-emocional
/regulacion-emocional
/terapia-para-migrantes    ← una más del conjunto (secundaria)

/preguntas-frecuentes      FAQ general + JSON-LD FAQPage
/contacto                  Agenda / WhatsApp
/blog                      (Fase posterior: recencia, 1 artículo/mes)
```

**Por qué:** Google y las IAs premian la página específica por problema. La home concentra autoridad y enlaza hacia abajo (clúster temático). El eje organizador es el **problema** (generalista), no el país.

---

## 2. Estructura de la HOME (7 bloques)

Adaptación de la fórmula que funciona en la landing de Selia, para una práctica generalista y una persona real.

| # | Bloque | Qué hace |
|---|---|---|
| 1 | **Hero** | H1 generalista ("Terapia online en español, estés donde estés") + subtítulo cálido + CTA primario "Agenda tu primera sesión" + secundario WhatsApp. **Incluye foto de Tefa + "Psicóloga · COLPSIC 187941".** |
| 2 | **¿Con qué te puedo ayudar?** | Grid de las 6 áreas en lenguaje del paciente ("Discuto mucho con mi pareja", "No dejo de preocuparme por todo"). Cada tarjeta enlaza a su página de problema. (Equivale al "selector por país" de Selia, pero por problema.) |
| 3 | **Sobre Tefa (mini)** | Foto + nombre + credenciales + calidez. **El bloque que una plataforma no puede tener.** Enlaza a `/sobre-mi`. Es la mayor ventaja de confianza (E-E-A-T). |
| 4 | **Cómo es la terapia conmigo** | 3 pasos para bajar la fricción. Aclara: **online en cualquier parte del mundo; presencial en Bogotá.** |
| 5 | **Testimonios** | Prueba social; cada reseña menciona el problema resuelto (Paso 12). *Pendiente: 0 reseñas hoy → placeholder hasta conseguirlas.* |
| 6 | **Cierre emocional + CTA** | Reencuadre que quita la vergüenza ("Pedir ayuda no es debilidad, es cuidarte") antes del último CTA. |
| 7 | **FAQ general** + JSON-LD `FAQPage` | Mata objeciones generales (¿funciona lo online?, ¿es confidencial?, ¿cuánto cuesta?, ¿en qué países atiendes?, ¿y si estoy en Bogotá?). |

**Constantes en todas las páginas:**
- **Header:** nombre + menú + botón "Agenda".
- **Footer (NAP):** Sthefany Martinez Bautista · WhatsApp 3115673745 · correo · "Psicóloga · COLPSIC 187941 · Registrada en RETHUS" + disclaimer legal.

---

## 3. Plantilla de página de problema (reutilizable)

Clona la estructura emocional de la landing de Selia. Misma plantilla para pareja, ansiedad, migrantes, etc.; solo cambia el contenido.

```
1. HERO          H1 = keyword del problema ("Terapia para la ansiedad, online y en español")
                 + subtítulo empático + CTA
2. ESPEJO        "¿Te identificas con esto?" → checklist de síntomas en lenguaje del paciente
3. NORMALIZAR    "Es más común de lo que crees" + pone nombre a lo que siente (alivio)
4. CÓMO ACOMPAÑO Cómo trabaja Tefa ese problema (su enfoque, en simple)
5. CÓMO FUNCIONA 3 pasos (agenda → primera sesión → proceso)
6. TESTIMONIO    Una reseña que menciona ese problema resuelto
7. FAQ + CTA     3-4 dudas propias del problema + cierre

Schema por página: Person/Physician + FAQPage + BreadcrumbList (+ HowTo en "cómo funciona")
```

`/terapia-para-migrantes` es **una instancia más** de esta plantilla (su "espejo" = síntomas del duelo migratorio).

---

## 4. Stack tecnológico

**Decisión: Astro + Tailwind CSS, desplegado en GitHub Pages con dominio propio.**

```
Astro            → genera HTML estático (SEO/IA-first, cero JS por defecto)
Tailwind CSS     → estilos (paleta Trust & Authority del skill ui-ux-pro-max)
@astrojs/sitemap → sitemap.xml automático
JSON-LD          → Person/Physician + MedicalBusiness + FAQPage + Breadcrumb + HowTo
GitHub Actions   → deploy automático a GitHub Pages
Dominio propio   → vía archivo CNAME
Agenda/contacto  → WhatsApp + correo + Calendly/Cal.com embed (sin servidor)
```

### Por qué Astro
GitHub Pages **solo sirve archivos estáticos** (no hay servidor ni Node en runtime). Eso obliga a un generador estático. Astro es el mejor para este caso:

- Genera **HTML puro, cero JS por defecto** → los crawlers de IA (GPTBot, ClaudeBot, PerplexityBot) y Google ven TODO el contenido sin ejecutar nada.
- Rapidísimo; JSON-LD, sitemap y meta integrados.
- Componentes reutilizables (footer NAP, plantilla de página de problema) sin repetir HTML a mano.

### Por qué NO otras opciones
| Opción | Veredicto |
|---|---|
| Next.js static export | Funciona, pero envía JS de React que aquí no se necesita. Más pesado. |
| HTML + Tailwind a mano | Simple, pero repetir header/footer/schema en cada página es tedioso con 10+ páginas. |
| **React SPA (CRA/Vite)** | ❌ **Prohibido.** El contenido se arma con JS; muchos crawlers de IA no lo ejecutan → verían la página vacía. Mata el AI-SEO. |

**Lección clave:** el riesgo de SEO no viene del hosting, viene de **renderizar con JavaScript**. Astro lo elimina.

---

## 5. GitHub Pages y el SEO / AI-SEO

**GitHub Pages NO penaliza el SEO.** Entrega HTML estático sobre HTTPS por el CDN de Fastly: rápido y rastreable. Lo que hay que manejar a mano (límites del hosting estático, no penalizaciones):

1. **Dominio propio desde el día 1** (no `usuario.github.io`): mejor marca/confianza y fija las *canonical URLs*. Se configura con archivo `CNAME`. Cambiar de dominio después daña el SEO acumulado.
2. **`robots.txt` + `sitemap.xml`:** se agregan (Astro genera el sitemap). En `robots.txt` **permitir explícitamente** a GPTBot, ClaudeBot, PerplexityBot, Google-Extended (queremos que las IAs entren).
3. **Sin lógica de servidor:** no hay redirects 301 de servidor ni headers personalizados. Para este sitio no hace falta.
4. **Formularios:** GH Pages no procesa formularios. "Agenda" y "Contacto" → enlaces externos: WhatsApp (wa.me/573115673745), correo, y agendador (Calendly/Cal.com) incrustado. Cero servidor.
5. **404 propio:** `404.html` (Astro lo genera).

Resultado: GH Pages + Astro estático + dominio propio = idéntico al mejor escenario de crawlability.

---

## 6. Diseño

- **Skill:** `davila7-ui-ux-pro-max` para el sistema de diseño.
- **Estilo base:** **Trust & Authority** (credenciales/confianza, categoría YMYL), con calidez orgánica y base minimalista/Swiss para claridad y rastreabilidad. Micro-interacciones sutiles como acabado.
- El skill aporta el **diseño** (paleta, tipografía, patrones de componentes); Astro aporta la **entrega**. Su stack `html-tailwind` se traduce casi 1:1 a componentes `.astro`.

---

## 7. Estrategia de JSON-LD

### 7.1. Lo que hace Selia (registrado para copiar)

**En la HOME:** un solo `<script>` con `@graph` que agrupa varias entidades:

- **`Organization`** (entidad central) con: `name`, `logo`, `description`, `slogan`, `foundingDate`, `telephone`, `priceRange`, `address` (PostalAddress), `areaServed` (lista de ~10 países + "Latin America"), `availableLanguage` (`es`, `en`), `knowsAbout` (temas: "Mental Health", "Relationship Counseling", "Stress Management", "Latino Mental Health"...), `sameAs` (Instagram, LinkedIn, Facebook, TikTok, YouTube, Twitter, YCombinator), `contactPoint`, `makesOffer` (cada servicio como `Offer` → `Service`), `numberOfEmployees`, y `aggregateRating` (4.92, 83.000 reseñas).
- **`WebSite`**.
- **Dos `SoftwareApplication`** (su app iOS y Android, cada una con `aggregateRating`).
- **`BreadcrumbList`** + **`FAQPage`** (5 preguntas).

**En cada página de nicho:** 3 bloques → **`FAQPage`** (5-6 preguntas con respuesta completa) + **`BreadcrumbList`** + **`HowTo`** (los 3 pasos, con `totalTime`).

**Lo más imitable:** `sameAs` (une la entidad), `areaServed` (worldwide), `availableLanguage` (español), `knowsAbout` (temas = nichos), `FAQPage` por página, `HowTo` para "cómo empezar", `BreadcrumbList`.

### 7.2. Lo que hará Tefa (adaptado a profesional individual)

A diferencia de Selia (que es `Organization`), Tefa es **una persona**. La entidad central es `Person`, acompañada de `MedicalBusiness` (la consulta). Esto es lo que las IAs cruzan para verificarla.

**En la HOME** (`@graph` con la entidad):

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://DOMINIO/#tefa",
      "name": "Sthefany Martinez Bautista",
      "jobTitle": "Psicóloga",
      "image": "https://DOMINIO/tefa.jpg",
      "url": "https://DOMINIO/",
      "knowsLanguage": ["es"],
      "knowsAbout": [
        "Terapia de pareja", "Ansiedad", "Autoestima",
        "Dependencia emocional", "Regulación emocional", "Duelo migratorio"
      ],
      "hasCredential": [
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "Tarjeta Profesional",
          "name": "Tarjeta Profesional de Psicólogo COLPSIC 187941"
        },
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "Registro",
          "name": "RETHUS (Registro Único Nacional del Talento Humano en Salud)"
        }
      ],
      "alumniOf": [
        { "@type": "CollegeOrUniversity", "name": "Fundación Universitaria Konrad Lorenz" },
        { "@type": "CollegeOrUniversity", "name": "Universidad Sergio Arboleda" }
      ],
      "sameAs": [
        "https://www.doctoralia.co/sthefany-martinez-bautista/psicologo/bogota",
        "https://www.linkedin.com/in/sthefany-martinez-bautista-psicologa",
        "URL Google Business",
        "URL Bing Places",
        "URLs de plataformas pan-hispanas (Paso 6)"
      ]
    },
    {
      "@type": "MedicalBusiness",
      "@id": "https://DOMINIO/#consulta",
      "name": "Sthefany Martinez Bautista, Psicóloga",
      "founder": { "@id": "https://DOMINIO/#tefa" },
      "medicalSpecialty": "Psychiatric",
      "availableLanguage": "es",
      "areaServed": { "@type": "Place", "name": "Worldwide" },
      "telephone": "+573115673745",
      "email": "psico.sthefany07@gmail.com",
      "priceRange": "$$",
      "url": "https://DOMINIO/"
    },
    {
      "@type": "WebSite",
      "@id": "https://DOMINIO/#website",
      "url": "https://DOMINIO/",
      "name": "Sthefany Martinez Bautista, Psicóloga",
      "inLanguage": "es"
    }
  ]
}
```

**En cada página de problema:** `FAQPage` + `BreadcrumbList` (+ `HowTo` en "cómo funciona"). Mismo patrón de Selia.

### 7.3. Reglas / advertencias

- **`sameAs` es lo más importante:** enlaza TODOS los perfiles (Doctoralia, LinkedIn, Google, Bing, plataformas) → la IA cruza y trata la entidad como verificada.
- **Credenciales (`hasCredential`):** COLPSIC 187941 + RETHUS. Es el oro E-E-A-T para YMYL.
- **`areaServed: Worldwide` + `availableLanguage: es`:** comunica el alcance global en español.
- **NO inventar `aggregateRating`.** Selia declara 83.000 reseñas; Tefa tiene 0. Marcar reseñas falsas es penalizado por Google y es grave en salud (YMYL). **Agregar `aggregateRating` solo cuando existan reseñas reales** (Doctoralia/Google) y con el número real.
- **Dominio:** reemplazar `DOMINIO` cuando se defina (Paso 8 del plan).

---

## 8. Próximos pasos sugeridos

1. Definir el sistema de diseño concreto con el skill ui-ux-pro-max (paleta Trust & Authority + tipografía).
2. Montar el esqueleto en Astro (layout, header, footer NAP, plantilla de página de problema).
3. Redactar el copy de la home (7 bloques, voz de Tefa, sin em dashes).
4. Redactar el copy de una página de problema como plantilla.
5. Implementar los bloques JSON-LD.
6. Definir dominio + configurar CNAME + deploy con GitHub Actions.
