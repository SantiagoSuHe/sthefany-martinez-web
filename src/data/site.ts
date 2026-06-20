// Datos maestros (NAP) - fuente de verdad. Mantener idénticos en todos los perfiles.
export const SITE = {
  url: 'https://www.sthefanymartinez.co', // pendiente: dominio definitivo (Paso 8)
  name: 'Sthefany Martinez Bautista',
  role: 'Psicóloga',
  phone: '3115673745',
  phoneIntl: '+573115673745',
  whatsapp: 'https://wa.me/573115673745',
  whatsappMsg:
    'https://wa.me/573115673745?text=Hola%20Sthefany%2C%20quiero%20agendar%20una%20primera%20sesi%C3%B3n.',
  email: 'psico.sthefany07@gmail.com',
  colpsic: '187941',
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
        url: `${SITE.url}/`,
        knowsLanguage: ['es'],
        knowsAbout: [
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
          },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Registro',
            name: 'RETHUS (Registro Único Nacional del Talento Humano en Salud)',
          },
        ],
        alumniOf: [
          { '@type': 'CollegeOrUniversity', name: 'Fundación Universitaria Konrad Lorenz' },
          { '@type': 'CollegeOrUniversity', name: 'Universidad Santo Tomás' },
        ],
        // pendiente: completar con URLs reales (Google Business, Bing, plataformas Paso 6)
        sameAs: [
          'https://www.doctoralia.co/sthefany-martinez-bautista/psicologo/bogota',
          'https://www.linkedin.com/in/sthefany-martinez-bautista-psicologa',
        ],
      },
      {
        '@type': 'MedicalBusiness',
        '@id': `${SITE.url}/#consulta`,
        name: `${SITE.name}, Psicóloga`,
        founder: { '@id': `${SITE.url}/#tefa` },
        availableLanguage: 'es',
        areaServed: { '@type': 'Place', name: 'Worldwide' },
        telephone: SITE.phoneIntl,
        email: SITE.email,
        priceRange: '$$',
        url: `${SITE.url}/`,
        // NO se incluye aggregateRating hasta tener reseñas reales (Paso 12).
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: `${SITE.url}/`,
        name: `${SITE.name}, Psicóloga`,
        inLanguage: 'es',
      },
    ],
  };
}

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
