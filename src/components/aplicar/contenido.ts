// Textos de la landing de aplicación post-masterclass (/aplicar).
// Lo que está entre [corchetes] todavía falta confirmar: en la página se ve resaltado en amarillo.
// Trato de «vos» y voz de Paula en primera persona, como en el registro.

import type { Destino } from "./cookie";
import type { Camino } from "./preguntas";

export const CIERRE_APLICACIONES = "23 de diciembre";

export const BOTON = "Quiero mi roadmap 2027";

export const FRANJA = "Aplicá hasta el 23/12 ✦ Arrancamos en enero";

export const ENCABEZADO = {
  antetitulo: "Después de la masterclass",
  // «2027» va resaltado en bordó.
  titulo: "Implementemos juntas tu 2027",
  bajada:
    "En la masterclass viste el camino. Ahora te acompaño a recorrerlo: [3 meses] cerca tuyo para que lo que aprendiste se vuelva tu vida, y no se quede en una noche de inspiración.",
  bajoBoton: "Aplicá en 2 minutos y recibí tu roadmap personalizado de regalo.",
  anotacion: "tu regalo te espera",
  cierre: `Aplicaciones abiertas hasta el ${CIERRE_APLICACIONES}`,
};

export const PROBLEMA = {
  titulo: "Saber qué hacer no alcanza",
  subtitulo: "lo difícil es sostenerlo",
  dolores: [
    "Terminás un curso con todo claro… y a las dos semanas volviste a lo de siempre.",
    "Enero arranca con energía. En marzo ya nadie se acuerda de la lista.",
    "Sabés que tenés que soltar el control, pero en el día a día la ansiedad gana.",
    "Cuando estás sola, la frecuencia se cae y no tenés a quién preguntarle.",
  ],
  remate: "No te falta información. Te falta acompañamiento.",
};

export const ACOMPANAMIENTO = {
  antetitulo: "Implementación 2027",
  titulo: "No es otro curso. Es hacerlo juntas.",
  bajada: "Todo lo que viste en la masterclass, llevado a tu vida real, paso a paso.",
  pilares: [
    {
      numero: "I",
      titulo: "Acompañamiento cercano",
      texto: "[3 meses] conmigo y con mi equipo desde enero, para que no la sueltes justo cuando cuesta.",
    },
    {
      numero: "II",
      titulo: "Implementar, no acumular",
      texto: "Nada de teoría nueva: llevamos los archivos de riqueza a tu dinero, tus vínculos y tu salud.",
    },
    {
      numero: "III",
      titulo: "Sostener la frecuencia",
      texto: "Una comunidad de mujeres en el mismo camino y [encuentros en vivo] para volver a tu centro.",
    },
  ],
};

export const ROADMAP = {
  antetitulo: "Tu regalo por aplicar",
  titulo: "Tu roadmap 2027 personalizado",
  texto:
    "Con tus respuestas armamos tu roadmap: por dónde empezar, qué soltar primero y cómo encarnar a la mujer que manifiesta tu 2027. Es tuyo, decidas lo que decidas después.",
  etiqueta: "Hecho para vos",
  areas: [
    { titulo: "Dinero", texto: "tu próximo nivel de ingresos" },
    { titulo: "Vínculos", texto: "pareja, familia y vos" },
    { titulo: "Salud", texto: "tu cuerpo y tu energía" },
  ],
  perfiles: "9 perfiles posibles: el tuyo sale de tus respuestas.",
};

/** Bajo el nombre de Paula, en «Quién es Paula» (en el registro dice «y si no me conocés…»). */
export const PAULA_SUBTITULO = "quien te va a acompañar";

export const PASOS = {
  antetitulo: "Cómo funciona",
  titulo: "Tres pasos, y empezás",
  items: [
    { titulo: "Completás tu aplicación", texto: "5 preguntas sobre tu momento y lo que querés para 2027. Te lleva 2 minutos." },
    { titulo: "Recibís tu roadmap", texto: "Te llega por mail: qué te está frenando, qué soltar y tu plan de enero a marzo." },
    { titulo: "Elegimos tu camino", texto: "Según tus respuestas, te mostramos cómo implementar tu 2027 con nosotras." },
  ],
};

export const PARA_QUIEN = {
  si: {
    titulo: "Es para vos si…",
    items: [
      "Viste la masterclass y sentiste que este es tu momento.",
      "Ya sabés lo que querés para 2027 y no querés hacerlo sola.",
      "Estás dispuesta a comprometerte desde enero.",
    ],
  },
  no: {
    titulo: "No es para vos si…",
    items: [
      "Buscás una técnica mágica sin hacer tu parte.",
      "Querés más información, no implementarla.",
    ],
  },
};

export const PREGUNTAS_FRECUENTES = {
  titulo: "Preguntas frecuentes",
  items: [
    {
      pregunta: "¿Aplicar tiene algún costo?",
      respuesta: "No. Aplicar es gratis y tu roadmap personalizado es tuyo, decidas lo que decidas.",
    },
    {
      pregunta: "¿Cuánto cuesta el acompañamiento?",
      respuesta:
        "Hay distintos caminos según tu momento. Con tu aplicación te recomendamos el que va con vos y te lo mostramos apenas terminás.",
    },
    {
      pregunta: "¿Se puede pagar en cuotas?",
      respuesta: "[Sí: hasta 12 cuotas con tarjeta y con Mercado Pago.]",
    },
    { pregunta: "¿Cuándo empieza?", respuesta: "En enero de 2027." },
    {
      pregunta: "No pude ver la masterclass completa, ¿puedo aplicar?",
      respuesta: "Sí. En la aplicación nos contás hasta dónde llegaste y lo tenemos en cuenta para tu roadmap.",
    },
    {
      pregunta: "¿Hasta cuándo puedo aplicar?",
      respuesta: `Hasta el ${CIERRE_APLICACIONES}. Después cerramos las aplicaciones para preparar el arranque de enero.`,
    },
  ],
};

export const CIERRE = {
  titulo: "Tu 2027 no se manifiesta en una noche",
  subtitulo: "se construye, y no tenés que hacerlo sola",
};

export const MODAL = {
  manuscrita: "tu 2027 empieza acá",
  titulo: "Aplicá y recibí tu roadmap",
  progreso: "Pregunta",
  tituloDatos: "¿A dónde te mandamos tu roadmap?",
  ayudaDatos: "Tu roadmap te llega a este mail.",
  enviar: "Enviar mi aplicación",
  enviando: "Enviando tu aplicación…",
  atras: "Atrás",
};

/** Después de aplicar. El texto y el botón cambian según el destino de cada persona. */
export const ENVIADA = {
  franja: "Aplicación recibida ✦ Falta un paso",
  antetitulo: "Aplicación recibida",
  titulo: "¡Gracias por aplicar!",
  manuscrita: "tu roadmap ya se está armando",
  destinos: {
    whatsapp: {
      texto: "Tu roadmap 2027 se está armando con tus respuestas: te llega por mail en unos 30 minutos. Mientras tanto, escribinos por WhatsApp: con tus respuestas te contamos cómo seguir.",
      boton: "Escribir por WhatsApp",
      bajada: "Se abre WhatsApp con el mensaje listo",
    },
    agenda: {
      texto: "Tu roadmap 2027 se está armando con tus respuestas: te llega por mail en unos 30 minutos. Por lo que nos contaste, el próximo paso es una charla con mi equipo: elegí el día y el horario que te queden cómodos.",
      boton: "Elegir el día de mi llamada",
      bajada: "20 minutos con mi equipo",
    },
    curso: {
      texto: "Tu roadmap 2027 se está armando con tus respuestas: te llega por mail en unos 30 minutos. Y como querías empezar sin una gran inversión, preparé algo para vos.",
      boton: "Quiero el curso grabado",
      bajada: "Pago seguro, en dólares o en pesos",
    },
  },
  /** Mientras falte el número o el link de pago (solo se ve si no están cargados). */
  falta: { whatsapp: "[Falta el número de WhatsApp del equipo]", curso: "[Falta el link de pago de Whop]" },
};

/**
 * Curso grabado de USD 47: la opción para quien quiere invertir menos de USD 250. No se anuncia en
 * público, solo aparece al terminar la aplicación y en el roadmap.
 */
export const CURSO = {
  antetitulo: "Solo para vos",
  titulo: "[Nombre del curso grabado]",
  precio: "USD 47",
  texto: "[Qué incluye: las clases grabadas para que empieces a implementar tu 2027 a tu ritmo.]",
  items: ["[Clase o módulo 1]", "[Clase o módulo 2]", "[Clase o módulo 3]"],
};

/** Link de pago de Whop del curso grabado. Vacío: se ve el aviso de que falta. */
export const LINK_CURSO = "";

/**
 * WhatsApp del equipo (solo números, con código de país, sin +). Ejemplo: "5491112345678".
 * Con más de un número, las aplicaciones se reparten entre todos: así ninguna línea recibe todos los
 * mensajes juntos. Cada persona cae siempre en el mismo, porque el número sale de su código.
 */
export const WHATSAPP_EQUIPO: string[] = [];

/** El número del equipo que le toca a un código, o "" si todavía no hay ninguno. */
function numeroWhatsapp(codigo: string): string {
  return WHATSAPP_EQUIPO[parseInt(codigo, 36) % WHATSAPP_EQUIPO.length] ?? "";
}

/** Mensaje que la persona le manda al equipo. El código une el chat con su aplicación. */
export function mensajeWhatsapp(nombre: string, codigo: string) {
  return `¡Hola! Soy ${nombre}. Completé mi aplicación y quiero saber cómo seguir con mi 2027 🤍 (código ${codigo})`;
}

/** A dónde va cada camino. Llamada y alto ticket agendan igual: el equipo los distingue en GHL. */
export const DESTINO: Record<Camino, Destino> = {
  curso: "curso",
  whatsapp: "whatsapp",
  llamada: "agenda",
  "alto-ticket": "agenda",
};

/** El link del próximo paso, o "" si todavía falta el número o el link de pago. */
export function linkDestino(destino: Destino, nombre: string, codigo: string): string {
  if (destino === "agenda") return "/agenda";
  if (destino === "curso") return LINK_CURSO;
  const numero = numeroWhatsapp(codigo);
  return numero ? `https://wa.me/${numero}?text=${encodeURIComponent(mensajeWhatsapp(nombre, codigo))}` : "";
}
