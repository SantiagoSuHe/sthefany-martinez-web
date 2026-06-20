# Análisis profundo de Selia (selia.co)

> Referencia de competencia para el proyecto de Tefa. Selia es la plataforma cuyo
> posicionamiento ("terapia online en español para latinos en el extranjero") coincide
> casi exactamente con el de Tefa. Este documento desglosa cómo construyen sus páginas,
> textos, CTAs y schema, y qué puede aprender (y mejorar) Tefa.
>
> **Fecha de análisis:** 2026-06-19
> **Páginas analizadas:** Home, `/latinos-en-el-extranjero` (flagship), `/latinos-en-el-extranjero/espana`

---

## Conclusión primero

Selia gana con una fórmula muy replicable: **una página por país/contexto migratorio**, cada una con la misma estructura emocional de 7 bloques que va de *validar el dolor* → *normalizarlo* ("es normal", "no estás exagerando") → *explicar lo fácil que es* → *prueba social* → *resolver objeciones* → *cerrar con CTA*. Los textos son cortos porque cada uno hace **un solo trabajo psicológico**. Todo está envuelto en JSON-LD (`FAQPage` + `HowTo` + `BreadcrumbList`) para que IA y Google lo entiendan. Tefa puede copiar la estructura casi tal cual, y **superarla** en lo único donde una plataforma es débil: marca personal y credenciales verificables.

---

## 1. Arquitectura de páginas (la jugada SEO)

No tienen UNA página de "latinos en el extranjero". Tienen un **clúster**:

```
selia.co/ (home: "Terapia online para sanar y crecer")
   └── /latinos-en-el-extranjero      ← página madre del nicho migrante
          ├── /espana                 ← una hija por país
          ├── /usa
          ├── /canada
          └── /australia
```

**Por qué funciona:** cada página ataca una búsqueda distinta ("psicólogo español en España", "...para latinos en USA"). Google premia la página específica; la madre concentra autoridad y enlaza a las hijas. Es exactamente el Paso 11 del plan (una página por nicho), pero aplicado a **geografía** además de a problema.

**Aprendizaje para Tefa:** crear `/terapia-para-migrantes` (madre) y luego `/psicologa-espanol-en-estados-unidos`, `/...-en-espana`, etc. Cada una con copy adaptado al país.

---

## 2. Títulos y meta (fórmula exacta)

| Página | `<title>` |
|---|---|
| Home | Terapia y Bienestar Online \| **+500 Especialistas en Salud Mental** \| Selia |
| Latinos | Terapia Online Para Latinos \| **Psicólogos que Entienden Tu Experiencia** \| Selia |
| España | **Salud Mental en Español para Latinos en España** \| Selia |

Fórmula = `[Keyword exacta] | [Promesa/beneficio emocional] | Marca`. Siempre 3 partes, keyword primero, marca al final.

> Nota técnica: **no usan meta description** (la dejan que Google la genere). Tefa debería sí ponerla; es un punto fácil donde superarlos.

---

## 3. Anatomía del copy (los textos cortos, bloque por bloque)

Plantilla de la página flagship, con el texto real y **qué hace cada bloque**:

### ① HERO — engancha y promete
> **H1:** "Terapia online en español para latinos lejos de casa"
> **Sub:** "Habla con un terapeuta que entiende tu experiencia migratoria, tu cultura y tu idioma."

El H1 es la keyword pura. El subtítulo vende el **diferenciador emocional** (te entiende), no la característica (terapia online). Una frase, tres ganchos: experiencia + cultura + idioma.

### ② SELECTOR POR PAÍS — personaliza el dolor
> "Cada país trae desafíos distintos."
> - 🇺🇸 **Estados Unidos:** "Presión laboral, estatus migratorio y adaptación cultural constante."
> - 🇨🇦 **Canadá:** "Soledad migratoria, inviernos largos y adaptación cultural."
> - 🇦🇺 **Australia:** "Distancia extrema, diferencia horaria y aislamiento emocional."

Nombran el dolor específico en 6-8 palabras. El paciente piensa "esto me describe a mí".

### ③ CHECKLIST DE SÍNTOMAS — espejo + normalización
> **H2:** "Vivir lejos de tu país puede afectar cómo te sientes" (seguido de lista de síntomas)
> **Cierre:** "Si te identificas con más de uno, es normal. Estás atravesando duelo migratorio real."

Técnica clave: **valida y pone nombre clínico** ("duelo migratorio real"). El lector siente alivio ("tiene nombre, no estoy loco").

### ④ CÓMO EMPEZAR — baja la fricción
> **H2:** "¿Cómo empezar tu terapia en español lejos de casa?" → "Es más simple de lo que imaginas."
> 3 pasos: *Regístrate sin costo* → *Encuentra un especialista que entienda de dónde vienes* → *Agenda y conecta desde donde estés*

Combate la objeción "esto es complicado". Verbos de acción, 3 pasos, "sin costo" temprano.

### ⑤ TESTIMONIOS — prueba social que menciona el problema
> "Sentía que tenía que demostrar que haber migrado había sido la decisión correcta. Esa presión me generaba ansiedad constante..."
>
> "...lo más retador fue sentirme solo. Conectar con un especialista que entendía mi cultura..."
>
> "...con Selia pude hablar sin traducir lo que estaba viviendo..."

Cada testimonio **menciona el problema resuelto** (Paso 12 del plan). "Hablar sin traducir" es una joya: vende el idioma materno sin decir "ofrecemos español".

### ⑥ CIERRE EMOCIONAL — reencuadre
> **H2:** "Migrar fue una decisión valiente. Cuidarte también lo es."

Reencuadra ir a terapia como un acto de valentía, no de debilidad. Quita la vergüenza justo antes del CTA final.

### ⑦ FAQ — mata objeciones (y alimenta a la IA)
Las 7 preguntas son objeciones disfrazadas:
- ¿Puedo tomar terapia con Selia si vivo fuera de Latinoamérica?
- ¿Necesito seguro médico o estatus migratorio legal?
- ¿La información es completamente confidencial?
- ¿Cómo funciona la diferencia horaria?
- ¿Cuánto cuesta comparado con la terapia local?
- ¿Y si no me siento cómodo con mi terapeuta?
- ¿Puedo tomar terapia aunque mi inglés o francés no sea perfecto?

---

## 4. Los CTAs

**Patrón:** todo CTA es un **verbo + beneficio**, nunca "Enviar" o "Más info". Hay un primario (morado, acción) y uno secundario (texto):

- **Primarios:** "Regístrate y encuentra a tu especialista", "Agenda tu primera sesión", "Empieza tu proceso hoy", "Agenda ahora"
- **Secundarios:** "Leer más experiencias reales"

**Frecuencia:** un CTA después de CADA bloque (hero, pasos, testimonios, cierre). El usuario nunca tiene que buscar cómo empezar.

**Aprendizaje:** Tefa, al no tener "registro/matching", usaría CTAs equivalentes: "Agenda tu primera sesión" / "Escríbeme por WhatsApp" (wa.me/573115673745).

---

## 5. Técnicas de persuasión (el porqué psicológico)

| Técnica | Cómo la usan |
|---|---|
| **Validación + normalización** | "No estás exagerando", "es normal", "duelo migratorio real" |
| **Nombrar el dolor** | Síntomas concretos por país, no genéricos |
| **Anclaje de precio** | "La terapia privada cuesta $150–$300 USD. Con Selia desde $25 USD. Ahorras 70–90%." |
| **Eliminar fricción** | "sin trámites ni seguros", "sin estatus migratorio", "primera cita en menos de 48 h" |
| **Reencuadre de vergüenza** | "Migrar fue valiente, cuidarte también" |
| **Urgencia/incentivo** | Código *ESP30 → 30% off primera sesión* |
| **Prueba social específica** | Testimonios que nombran el problema resuelto |

---

## 6. Lo técnico (visibilidad en IA)

Cada página inyecta **3 bloques JSON-LD** (clave para el Paso 9 del plan):

1. **`FAQPage`** — las 7 FAQ con respuesta completa (las IAs las citan textualmente).
2. **`HowTo`** — los 3 pasos como "Cómo empezar tu terapia... `totalTime: PT10M`".
3. **`BreadcrumbList`** — la jerarquía Inicio → Latinos.

**Además: tests gratis como imán SEO.** Tienen `/test-de-ansiedad`, `/test-de-depresion`, `/test-de-dependencia-emocional`, etc. Capturan búsquedas tipo "test de ansiedad gratis" y de ahí derivan a terapia. Idea barata y potente para Tefa.

### Ejemplo real del JSON-LD `FAQPage` de Selia (extracto)

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Cuánto cuesta comparado con la terapia local?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "En muchos países, la terapia privada puede costar entre $150 y $300 USD por sesión. Con Selia, puedes acceder a sesiones desde $25 USD, sin trámites ni seguros. Ahorras entre 70% y 90% comparado con terapia local."
      }
    }
  ]
}
```

### Ejemplo real del JSON-LD `HowTo` de Selia (extracto)

```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "Cómo empezar tu terapia en español desde el extranjero",
  "totalTime": "PT10M",
  "step": [
    { "@type": "HowToStep", "position": 1, "name": "Regístrate sin costo", "text": "Responde algunas preguntas sobre lo que estás viviendo y el apoyo que buscas." },
    { "@type": "HowToStep", "position": 2, "name": "Te conectamos con especialistas", "text": "Encontramos terapeutas que comprenden la experiencia latina, tu zona horaria y los temas que quieres trabajar." },
    { "@type": "HowToStep", "position": 3, "name": "Agenda y conecta", "text": "Elige el horario que mejor se adapte a tu rutina y conéctate online. Sin seguro médico, sin estatus migratorio requerido. Primera cita en menos de 48 horas." }
  ]
}
```

---

## 7. El aviso legal (relevante para el pendiente legal de Tefa)

> "Los servicios... son prestados por profesionales independientes debidamente acreditados. Selia opera como una plataforma tecnológica que facilita la conexión... y no sustituye atención médica de emergencia."
>
> "Si... está experimentando una crisis... llama a la línea 192 opción 4 (en Colombia) o dirígete a la sala de emergencia más cercana."

Resuelve el pendiente legal del plan: se posicionan como **acompañamiento/conexión**, no diagnóstico, y dan línea de crisis. Tefa necesita un disclaimer así (adaptado a una profesional individual, no plataforma).

---

## 8. Qué copiar, qué adaptar, dónde GANARLES

**Copiar tal cual:**
- La estructura de 7 bloques del copy.
- El clúster de páginas por país.
- Los 3 JSON-LD (FAQPage + HowTo + Breadcrumb).
- FAQ = lista de objeciones.
- Tests gratis como imán.

**Adaptar (es plataforma, Tefa es persona):**
- CTAs sin "matching/registro" → "Agenda" / "WhatsApp".
- "+500 especialistas" → ella es UNA persona; eso es debilidad de ellos, no suya.

**Dónde Tefa les GANA (su ventaja real):**
1. **Cara y nombre.** Selia es anónima ("un especialista"). Tefa puede poner foto, nombre, historia → conexión humana que una plataforma no da.
2. **Credenciales verificables.** COLPSIC 187941 + RETHUS en `Person`/`Physician` JSON-LD. Selia no expone credenciales individuales; Tefa sí → más E-E-A-T para la IA.
3. **Especialización real.** Selia es genérica multi-nicho. Tefa puede ser *la* psicóloga del duelo migratorio.

---

## Datos de contacto de Selia (referencia)

- Email: hola@selia.co
- Teléfono: +57 304 4327844
- Audiencia (Semrush, may 2026 del portal pan-hispano comparable): México, España, Colombia
