// Contenido de cada página de problema. Misma plantilla, distinto copy.
// Regla: nada de em dashes en textos públicos.
export interface Niche {
  slug: string;
  name: string;
  title: string; // H1 (keyword del problema)
  heroSub: string;
  symptoms: string[]; // espejo
  normalize: string;
  approach: string;
  modalityFit: string; // por qué la TCC encaja con ESTE problema
  /** Entidad de Wikidata del problema. Ancla la página a un concepto que las IAs ya entienden. */
  about?: { wikidata: string; type: 'MedicalCondition' | 'MedicalTherapy' | 'Thing'; name: string };
  faqs: { q: string; a: string }[];
  testimonial: string; // ejemplo hasta tener reseñas reales (Paso 12)
  /** Reseña real y verificable. Se cita de forma anónima, atribuida a la plataforma. */
  verifiedReview?: { text: string; source: string; url: string };
}

export const NICHES_CONTENT: Record<string, Niche> = {
  'terapia-de-pareja': {
    slug: 'terapia-de-pareja',
    name: 'Relación de pareja',
    title: 'Terapia de pareja online, en español',
    heroSub:
      'Cuando las discusiones se repiten y cuesta entenderse, un espacio guiado ayuda a volver a hablarse de verdad.',
    symptoms: [
      'Discutimos por lo mismo una y otra vez',
      'Siento que ya no nos sabemos comunicar',
      'Me cuesta expresar lo que siento sin que termine en pelea',
      'Hay distancia entre nosotros y no sé cómo acercarnos',
    ],
    normalize:
      'Que una relación pase por baches no significa que esté rota. Comunicarse bien es una habilidad, y como toda habilidad se puede aprender.',
    approach:
      'Trabajamos con terapia cognitivo-conductual para entender el patrón que los enreda, escucharse sin atacarse y llegar a acuerdos concretos para el día a día. Pueden venir en pareja o puedes empezar por tu cuenta.',
    modalityFit:
      'En pareja el patrón es casi siempre el mismo: una frase dispara una interpretación, la interpretación dispara una reacción y la reacción confirma la interpretación del otro. La terapia cognitivo-conductual sirve justo para eso, porque hace visible ese circuito y lo interrumpe con acuerdos que se practican entre sesiones.',
    about: { wikidata: 'https://www.wikidata.org/wiki/Q1423426', type: 'MedicalTherapy', name: 'Terapia de pareja' },
    faqs: [
      { q: '¿Tenemos que venir los dos?', a: 'Lo ideal es venir en pareja, pero puedes empezar por tu cuenta. Mucho cambia cuando una de las dos personas modifica su forma de comunicarse.' },
      { q: '¿Las sesiones son online?', a: 'Sí, online por videollamada desde cualquier país. Solo necesitan conexión a internet y un espacio privado.' },
      { q: '¿En cuánto tiempo se notan cambios?', a: 'Depende de cada pareja, pero solemos ver avances en las primeras semanas cuando hay compromiso de ambos.' },
    ],
    testimonial:
      'Durante las sesiones me dio muchas herramientas y ejercicios para trabajar la relación con mi pareja. Sabe escuchar y guiar durante todo el proceso.',
  },
  ansiedad: {
    slug: 'ansiedad',
    name: 'Ansiedad',
    title: 'Terapia para la ansiedad, online y en español',
    heroSub:
      'Si la preocupación no para y el cuerpo vive en alerta, hay formas concretas de recuperar la calma.',
    symptoms: [
      'No puedo dejar de preocuparme por todo',
      'Siento el cuerpo tenso o el corazón acelerado',
      'Me cuesta dormir porque le doy vueltas a las cosas',
      'A veces siento que me falta el aire o que pierdo el control',
    ],
    normalize:
      'La ansiedad es una respuesta natural que se queda encendida más de la cuenta. No estás exagerando y no tienes que atravesarlo en soledad.',
    approach:
      'Con terapia cognitivo-conductual aprendemos a reconocer lo que la dispara, a calmar el cuerpo cuando aparece y a cambiar los pensamientos que la alimentan, paso a paso.',
    modalityFit:
      'La ansiedad es el terreno donde más se ha estudiado la terapia cognitivo-conductual, y por una razón: la preocupación se sostiene sobre pensamientos que damos por ciertos sin revisarlos. Aquí los revisamos y practicamos herramientas para el cuerpo, que es donde la ansiedad se siente primero.',
    about: { wikidata: 'https://www.wikidata.org/wiki/Q154430', type: 'MedicalCondition', name: 'Ansiedad' },
    faqs: [
      { q: '¿La terapia online sirve para la ansiedad?', a: 'Sí. Un metaanálisis publicado en Cognitive Behaviour Therapy en 2018 (Carlbring y colegas) revisó estudios de terapia cognitivo-conductual a distancia y concluyó que sus resultados son equivalentes a los de la terapia presencial.' },
      { q: '¿Voy a necesitar medicación?', a: 'La terapia no receta medicación. Si en algún momento se valora necesaria, te orientaría para consultarlo con un psiquiatra.' },
      { q: '¿Cuánto dura el proceso?', a: 'Varía según cada persona. Muchas notan alivio en las primeras semanas al aprender herramientas para el día a día.' },
    ],
    testimonial:
      'Vivía con el pecho apretado todo el día. Aprendí a calmar el cuerpo y a no creerme cada pensamiento. Hoy duermo de nuevo.',
    // Reseña real (5 estrellas, jun 2026). Se cita de forma anónima y atribuida
    // a la plataforma, que es más creíble que una cita en primera persona sin fuente.
    verifiedReview: {
      text: 'Llegué sin poder dormir de tanta preocupación. Con las herramientas que me dio fui recuperando la calma y hoy me siento mucho mejor.',
      source: 'Opinión verificada en Doctoralia',
      url: 'https://www.doctoralia.co/perfil/sthefany-martinez-bautista',
    },
  },
  autoestima: {
    slug: 'autoestima',
    name: 'Autoestima e inseguridad',
    title: 'Terapia para la autoestima y la inseguridad, en español',
    heroSub:
      'Cuando la voz interna es dura y todo se compara, se puede aprender a tratarte de otra manera.',
    symptoms: [
      'Siento que no soy suficiente o que no valgo',
      'Me comparo todo el tiempo con los demás',
      'Los celos y la inseguridad me hacen daño',
      'Me cuesta reconocer lo que hago bien',
    ],
    normalize:
      'La autoestima no es algo con lo que se nace fijo. Se construye, y también se puede reparar.',
    approach:
      'Con terapia cognitivo-conductual revisamos de dónde viene esa voz crítica y entrenamos una forma más justa y amable de hablarte, sin caer en frases vacías.',
    modalityFit:
      'La voz que te dice que no eres suficiente no es un rasgo de tu carácter, es un hábito de pensamiento aprendido. La terapia cognitivo-conductual trabaja exactamente ahí: identificar esa voz, ponerla a prueba contra los hechos y reemplazarla por uno más justo, con ejercicios concretos y no con frases motivacionales.',
    about: { wikidata: 'https://www.wikidata.org/wiki/Q10981881', type: 'MedicalCondition', name: 'Autoestima' },
    faqs: [
      { q: '¿Se puede mejorar la autoestima en la edad adulta?', a: 'Sí. A cualquier edad se puede cambiar la forma en que te hablas y te tratas.' },
      { q: '¿Esto sirve para los celos?', a: 'Sí. Los celos y la comparación suelen tener raíz en la inseguridad, y eso es justo lo que trabajamos.' },
      { q: '¿Atiendes desde fuera de Colombia?', a: 'Sí, online en español desde cualquier país.' },
    ],
    testimonial:
      'Vivía comparándome y sintiéndome menos. Aprendí a verme con otros ojos y a dejar de exigirme tanto.',
  },
  'dependencia-emocional': {
    slug: 'dependencia-emocional',
    name: 'Dependencia emocional y límites',
    title: 'Terapia para la dependencia emocional y los límites',
    heroSub:
      'Si te cuesta poner límites o sientes que dependes demasiado de alguien, hay un camino para recuperar tu espacio.',
    symptoms: [
      'No sé poner límites y siempre digo que sí',
      'Me guardo lo que siento para evitar conflictos',
      'Siento que dependo emocionalmente de mi pareja',
      'Me cuesta estar bien cuando la otra persona no está',
    ],
    normalize:
      'Aprender a poner límites no es egoísmo, es cuidarte. Y se puede aprender a cualquier edad.',
    approach:
      'Con terapia cognitivo-conductual trabajamos en reconocer tus necesidades, decir lo que sientes sin culpa y sostener límites sanos sin romper los vínculos que quieres conservar.',
    modalityFit:
      'Decir que no cuesta porque hay una creencia debajo, casi siempre alguna versión de "si pongo un límite, me van a dejar de querer". La terapia cognitivo-conductual pone esa creencia sobre la mesa y entrena la conducta nueva en pasos pequeños, empezando por las situaciones que menos miedo dan.',
    about: { wikidata: 'https://www.wikidata.org/wiki/Q5803085', type: 'MedicalCondition', name: 'Dependencia emocional' },
    faqs: [
      { q: '¿Poner límites no me va a alejar de la gente?', a: 'Los límites sanos cuidan los vínculos, no los rompen. Aprendemos a ponerlos sin agredir y sin culpa.' },
      { q: '¿Esto sirve si estoy en una relación difícil?', a: 'Sí. Trabajamos tu bienestar y tu claridad, decidas lo que decidas sobre la relación.' },
      { q: '¿Es confidencial?', a: 'Totalmente. Todo lo que hablamos queda protegido por el secreto profesional.' },
    ],
    testimonial:
      'Vivía pendiente de los demás y olvidada de mí. Aprendí a poner límites sin sentirme culpable.',
  },
  'regulacion-emocional': {
    slug: 'regulacion-emocional',
    name: 'Regulación emocional',
    title: 'Terapia para la regulación emocional, en español',
    heroSub:
      'Cuando las emociones explotan o desbordan, se puede aprender a manejarlas sin reprimirlas.',
    symptoms: [
      'Exploto con lo que siento y luego me arrepiento',
      'Las emociones intensas me desbordan',
      'No sé qué hacer cuando me siento muy mal',
      'Paso de la calma al enojo en segundos',
    ],
    normalize:
      'Sentir intensamente no es un defecto. Lo que sí se puede entrenar es qué hacer con eso que sientes.',
    approach:
      'Combinando terapia cognitivo-conductual y aceptación y compromiso, aprendemos a identificar la emoción antes de que desborde, a calmarla en el momento y a responder en vez de reaccionar.',
    modalityFit:
      'Aquí uso las dos cosas a la vez. La terapia cognitivo-conductual entrena qué hacer en el momento en que la emoción sube, antes del punto de no retorno. La terapia de aceptación y compromiso aporta lo otro: dejar de pelear con lo que sientes, porque esa pelea es la que suele hacer que explote.',
    about: { wikidata: 'https://www.wikidata.org/wiki/Q2267800', type: 'MedicalCondition', name: 'Regulación emocional' },
    faqs: [
      { q: '¿Regular emociones es reprimirlas?', a: 'No. Regular es sentir sin que la emoción te controle. No se trata de tragarte nada.' },
      { q: '¿Sirve para el enojo y la tristeza?', a: 'Sí. Las herramientas aplican para emociones intensas de cualquier tipo.' },
      { q: '¿Cómo son las sesiones?', a: 'Online por videollamada, en un horario que se adapte a tu zona horaria, estés donde estés.' },
    ],
    testimonial:
      'Estallaba por todo y luego me sentía fatal. Hoy reconozco lo que siento antes de explotar y respondo distinto.',
  },
  'terapia-para-migrantes': {
    slug: 'terapia-para-migrantes',
    name: 'Vivir en el extranjero',
    title: 'Terapia online en español para quienes viven en el extranjero',
    heroSub:
      'Adaptarse a otro país cansa, y hacerlo en otro idioma cansa más. Habla con alguien que entiende tu experiencia, en tu propia lengua.',
    symptoms: [
      'Me siento en soledad aunque tenga gente alrededor',
      'Siento culpa por estar lejos de mi familia',
      'Extraño mi país y no logro adaptarme',
      'Tengo ansiedad por adaptarme a vivir en otro país',
    ],
    normalize:
      'Si te identificas con varios de estos, es normal. Estás atravesando un duelo migratorio real, y tiene nombre por algo.',
    approach:
      'Con terapia cognitivo-conductual y aceptación y compromiso te acompaño a procesar lo que dejaste, a adaptarte sin perderte y a construir bienestar donde estés, sin tener que traducir lo que sientes.',
    modalityFit:
      'Migrar trae dos cosas distintas: lo que se puede cambiar y lo que no. Para lo primero, la terapia cognitivo-conductual ayuda a construir rutina, vínculos y sensación de control en el lugar nuevo. Para lo segundo, la de aceptación y compromiso enseña a sostener la nostalgia y la culpa sin que te paralicen.',
    faqs: [
      { q: '¿Puedo tomar terapia si vivo fuera de Colombia?', a: 'Sí. Atiendo online en español desde cualquier país. Solo necesitas conexión a internet y un espacio privado.' },
      { q: '¿Cómo funciona la diferencia horaria?', a: 'Buscamos un horario que se adapte a tu zona. Tengo disponibilidad en distintas franjas.' },
      { q: '¿Necesito algún seguro o estatus migratorio?', a: 'No. No necesitas seguro médico ni ningún trámite migratorio para tomar sesiones.' },
    ],
    testimonial:
      'Llevaba meses con una sensación de soledad enorme en otro país. Poder hablar en mi idioma, con alguien que entendía lo que vivía, lo cambió todo.',
  },
};
