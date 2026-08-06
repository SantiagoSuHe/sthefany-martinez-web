// Datos maestros (NAP) - fuente de verdad. Mantener idénticos en todos los perfiles.
export const SITE = {
  url: 'https://sthefanymartinez.com',
  name: 'Sthefany Martinez Bautista',
  role: 'Psicóloga',
  phone: '3115673745',
  phoneIntl: '+573115673745',
  whatsapp: 'https://wa.me/573115673745',
  whatsappMsg:
    'https://wa.me/573115673745?text=Hola%20Sthefany%2C%20quiero%20agendar%20una%20primera%20sesi%C3%B3n.',
  email: 'psico.sthefany07@gmail.com',
  colpsic: '187941',
  sessionMinutes: 60,
  // Fechas del contenido. `published` es la salida a producción del sitio.
  // `updated` se sube a mano cuando el contenido cambia de verdad: ponerla
  // automáticamente en cada despliegue sería fingir frescura.
  published: '2026-06-20',
  updated: '2026-08-06',
  tagline: 'Terapia online en español, estés donde estés',
  description:
    'Psicóloga online en español. Acompaño a personas en cualquier parte del mundo en pareja, ansiedad, autoestima, dependencia emocional y más, con sesiones por videollamada.',
} as const;

// Áreas que trabaja Tefa (orden = home). El slug es la ruta de su página.
export const NICHES = [
  { slug: 'terapia-de-pareja', name: 'Relación de pareja', hook: 'Discutimos por lo mismo una y otra vez y no sé cómo hablarnos.' },
  { slug: 'ansiedad', name: 'Ansiedad', hook: 'No puedo dejar de preocuparme y vivo con el cuerpo en alerta.' },
  { slug: 'autoestima', name: 'Autoestima e inseguridad', hook: 'Siento que no soy suficiente y me comparo todo el tiempo.' },
  { slug: 'dependencia-emocional', name: 'Dependencia emocional y límites', hook: 'Me cuesta poner límites y siempre termino diciendo que sí.' },
  { slug: 'regulacion-emocional', name: 'Regulación emocional', hook: 'Exploto con lo que siento y después me arrepiento.' },
  { slug: 'terapia-para-migrantes', name: 'Vivir en el extranjero', hook: 'Me siento en soledad lejos de casa y me cuesta adaptarme.' },
] as const;

// Perfiles verificados. Es lo que las IAs cruzan para confirmar que Tefa es real
// y para distinguirla de otras personas con nombre parecido. Deben ser URLs
// finales: un enlace que redirige debilita la resolución de entidad.
export const PROFILES = {
  doctoralia: 'https://www.doctoralia.co/perfil/sthefany-martinez-bautista',
  linkedin: 'https://www.linkedin.com/in/sthefany-martinez-bautista-psicologa/',
  google: 'https://www.google.com/maps?cid=6606470067170065203',
} as const;

const SAME_AS = [PROFILES.doctoralia, PROFILES.linkedin, PROFILES.google];

// Grafo de entidad para JSON-LD. Es lo que las IAs cruzan para verificar a Tefa.
export function entityGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE.url}/#tefa`,
        name: SITE.name,
        jobTitle: 'Psicóloga',
        description: SITE.description,
        // Su página de entidad es "Sobre mí", no la home.
        url: `${SITE.url}/sobre-mi/`,
        mainEntityOfPage: { '@id': `${SITE.url}/sobre-mi/#page` },
        image: `${SITE.url}/images/s1.JPG`,
        telephone: SITE.phoneIntl,
        email: SITE.email,
        worksFor: { '@id': `${SITE.url}/#consulta` },
        knowsLanguage: ['es'],
        knowsAbout: [
          'Terapia cognitivo-conductual',
          'Terapia de aceptación y compromiso',
          'Terapia de pareja',
          'Ansiedad',
          'Autoestima',
          'Dependencia emocional',
          'Regulación emocional',
          'Duelo migratorio',
        ],
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Tarjeta Profesional',
            name: `Tarjeta Profesional de Psicólogo COLPSIC ${SITE.colpsic}`,
            // El número legible por máquina es lo que permite verificarla y
            // distinguirla de otras psicólogas con nombre parecido.
            identifier: {
              '@type': 'PropertyValue',
              propertyID: 'COLPSIC',
              name: 'Tarjeta Profesional de Psicólogo',
              value: SITE.colpsic,
            },
            recognizedBy: {
              '@type': 'Organization',
              name: 'Colegio Colombiano de Psicólogos (COLPSIC)',
              url: 'https://www.colpsic.org.co/',
            },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Registro',
            name: 'RETHUS (Registro Único Nacional del Talento Humano en Salud)',
            recognizedBy: {
              '@type': 'GovernmentOrganization',
              name: 'Ministerio de Salud y Protección Social de Colombia',
              url: 'https://www.minsalud.gov.co/',
            },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Especialización',
            name: 'Especialista en Psicología Jurídica y Forense, Universidad Santo Tomás',
          },
        ],
        // Formacion en telepsicologia: valida especificamente la practica online,
        // que es el nucleo del negocio.
        hasOccupation: {
          '@type': 'Occupation',
          name: 'Psicóloga clínica',
          occupationalCategory: '19-3033',
        },
        alumniOf: [
          {
            '@type': 'CollegeOrUniversity',
            name: 'Fundación Universitaria Konrad Lorenz',
            url: 'https://www.konradlorenz.edu.co/',
            sameAs: 'https://www.wikidata.org/wiki/Q5928524',
          },
          {
            '@type': 'CollegeOrUniversity',
            name: 'Universidad Santo Tomás',
            url: 'https://www.usta.edu.co/',
            sameAs: 'https://www.wikidata.org/wiki/Q3550301',
          },
        ],
        sameAs: SAME_AS,
      },
      {
        '@type': 'MedicalBusiness',
        '@id': `${SITE.url}/#consulta`,
        name: `${SITE.name}, Psicóloga`,
        description: SITE.description,
        founder: { '@id': `${SITE.url}/#tefa` },
        employee: { '@id': `${SITE.url}/#tefa` },
        medicalSpecialty: 'Psychiatric',
        availableLanguage: 'es',
        // "Worldwide" no es un lugar. Se declara el país base y que atiende online.
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bogotá',
          addressRegion: 'Cundinamarca',
          addressCountry: 'CO',
        },
        areaServed: { '@type': 'Country', name: 'Worldwide' },
        availableService: {
          '@type': 'MedicalTherapy',
          name: 'Terapia psicológica online',
        },
        image: `${SITE.url}/images/s1.JPG`,
        telephone: SITE.phoneIntl,
        email: SITE.email,
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '08:00',
          closes: '20:00',
        },
        url: `${SITE.url}/`,
        sameAs: SAME_AS,
        // NO se incluye aggregateRating hasta tener reseñas reales (Paso 12).
        // Tampoco se publican precios: es una decisión pendiente y el JSON-LD
        // es público aunque no se vea en pantalla.
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: `${SITE.url}/`,
        name: `${SITE.name}, Psicóloga`,
        inLanguage: 'es',
        publisher: { '@id': `${SITE.url}/#consulta` },
        author: { '@id': `${SITE.url}/#tefa` },
      },
    ],
  };
}

// Enfoque terapéutico. Se explica, no solo se nombra: para quien busca ayuda,
// "cognitivo-conductual" a secas no dice nada. Bloque autocontenido a propósito,
// para que se entienda citado fuera de contexto.
export const MODALITY = {
  heading: '¿Qué es la terapia cognitivo-conductual?',
  whatItIs:
    'La terapia cognitivo-conductual parte de una idea sencilla: lo que piensas, lo que sientes y lo que haces se alimentan entre sí. Si cambias uno, se mueven los otros. En lugar de hablar del pasado sin rumbo, identificamos el patrón que sostiene el problema hoy y practicamos formas concretas de romperlo.',
  whyItWorks:
    'Es el enfoque más estudiado en psicología y funciona bien para lo que trabajo. Además encaja con mi forma de acompañar: es estructurado, tiene objetivos claros y un proceso con inicio y cierre, así que sabes hacia dónde vamos desde la primera sesión.',
  act: 'También trabajo con terapia de aceptación y compromiso (ACT), que suma una pieza clave: aprender a convivir con lo que no se puede cambiar y aun así avanzar hacia lo que te importa.',
} as const;

// Pasos para "cómo funciona" (reutilizado en home y páginas de problema).
export const HOW_STEPS = [
  {
    title: 'Te contactas y agendamos',
    text: 'Escríbeme por WhatsApp o pulsa el botón de agendar. Respondo personalmente y reservamos tu primera sesión.',
  },
  {
    title: 'Primera sesión de valoración',
    text: 'Nos conocemos y me cuentas qué quieres trabajar. En esta sesión entiendo tu situación y tus objetivos.',
  },
  {
    title: 'Te envío tu plan de trabajo',
    text: 'Con base en la valoración diseño tu plan de trabajo: objetivos claros y herramientas ajustadas a tu proceso. Mi terapia no es indefinida, trabajamos para llegar a resultados concretos.',
  },
  {
    title: 'Continúas a tu ritmo, sin compromiso',
    text: 'Si la propuesta te convence, seguimos tu proceso a tu propio ritmo, estés donde estés.',
  },
] as const;
