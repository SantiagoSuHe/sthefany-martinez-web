# Tefa — Visibilidad en IA (proyecto)

> Documento vivo. Aquí guardamos el contexto, el plan y el avance del proyecto para que cada psicóloga (Tefa) sea recomendada por agentes de IA (ChatGPT, Claude, Gemini, Perplexity) a pacientes potenciales, sin depender de pagar suscripciones costosas en directorios.

**Última actualización:** 2026-06-19

---

## Contexto

- **Profesional:** Sthefany ("Tefa"), psicóloga independiente, inicio de carrera, basada en Colombia. Atiende 100% online.
- **Objetivo:** Que cuando un paciente potencial le pregunte a una IA por una psicóloga para un problema concreto, la IA recomiende a Tefa.
- **Concepto clave:** Las IAs no recomiendan a quien paga publicidad, sino a la **entidad** (profesional) cuya información está mejor estructurada, **verificada por múltiples fuentes** y **fuertemente asociada a problemas muy concretos**.
- **Restricción:** Minimizar costos — priorizar perfiles y tácticas gratuitas.

### Público objetivo y posicionamiento
- **Tefa es psicóloga generalista online.** Atiende a hispanohablantes **en cualquier parte del mundo**, de forma virtual. **En Bogotá** ofrece además modalidad **presencial** (modelo híbrido); para el resto del mundo es 100% virtual.
- **Temas que atiende:** diversos (ver "Nichos"): pareja/comunicación, ansiedad, autoestima, dependencia emocional, regulación emocional, y también las dolencias de quienes **viven en el extranjero**. La experiencia migrante es **un tema más**, no el eje de la práctica.
- **Público (sin jerarquía rígida):** hispanohablantes dentro y fuera de Colombia. Quienes viven en el extranjero y ganan en monedas fuertes (USD/EUR) son un segmento interesante (pagan más sin sentir el costo, valoran la terapia en su lengua materna), pero son un complemento, no el centro.
- **Posicionamiento (titular):** "terapia online en español, estés donde estés" (generalista). Mantiene la puerta internacional abierta sin convertir la migración en EL tema; en Bogotá se comunica también lo presencial.
- **Implicación clave:** la web debe reflejar una práctica **general** (home generalista + una página por problema). "Latinos en el extranjero" es **una página secundaria**, una más del conjunto, no la columna vertebral. Los asistentes de IA, la web propia y los directorios sostienen el alcance; Google/Bing además anclan Colombia y el presencial en Bogotá.

### Hallazgos de investigación que guían el plan
- **ChatGPT usa el índice de Bing**, no Google. Bing Places es tan importante como Google Business.
- Las IAs **cruzan varias fuentes** antes de recomendar; el **NAP** (Nombre, Dirección, Teléfono) inconsistente reduce drásticamente las probabilidades.
- Fuentes que la IA trata como verificación de tercero en Colombia: **Doctoralia**, Psico.org, Psicología y Mente.
- Salud mental es categoría **YMYL** ("Your Money or Your Life") → barra de confianza más alta: exige **credenciales visibles** (tarjeta profesional, COLPSIC, RETHUS).
- En 2026 el **JSON-LD** es el estándar que Google, Bing, Perplexity y ChatGPT usan para entender una página. Para salud: `Physician` + `MedicalClinic` + `Person` con `sameAs` + `FAQPage`.
- Contenido **100% en español**, con alcance internacional ("estés donde estés"). Incluye a Colombia (donde además hay opción presencial en Bogotá), no la excluye.
- **Google Business / Bing Places NO sirven para que un cliente en USA/España la encuentre** (rankean por cercanía geográfica). Su valor real: verificación de entidad para la IA, búsquedas por nombre, y **mercado Colombia (incluido el presencial en Bogotá)**. Son cimientos importantes; para el segmento en el extranjero no son el canal.
- Para llegar al público en el exterior pesan más las **plataformas pan-hispanas y de "latinos en el extranjero"** (Psicología y Mente, Tu Mejor Versión Online, Terapia Hispana, Selia, Psyred): prestan autoridad ya indexada, ponen a Tefa frente al público exacto y generan reseñas que alimentan a la IA.
- Perplexity premia **recencia**; ChatGPT favorece contenido enciclopédico y cita Wikipedia (~48%) y Reddit (~11%).

### Reglas de redacción (textos públicos)
- **Prohibido usar em dashes (—) en cualquier texto público** (descripciones, web, perfiles, reseñas, posts). Delatan que el texto fue escrito por IA. Usar en su lugar comas, paréntesis, dos puntos o frases separadas.
- Lenguaje cálido, sencillo y humano, en español.

---

## Datos maestros (NAP) — fuente de verdad

> Todo perfil debe usar EXACTAMENTE estos datos, idénticos (mayúsculas, tildes, todo).

| Campo | Valor |
|---|---|
| Nombre canónico | **Sthefany Martinez Bautista** |
| Teléfono profesional | **3115673745** |
| Correo profesional | **psico.sthefany07@gmail.com** |
| Modalidad | Telemedicina / área de servicio (sin exponer dirección de casa) |
| Dominio | _(pendiente — Paso 8)_ |
| Núm. Colegiado (Doctoralia) | **187941** |
| Perfil Doctoralia | https://www.doctoralia.co/sthefany-martinez-bautista/psicologo/bogota |

### Nichos / problemas específicos (Paso 2) ✅
> 6 nichos principales (foco). Validados por demanda y por las fortalezas de Tefa. Las frases están en lenguaje del paciente: emocional, en forma de pregunta y describiendo el síntoma (73% usa lenguaje emocional, 54% pregunta). El nicho de experiencia migrante es **un tema más** del conjunto, no el eje; tiene baja competencia y vale la pena cubrirlo, pero la práctica es generalista.

**1. Relación de pareja y comunicación** _("terapia de pareja" = #1 en volumen)_
- "discutimos mucho y no nos sabemos comunicar"
- "no sé cómo expresarle a mi pareja lo que siento"
- "¿cómo mejorar la comunicación en mi relación?"
- "terapia de pareja online en español"

**2. Experiencia migrante / vivir en el extranjero** _(un tema más; baja competencia, lengua materna decisiva para este segmento)_
- "me siento solo aunque esté rodeado de gente"
- "siento culpa por estar lejos de mi familia"
- "extraño mi país y no logro adaptarme"
- "ansiedad por adaptarme a vivir en otro país"
- "duelo migratorio"
- "psicóloga en español para latinos/colombianos en USA / España"

**3. Ansiedad** _(top nacional junto con depresión)_
- "no puedo dejar de preocuparme por todo"
- "siento ansiedad y no sé cómo manejarla"
- "¿cómo controlar los ataques de pánico?"
- "psicóloga para ansiedad online en español"

**4. Autoestima, celos e inseguridad** _(autoestima = alta demanda; redes potencian la comparación)_
- "tengo celos y no los puedo controlar"
- "me comparo todo el tiempo con los demás"
- "siento que no soy suficiente / que no valgo"
- "¿cómo mejorar mi autoestima?"

**5. Dependencia emocional y límites** _("relaciones tóxicas" y "dependencia emocional" = muy buscados)_
- "no sé poner límites y siempre digo que sí"
- "me guardo todo lo que siento para evitar conflictos"
- "creo que dependo emocionalmente de mi pareja"
- "¿cómo salir de una relación tóxica?"

**6. Gestión / regulación emocional** _(demanda sólida y distintiva)_
- "exploto con mis emociones y luego me arrepiento"
- "no sé cómo reaccionar cuando me siento muy mal"
- "¿cómo manejar las emociones intensas?"

**Secundarios** (se mencionan en la web pero NO se construye alrededor — poca búsqueda ligada a "psicólogo", diluirían el foco): solución de conflictos / reorganización ante desempleo, hábitos saludables, establecimiento de metas y valores. Infantil/bullying: descartado como foco (parte la identidad entre dos audiencias).

---

## Plan — paso a paso

Marcado con ⭐ = mayor impacto y lo que casi nadie hace.
Estados: ⬜ Pendiente · 🟡 En proceso · ✅ Hecho

### FASE 0 — Cimientos
- ✅ **Paso 1 — Nombre canónico.** Definido: **Sthefany Martinez Bautista** (sin tildes, como se escribió). Teléfono y correo en "Datos maestros". Usar idéntico en todos los perfiles.
- ✅ **Paso 2 — Definir nichos.** Definidos 6 principales (ver "Nichos" arriba): pareja/comunicación, experiencia migrante (un tema más), ansiedad, autoestima/celos/inseguridad, dependencia emocional/límites, gestión emocional. Sin infantil. Guían web, foros y LinkedIn.

### FASE 1 — Perfiles y consistencia
> Las plataformas pan-hispanas / "latinos en el exterior" (Paso 6) aportan **autoridad ya indexada** y llegan al **segmento en el extranjero**. Google/Bing (Pasos 3-4) sirven a la **verificación de entidad, las búsquedas por nombre y el mercado Colombia (incluido el presencial en Bogotá)**. Ambas capas importan; ninguna es "la principal". Todas son baratas y alimentan a la IA.

- ✅ **Paso 3 — Google Business Profile.** Creado y verificado (cuenta psico.sthefany07@gmail.com). Nombre "Sthefany Martinez Bautista, Psicóloga"; tipo Service business; categoría "Psychologist/Psicólogo"; área de servicio Colombia; tel 3115673745 (NAP verificado ✓); chat WhatsApp (wa.me/573115673745); horario L–S 8am–8pm; descripción con nichos + presencial Bogotá. **Credencial añadida (jun 2026):** descripción ahora cierra con "Tarjeta Profesional COLPSIC 187941." (704/750 caract.). _Pendiente para subir profile strength: agregar servicios (nichos) y foto profesional._
- ✅ **Paso 4 — Bing Places for Business ⭐.** Creado por **importación desde Google Business** (login con Google de psico.sthefany07). Verificación automática. **Sync semanal con Google activo** → consistencia automática. Estado: pending publish (ETA 7–12 días). bizid 2226b85f-244c-4f6a-9d7a-ffb1615fe378. **Credencial COLPSIC 187941:** no editado a mano (Bing pide login OAuth de Google, frágil de automatizar y de bajo valor); queda a la espera de que el sync semanal propague la descripción nueva desde Google.
- 🟡 **Paso 5 — Doctoralia.** Perfil verificado, colegiado 187941. **Optimizado (jun 2026):** descripción reescrita con los 6 nichos + ángulo internacional (español, dentro y fuera de Colombia) + presencial Bogotá; enfermedades principales reorganizadas (quitado Acoso escolar, subido Conflictos de pareja → ahora: dependencia emocional, ansiedad, baja autoestima, conflictos de pareja, estrés). FAQPage automático. Cuenta de especialista = correo distinto al canónico (la de paciente con psico.sthefany07 fue eliminada). **Pendiente:** conseguir reseñas (0 hoy — mayor vacío). Reserva online/fotos/redes requieren plan pago (no crítico).
- ⬜ **Paso 6 — Plataformas pan-hispanas / latinos en el exterior ⭐ (canal internacional prioritario).** Registrarse en 2–3: **Psicología y Mente** (pan-hispana, muy indexada — la más valiosa; ojo: visibilidad en buscadores puede requerir plan pago), **Tu Mejor Versión Online** y **Terapia Hispana** (explícitas "latinos en el exterior"), **Selia** (colombiana con sección latinos en el extranjero), **Psyred / Psicólogo Plus** (marketplaces online internacionales). Prestan autoridad ya indexada, exponen a Tefa al público exacto y generan reseñas que alimentan a la IA. NAP idéntico. También Psico.org (Colombia).
- ✅ **Paso 7 — LinkedIn (rol = validación de entidad + reclutadores, NO captación).** URL real: linkedin.com/in/sthefany-martinez-bautista-psicología (con tilde → LinkedIn la codifica %C3%ADa; idealmente cambiar a `...-psicologa` sin tilde para un sameAs limpio). **Giro de estrategia (jun 2026):** el perfil NO se reconvierte a captación de pacientes. Se mantiene como perfil profesional atractivo a reclutadores; el objetivo es que una IA, al validar, confirme que Tefa es real, con experiencia y que ofrece estos servicios. **Aplicado:** nombre "Sthefany" correcto y consistente; agregado cargo actual **"Psicóloga | Práctica privada (Terapia online)"** (autónomo, jun 2026–actual, remoto/Bogotá) con descripción de nichos + reg. profesional 187941 + 5 aptitudes (Terapia online, Atención en crisis, Psicología clínica, Acompañamiento psicosocial, Terapia de pareja); titular con `| Terapia psicológica online` añadido al final (resto se conservó); **quitado el marco #OpenToWork "Presencial/Híbrido Bogotá"** (contradecía el posicionamiento online/internacional). Experiencia real (Línea Salvavidas 24/7, Bienestar U. Sergio Arboleda, Fundación San Antonio) = E-E-A-T fuerte, se conserva sin reencuadrar. Educación real: **Fundación Universitaria Konrad Lorenz + Universidad Sergio Arboleda** (NO Santo Tomás — corregido). Base: 337 seguidores, 327 contactos; ya publica sobre terapia online. **Pendiente menor:** verificarse (botón Verificar, gratis); cambiar tilde del custom URL.

### FASE 2 — Web propia ("centro de operaciones")
- ⬜ **Paso 8 — Dominio + web estática.** Dominio con nombre canónico. Web estática (rápida, rastreable). Todo en español, posicionamiento **generalista** ("terapia online en español, estés donde estés"); incluye a Colombia (con opción presencial en Bogotá) y al resto del mundo en virtual. **Arquitectura:** home generalista + una página por problema (pareja, ansiedad, autoestima, dependencia emocional, regulación emocional) + **"terapia para migrantes" como página secundaria, una más del conjunto**. NAP en el pie de cada página. Es el ancla de la entidad.
- ⬜ **Paso 9 — Schema JSON-LD ⭐.** No solo FAQPage. Incluir: `Physician` + `MedicalClinic`/`MedicalBusiness` (especialidad, modalidad online, `availableLanguage: Spanish`, `areaServed: Worldwide` — no solo Colombia), `Person` con `sameAs` enlazando TODOS los perfiles (LinkedIn, Doctoralia, plataformas, Google, Bing), y `FAQPage`. El `sameAs` es lo que une la entidad ante la IA.
- ⬜ **Paso 10 — Sección FAQ.** Preguntas reales del paciente con respuesta directa en las primeras 40–60 palabras. Una FAQ por nicho. Marcadas con `FAQPage`.
- ⬜ **Paso 11 — Páginas/artículos por nicho.** Una página por problema. Respuesta directa al inicio; un dato/estadística cada ~150–200 palabras; citar fuentes (APA, estudios).

### FASE 3 — Autoridad y prueba social
- ⬜ **Paso 12 — Reseñas con mención del problema.** Pedir a pacientes en Google, Doctoralia Y las plataformas del Paso 6 que mencionen el problema resuelto ("me ayudó con mi ansiedad estando lejos de mi familia"). Responder cada reseña. **Enlace público Doctoralia para pedir opiniones (sirve sin agendar por la plataforma):** https://www.doctoralia.co/anade-opinion/sthefany-martinez-bautista
- 🟡 **Paso 13 — Credenciales visibles (E-E-A-T) ⭐.** Credenciales reales (mayor a menor peso): **Tarjeta Profesional de Psicólogo (COLPSIC)** = núm. 187941 (confirmar que ese es el de la tarjeta); **RETHUS** (Registro Único Nacional del Talento Humano en Salud, emisor Ministerio de Salud — el más fuerte porque es **consultable públicamente**; Tefa debe consultar su número, suele ser distinto al de la tarjeta); **título** Fundación Universitaria Konrad Lorenz; **posgrado** Universidad Sergio Arboleda (confirmar nombre del programa); certificaciones serias del área (atención en crisis, prevención del suicidio) y años/roles de experiencia. **Regla:** mismo número + mismo nombre en todas las plataformas → la IA lo cruza y lo trata como verificación real.
  - **En la web propia (Paso 8, donde más pesan):** (1) sección **"Sobre mí"** con texto visible verificable ("Tarjeta Profesional COLPSIC 187941", "Registrada en RETHUS", universidad); (2) **pie de página** con nombre + registro en cada página; (3) dentro del **JSON-LD (Paso 9)**, en el bloque `Person`/`Physician`, como dato estructurado para la IA.
  - **LinkedIn (en proceso jun 2026):** agregando Tarjeta Profesional COLPSIC y RETHUS en sección "Licencias y certificaciones"; título y posgrado en "Educación"; reg. 187941 ya en la descripción del cargo.
  - **Doctoralia:** colegiado 187941 ya cargado y verificado; título y certificaciones en la sección de formación.
  - **Acciones pendientes:** confirmar con Tefa que 187941 = Tarjeta Profesional COLPSIC, su número RETHUS, fechas de expedición y nombre exacto del posgrado de Sergio Arboleda.
- ⬜ **Paso 14 — Foros (Reddit/Quora).** Perfil profesional respondiendo preguntas del nicho con valor clínico, sin vender. Firmar con nombre canónico + especialidad. En español priorizar Quora.

### FASE 4 — Mantenimiento (continuo)
- ⬜ **Paso 15 — Auditoría NAP.** Cada 1–2 meses: nombre, teléfono y modalidad idénticos en todas las plataformas.
- ⬜ **Paso 16 — Recencia.** 1 artículo o FAQ nueva al mes.
- ⬜ **Paso 17 — Monitoreo.** Cada mes preguntar a ChatGPT, Claude, Gemini y Perplexity: "recomiéndame una psicóloga en español para [nicho]" y "psicóloga en español para latinos en USA/España" y ajustar.

---

## Consideraciones operativas y legales (público internacional)

- **Pagos en monedas fuertes.** Poder recibir USD/EUR sin fricción: Wise, PayPal o Stripe. Definir tarifas diferenciadas (lo que un cliente en USA/España paga sin sentirlo es alto para Colombia). Santiago ya maneja USD (ARQ). _Pendiente: definir tarifas y medio de cobro._
- **Zonas horarias.** Ofrecer/comunicar disponibilidad compatible con USA y España.
- **Legal / jurisdicción (saber, no bloquea).** Rige el **principio territorial**: legalmente cuenta la regulación del país donde está el paciente. USA (muchos estados) exige licencia local para "terapia/psicoterapia"; España exige colegiación. Práctica común: posicionar como **"acompañamiento / apoyo psicológico online en español"** y dejar jurisdicción/ley aplicable claras en el consentimiento informado. Tefa debe revisar por país y cuidar el lenguaje en la web. _Pendiente: revisar y definir wording._

---

## Orden de arranque sugerido
- **Semana 1:** Pasos 1, 2 → 6 (plataformas pan-hispanas) → 3, 4, 5.
- **Semana 2:** Paso 7 → empezar Paso 12 (reseñas toman tiempo) → resolver pagos/tarifas.
- **Semanas 3–4:** Pasos 8, 9, 10, 11 (web + schema).
- **Continuo:** Pasos 13, 14, 15, 16, 17.

---

## Registro de avance / notas
> Agregar aquí lo que se vaya definiendo, decisiones, enlaces a perfiles creados, y aprendizajes del monitoreo.

- 2026-06-18 — Documento creado con contexto y plan inicial.
- 2026-06-18 — Paso 1 ✅ datos maestros registrados (nombre, teléfono, correo). Paso 2 ✅ 5 nichos principales definidos y validados con investigación (sin infantil).
- 2026-06-18 — Decisión: Tefa también ofrece sesiones presenciales en oficinas arrendadas en Bogotá (modelo híbrido). Se mantiene tipo Service business. Quitado "100% online" de la descripción.
- 2026-06-18 — **Paso 3 ✅ Google Business Profile creado y verificado.** Pendiente menor: servicios + foto.
- 2026-06-18 — **Paso 4 ✅ Bing Places creado** vía importación desde Google + sync semanal. Pending publish (ETA 7–12 días).
- 2026-06-18 — **Paso 5 🟡 Doctoralia:** perfil ya existía y verificado (colegiado 187941). Auditado. Pendiente: reseñas, activar reserva online, agregar nichos pareja/celos + ángulo dentro/fuera de Colombia.
- 2026-06-19 — **Paso 7 ✅ LinkedIn cerrado con giro de estrategia.** Hallazgo clave: el perfil NO estaba "casi vacío" como se creyó; estaba completo pero orientado a **búsqueda de empleo psicosocial/comunitario/forense** (titular keyword-stuffed, Acerca de tipo hoja de vida, banner #OpenToWork "Presencial/Híbrido Bogotá"). **Decisión del usuario:** no convertirlo en canal de captación; dejarlo como perfil profesional atractivo a reclutadores que además sirva de **validación de entidad para la IA** (real + con experiencia + ofrece estos servicios). Aplicado: cargo actual "Psicóloga | Práctica privada (Terapia online)" (autónomo, jun 2026, con descripción de nichos + reg. 187941 + 5 aptitudes), titular con `| Terapia psicológica online`, y **quitado el marco #OpenToWork**. Correcciones al doc: URL real es `...-psicología` (no bb9041337); educación es Konrad Lorenz + **Sergio Arboleda** (no Santo Tomás). **Aprendizaje:** LinkedIn es verificación, no captación — no sobre-invertir; el retorno real está en Paso 6 y reseñas de Doctoralia.
- 2026-06-19 — **Doctoralia optimizado vía panel pro:** descripción reescrita (nichos + internacional + presencial) y enfermedades principales reorganizadas (−Acoso escolar, +Conflictos de pareja). "Celos" no existe como enfermedad en Doctoralia. Eliminada la cuenta de paciente duplicada (psico.sthefany07); el especialista usa otro correo. Único pendiente real: reseñas (0).
- 2026-06-18 — Giro de estrategia: **público prioritario = hispanohablantes en el extranjero** (USD/EUR). Agregado nicho #2 "experiencia migrante". Reposicionamiento a "terapia online en español internacional". Aclarado que Google/Bing son verificación, no captación internacional; canal internacional = plataformas pan-hispanas (Paso 6). Agregadas consideraciones de pagos y legal.
- 2026-06-19 — **Corrección de posicionamiento (importante).** Tefa es psicóloga **generalista online**, no centrada en migrantes. Atiende hispanohablantes **en cualquier parte del mundo** (virtual); **en Bogotá, además, presencial** (híbrido). La experiencia migrante es **un tema más** entre sus nichos, no el eje. Se rebaja el énfasis "internacional/migrante" en todo el doc. La web será una **home generalista + una página por problema**, con "latinos en el extranjero" como **página secundaria** (una más del conjunto). Esto matiza el giro del 2026-06-18 (que había puesto a los migrantes casi como centro). Titular nuevo: "terapia online en español, estés donde estés".
- 2026-06-19 — **Paso 13 🟡 credenciales (E-E-A-T) iniciado.** Definidas las credenciales reales y dónde van (web, LinkedIn, Doctoralia, Google/Bing). **Google Business:** agregada "Tarjeta Profesional COLPSIC 187941" al final de la descripción (vía panel de dueño, cuenta psico.sthefany07). **Bing:** queda a la espera del sync semanal. **Aprendizaje operativo:** el navegador tenía logueada por defecto una cuenta vieja de Tefa, `stefamartinezba@gmail.com`, que figura con la grafía **"Sthephanie" (con ph)** — confirma el riesgo que veníamos vigilando; la ficha real se gestiona con `psico.sthefany07` (authuser=1). **Acciones pendientes Paso 13:** confirmar con Tefa que 187941 = Tarjeta Profesional COLPSIC, su número RETHUS, fechas de expedición y nombre del posgrado de Sergio Arboleda; agregar Tarjeta + RETHUS en LinkedIn "Licencias y certificaciones".

---

## Para la próxima sesión (retomar aquí)

**Estado:** Pasos 1-4 ✅ · Paso 5 Doctoralia 🟡 (optimizado; falta conseguir reseñas) · Paso 7 LinkedIn ✅ (cerrado como perfil de validación/reclutadores, no captación).

**LinkedIn — pendientes menores (no bloquean):** verificarse (botón Verificar, gratis, +60% visualizaciones) y cambiar la tilde del custom URL (`...-psicología` → `...-psicologa`) para un sameAs limpio. NO reconvertir el perfil a captación: la decisión es mantenerlo profesional/reclutadores; su valor para la IA es validar que es real y ofrece los servicios.

**Doctoralia — acción de Tefa:** enviar por WhatsApp el enlace de reseñas a pacientes (link en Paso 12), pidiendo que mencionen el problema resuelto.

**Siguiente paso grande del plan:** Paso 6 — registrar a Tefa en 2-3 plataformas pan-hispanas (Psicología y Mente, Tu Mejor Versión Online, Selia, Psyred). Aportan autoridad indexada y alcanzan al segmento en el extranjero; no son "el" canal principal, pero suman.

**Recordatorio:** vigilar la grafía "Sthephanie" (con ph) en cuentas viejas; unificar todo a "Sthefany".

---

## Pendientes / por generar
- [ ] Bloque JSON-LD completo (Physician + MedicalClinic + Person con sameAs + FAQPage, `areaServed: Worldwide`, `availableLanguage: Spanish`) listo para pegar.
- [ ] Definir tarifas y medio de cobro en USD/EUR (Wise/PayPal/Stripe).
- [ ] Revisar tema legal por país y definir wording ("acompañamiento/apoyo psicológico online").

## Fuentes de la investigación
- ChatGPT Local Search Data Sources — Local Falcon
- How ChatGPT Ranks Local Businesses Using Bing — TSEG
- Local Business AI Search Playbook 2026 — EvolveAMZ
- MedicalBusiness Schema for AI Search — Appear Online
- Medical Practice Schema — Syntora
- GEO Guide for Local Businesses 2026 — GrowthPro AI
- SEO for Therapists: How AI Search Changes Everything — Koppla
- Doctoralia (psicólogos Bogotá), Emprende Psicólogo (directorios)
