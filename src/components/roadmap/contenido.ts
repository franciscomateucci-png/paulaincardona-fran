// Textos fijos de la mini app del roadmap (/roadmap). El contenido de cada perfil está en perfiles.ts.

import type { Camino } from "@/components/aplicar/preguntas";

export const ACCESO = {
  antetitulo: "Roadmap 2027",
  titulo: "Entrá a tu roadmap",
  texto: "Poné el mail con el que hiciste tu aplicación y te mandamos tu link personal. Es solo tuyo y no necesitás contraseña.",
  campo: "Tu email",
  boton: "Mandame mi link",
  enviando: "Enviando…",
  enviadoTitulo: "Revisá tu correo",
  // No dice si el mail existe o no: así nadie puede averiguar quién hizo la aplicación.
  enviado:
    "Si ese mail hizo la aplicación, en unos minutos le llega el link. Mirá también en Promociones y Spam. Si ya lo pediste hoy, usá el mail que te llegó antes.",
  sinRoadmap: "¿Todavía no tenés el tuyo?",
  aplicar: "Hacé tu aplicación",
};

/** {nombre} y {area} se reemplazan con los datos de cada persona (ver «personalizar»). */
export const PAGINA = {
  aviso: "Borrador: textos provisorios hasta tener el material de Paula",
  salir: "No soy",
  guardar: "Guardar como PDF",
  guardarAyuda: "En la pantalla que se abre, elegí «Guardar como PDF».",
  /** Al pie de cada hoja del PDF, después del nombre. */
  pie: "Roadmap 2027 · Personal y confidencial",
  portada: {
    antetitulo: "Masterclass Manifestación Avanzada",
    titulo: "Roadmap personalizado",
    anio: "2027",
    bajada: "el mapa de lo que hoy te frena, y de cómo vas a sostener tu 2027",
    para: "Preparado para",
    documento: "Documento N.º",
    fecha: { mes: "Diciembre", anio: "2026" },
  },
  lectura: {
    antetitulo: "01 · Lo que nos contaste",
    titulo: "{nombre}, esto es lo que leímos en tus respuestas",
    instruccionTitulo: "Cómo leer este roadmap",
    instruccion: "Todo lo que sigue sale de lo que elegiste en tu aplicación. Leelo con calma, con un cuaderno cerca, y subrayá lo que te incomode: por ahí es.",
    area: "De todo lo que podías elegir, pusiste primero {area}.",
    frase: "Y cuando te preguntamos qué frase te describe mejor, elegiste esta:",
    remate: ["No es un defecto tuyo.", "Es un archivo viejo, y se puede cambiar."],
  },
  patron: { antetitulo: "02 · Lo que te frena", titulo: "Tu patrón se llama", vivis: "Así lo vivís", protege: "Lo que te protege", cuesta: "Lo que te cuesta" },
  bucle: {
    antetitulo: "03 · Tu vieja identidad",
    titulo: "Tu vieja identidad es adictiva",
    texto: "Entre quien sos hoy y quien querés ser hay una línea. Cada vez que la estás por cruzar, tu vieja identidad te tira para atrás. No porque sea mala: porque es lo conocido, y lo conocido se siente seguro.",
    remate: "Verlo es lo primero que lo rompe",
  },
  archivos: { antetitulo: "04 · Tus archivos", titulo: "El archivo que soltás y el que instalás", soltar: "Soltás", encarnar: "Encarnás" },
  plan: {
    antetitulo: "05 · Tu plan",
    titulo: "Del hacer al ser, en tres meses",
    texto: "Primero hacés algo distinto. Después lo empezás a sentir. Al final, ya sos esa mujer. En ese orden.",
    progreso: "pasos hechos",
    nota: "Tu avance se guarda en este dispositivo.",
  },
  decision: {
    antetitulo: "06 · Tu decisión puente",
    titulo: "Una decisión te cruza al otro lado",
    vieja: "Vieja identidad",
    nueva: "Nueva identidad",
    intro: "La decisión que tu vieja identidad no tomaría:",
    texto: "No va a ser cómodo, y los resultados van a tardar un poco en aparecer. Al principio tu realidad todavía muestra a quien fuiste. Sostené la decisión igual.",
  },
  dia: { antetitulo: "07 · Tu práctica diaria", titulo: "Cada día empieza de cero", texto: "Tres momentos cortos, durante siete días. Marcá cada día que lo hagas." },
  futuro: {
    antetitulo: "08 · Dos caminos",
    titulo: "Si nada cambia…",
    subtitulo: "Y si lo sostenés…",
    texto: "Lo nuevo se entrena. Los primeros días cuesta más, y con cada repetición pesa menos, hasta que un día lo hacés sin pensarlo.",
    vieja: "lo de siempre",
    nueva: "lo nuevo",
    hoy: "hoy",
    despues: "marzo",
    nota: "Dibujo ilustrativo: cada proceso tiene su tiempo.",
  },
  mantra: { antetitulo: "09 · Tu mantra", intro: "repetilo cada mañana, antes de mirar el teléfono" },
  carta: {
    antetitulo: "10 · Una carta para vos",
    parrafos: [
      "{nombre}, gracias por animarte a mirar esto. Ponerle nombre a lo que te frena en {area} ya es más honesto que cualquier lista de propósitos.",
      "Quiero que te quedes con una sola idea: no necesitás ser otra. Necesitás dejar de volver a la que ya no sos. Eso se entrena, un día a la vez, y con alguien al lado cuesta mucho menos.",
      "Guardá este roadmap y volvé a leerlo en marzo. Ojalá te cueste reconocerte.",
    ],
    despedida: "Te abrazo fuerte,",
    firma: "Pau",
    boton: "Quiero ir al siguiente nivel",
  },
  nivel: { antetitulo: "El siguiente nivel" },
};

/** Reemplaza {nombre} y {area} en un texto. */
export function personalizar(texto: string, datos: { nombre: string; area: string }): string {
  return texto.replaceAll("{nombre}", datos.nombre).replaceAll("{area}", datos.area);
}

/** El cierre cambia según el camino de cada persona, sin nombrarlo nunca. */
export const PROXIMO_PASO: Record<Camino, { titulo: string; texto: string; boton: string }> = {
  curso: {
    titulo: "{nombre}, ya tenés el mapa. Este es tu primer paso.",
    texto: "Las clases grabadas para empezar a implementar tu 2027 a tu ritmo, desde hoy.",
    boton: "Quiero el curso grabado",
  },
  whatsapp: {
    titulo: "{nombre}, ya tenés el mapa. Hagámoslo juntas.",
    texto: "Saber esto no alcanza: cuando pase el envión, lo que te sostiene es tener con quién. En la Implementación 2027 te acompañamos desde enero.",
    boton: "Quiero saber cómo sumarme",
  },
  llamada: {
    titulo: "{nombre}, ya tenés el mapa. Hagámoslo juntas.",
    texto: "Saber esto no alcanza: cuando pase el envión, lo que te sostiene es tener con quién. Conversemos 20 minutos sobre tu roadmap y cómo acompañarte.",
    boton: "Elegir el día de mi llamada",
  },
  "alto-ticket": {
    titulo: "{nombre}, tu próximo nivel pide otra cercanía",
    texto: "Por lo que nos contaste, hay una forma más personal de acompañarte en tu 2027. Conversemos 20 minutos sobre tu roadmap.",
    boton: "Elegir el día de mi llamada",
  },
};
