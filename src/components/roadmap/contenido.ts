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
  /** Debajo del botón: por qué es simple y seguro. */
  confianza: ["Sin contraseña", "Tu link es solo tuyo", "Llega en unos minutos"],
  /** La hoja de papel dibujada al lado del formulario. */
  hoja: {
    etiqueta: "Hecho para vos",
    titulo: "Roadmap",
    para: "Preparado para",
    secciones: ["Tu diagnóstico", "Tu plan de enero a marzo", "Tu práctica diaria"],
    sello: "TU ROADMAP 2027 ✦ PARA VOS ✦",
    nota: "personal y confidencial",
  },
};

/**
 * {nombre}, {area} y {nivel} se reemplazan con los datos de cada persona (ver «personalizar»).
 * {femenino|masculino} se resuelve según cómo eligió que le hablemos (ver src/lib/trato.ts).
 * Las secciones se numeran solas (01, 02…).
 */
export const PAGINA = {
  aviso: "Borrador: textos provisorios hasta tener el material de Paula",
  salir: { pregunta: "¿No sos", boton: "Entrar con otro mail" },
  guardar: "Guardar como PDF",
  guardarAyuda: "En la pantalla que se abre, elegí «Guardar como PDF».",
  /** Barra de abajo e índice: para moverse con el pulgar. */
  barra: {
    empezar: "Empezar mi recorrido",
    seguir: "Seguir donde dejé",
    indice: "Índice",
    abrirIndice: "Abrir el índice",
    siguiente: "Ir a la sección siguiente",
    cerrar: "Cerrar",
    practica: "Ir a mi práctica de hoy",
  },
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
  contaste: {
    antetitulo: "Lo que nos contaste",
    titulo: "{nombre}, esto es lo que nos contaste",
    deseo: "Lo que querés manifestar en 2027",
    dolor: "Lo que te está pasando hoy, y lo que te frena",
    // Solo si no se pudieron leer sus respuestas.
    sinRespuestas: "Elegiste empezar por {area}, y sentís que hoy estás en el nivel del {nivel}.",
    remate: ["Lo escribiste vos.", "Este roadmap está hecho a partir de eso."],
  },
  diagnostico: {
    antetitulo: "Lo que leímos en vos",
    titulo: "Tu diagnóstico",
    nivel: "Sentís que hoy estás en el nivel del {nivel}, y querés empezar por {area}.",
    remate: ["No es un defecto tuyo.", "Es un archivo viejo, y se puede cambiar."],
    instruccionTitulo: "Cómo leer este roadmap",
    instruccion: "Todo lo que sigue sale de lo que respondiste en tu aplicación. Leelo con calma, con un cuaderno cerca, y subrayá lo que te incomode: por ahí es.",
  },
  nivel: { antetitulo: "Tu nivel", titulo: "Hoy estás en el nivel del", vivis: "Así lo vivís", protege: "Lo que te protege", cuesta: "Lo que te cuesta" },
  bucle: {
    antetitulo: "Tu vieja identidad",
    titulo: "Tu vieja identidad es adictiva",
    texto: "Entre quien sos hoy y quien querés ser hay una línea. Cada vez que la estás por cruzar, tu vieja identidad te tira para atrás. No porque sea mala: porque es lo conocido, y lo conocido se siente seguro.",
    remate: "Verlo es lo primero que lo rompe",
    boton: "Cortar el bucle",
  },
  archivos: {
    antetitulo: "Tus archivos", titulo: "El archivo que soltás y el que instalás", soltar: "Soltás", encarnar: "Encarnás",
    mantener: "Mantené apretado para soltarlo",
    ayuda: "Dejá el dedo apoyado un segundo más",
    espera: "Soltá el de arriba para ver el nuevo",
    soltado: "Ya lo soltaste",
  },
  plan: {
    antetitulo: "Tu plan",
    titulo: "Del hacer al ser, en tres meses",
    texto: "Primero hacés algo distinto. Después lo empezás a sentir. Al final, ya sos {esa mujer|ese hombre}. En ese orden.",
    progreso: "pasos hechos",
    nota: "Tu avance se guarda en este dispositivo.",
  },
  decision: {
    antetitulo: "Tu decisión puente",
    titulo: "Una decisión te cruza al otro lado",
    vieja: "Vieja identidad",
    nueva: "Nueva identidad",
    intro: "La decisión que tu vieja identidad no tomaría:",
    boton: "Me comprometo",
    firma: "Me comprometí el",
    /** Solo en el PDF, si todavía no firmó. */
    papel: "Firma y fecha:",
    texto: "No va a ser cómodo, y los resultados van a tardar un poco en aparecer. Al principio tu realidad todavía muestra a quien fuiste. Sostené la decisión igual.",
  },
  dia: {
    antetitulo: "Tu práctica diaria",
    titulo: "Cada día empieza de cero",
    texto: "Tres momentos cortos, durante siete días. Escribí aunque sea una palabra: cada día llena su luna.",
    /** En el PDF no se escribe en la pantalla: se marca a mano. */
    textoPapel: "Tres momentos cortos, durante siete días. Marcá cada día que lo hagas.",
    dia: "Día",
    de: "de",
    completo: "Día completo",
    sigue: "Mañana seguís con el día",
    semana: "Completaste los siete días. Leé lo que escribiste el primero y compará.",
    guardando: "Guardando…",
    guardado: "Guardado",
    sinGuardar: "Quedó guardado en este dispositivo. Lo volvemos a intentar cuando sigas escribiendo.",
    // El equipo tiene el link (roadmap_url en GHL): no prometer que nadie más lo lee.
    quienLee: "Se guarda con tu link personal. Solo lo leen vos y el equipo de Paula.",
  },
  futuro: {
    antetitulo: "Dos caminos",
    titulo: "Si nada cambia…",
    diciembre: "Nos dijiste cómo te sentirías:",
    subtitulo: "Y si lo sostenés…",
    deseo: "Lo que escribiste que querés:",
    texto: "Lo nuevo se entrena. Los primeros días cuesta más, y con cada repetición pesa menos, hasta que un día lo hacés sin pensarlo.",
    vieja: "lo de siempre",
    nueva: "lo nuevo",
    hoy: "hoy",
    despues: "marzo",
    nota: "Dibujo ilustrativo: cada proceso tiene su tiempo.",
    deslizar: "Deslizá de hoy a marzo",
    /** Lo que se lee al mover el dibujo: al principio, a mitad de camino y al final. */
    etapas: ["Al principio, lo de siempre pesa más.", "A mitad de camino, los dos pesan parecido.", "Lo nuevo ya pesa más que lo de siempre."],
  },
  mantra: { antetitulo: "Tu mantra", intro: "repetilo cada mañana, antes de mirar el teléfono" },
  carta: {
    antetitulo: "Una carta para vos",
    saludo: "{Querida|Querido} {nombre}:",
    // Si no sabemos hace cuánto la sigue (ver SIGUE en perfiles.ts).
    abre: "Gracias por animarte a mirar esto.",
    parrafos: [
      "Ponerle nombre a lo que te frena en {area} ya es más honesto que cualquier lista de propósitos.",
      "Quiero que te quedes con una sola idea: no necesitás ser {otra|otro}. Necesitás dejar de volver {a la|al} que ya no sos. Eso se entrena, un día a la vez, y con alguien al lado cuesta mucho menos.",
      "Guardá este roadmap y volvé a leerlo en marzo. Ojalá te cueste reconocerte.",
    ],
    despedida: "Te abrazo fuerte,",
    firma: "Pau",
    boton: "Quiero ir al siguiente nivel",
  },
  siguiente: { antetitulo: "El siguiente nivel" },
};

/** Reemplaza {nombre}, {area} y {nivel} en un texto. */
export function personalizar(texto: string, datos: { nombre: string; area: string; nivel: string }): string {
  return texto.replaceAll("{nombre}", datos.nombre).replaceAll("{area}", datos.area).replaceAll("{nivel}", datos.nivel);
}

/** Un texto largo, cortado en la última palabra que entra, con «…». */
export function recortar(texto: string, largo: number): string {
  if (texto.length <= largo) return texto;
  return `${texto.slice(0, largo).replace(/\s+\S*$/, "")}…`;
}

/** Lo que se llevan de la implementación, en el cierre. */
export const PILARES = [
  {
    numero: "I",
    titulo: "Acompañamiento cercano",
    texto: "Conmigo y con mi equipo desde enero, para que no lo sueltes justo cuando cuesta.",
  },
  {
    numero: "II",
    titulo: "Implementar, no acumular",
    texto: "Nada de teoría nueva: llevamos los archivos de riqueza a tu dinero, tus vínculos y tu salud.",
  },
  {
    numero: "III",
    titulo: "Sostener la frecuencia",
    texto: "Una comunidad {de mujeres |}en el mismo camino, para volver a tu centro cada vez que haga falta.",
  },
];

/** El cierre cambia según el camino de cada persona, sin nombrarlo nunca y sin precios. */
export const PROXIMO_PASO: Record<Camino, { titulo: string; texto: string; boton: string }> = {
  whatsapp: {
    titulo: "{nombre}, ya tenés el mapa. Hagámoslo {juntas|juntos}.",
    texto: "Escribinos por WhatsApp y te contamos cómo seguir con tu 2027.",
    boton: "Escribir por WhatsApp",
  },
  llamada: {
    titulo: "{nombre}, ya tenés el mapa. Hagámoslo {juntas|juntos}.",
    texto: "Conversemos 20 minutos sobre tu roadmap y sobre cómo acompañarte desde enero.",
    boton: "Elegir el día de mi llamada",
  },
  "alto-ticket": {
    titulo: "{nombre}, tu próximo nivel pide otra cercanía",
    texto: "Por lo que nos contaste, hay una forma más personal de acompañarte en tu 2027. Conversemos 20 minutos sobre tu roadmap.",
    boton: "Elegir el día de mi llamada",
  },
};
