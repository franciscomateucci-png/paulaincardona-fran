// Textos de la landing de aplicación post-masterclass (/aplicar).
// Lo que está entre [corchetes] todavía falta confirmar: en la página se ve resaltado en amarillo.
// Trato de «vos» y voz de Paula en primera persona, como en el registro.
// Hay varios tickets: la duración y los encuentros en vivo dependen del producto, así que acá no se prometen.

import type { Destino } from "./cookie";
import { PREGUNTAS, type Camino } from "./preguntas";

export const CIERRE_APLICACIONES = "23 de diciembre";

export const BOTON = "Quiero mi roadmap 2027";

export const FRANJA = "Aplicá hasta el 23/12 ✦ Arrancamos en enero";

export const ENCABEZADO = {
  antetitulo: "Después de la masterclass",
  // «2027» va resaltado en bordó.
  titulo: "Implementemos juntas tu 2027",
  bajada:
    "En la masterclass viste el camino. Ahora te acompaño a recorrerlo, para que lo que aprendiste se vuelva tu vida y no se quede en una noche de inspiración.",
  /** Debajo del botón, en el inicio y en el cierre. */
  sellos: ["Aplicás en 5 minutos", "Tu roadmap personalizado, de regalo"],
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

export const ROADMAP = {
  antetitulo: "Tu regalo por aplicar",
  titulo: "Tu roadmap 2027 personalizado",
  texto:
    "Con tus respuestas armamos tu roadmap: por dónde empezar, qué soltar primero y cómo encarnar a la mujer que manifiesta tu 2027. Es tuyo, decidas lo que decidas después.",
  etiqueta: "Hecho para vos",
  areas: [
    { titulo: "Dinero", texto: "tus ingresos y tu vocación" },
    { titulo: "Amor", texto: "pareja, familia y vos" },
    { titulo: "Salud", texto: "tu mente, tu energía y tu cuerpo" },
  ],
};

/** Bajo el nombre de Paula, en «Quién es Paula» (en el registro dice «y si no me conocés…»). */
export const PAULA_SUBTITULO = "quien te va a acompañar";

export const PASOS = {
  antetitulo: "Cómo funciona",
  titulo: "Tres pasos, y empezás",
  items: [
    { titulo: "Completás tu aplicación", texto: `${PREGUNTAS.length} preguntas sobre tu momento y lo que querés para 2027. Te lleva unos 5 minutos.` },
    { titulo: "Recibís tu roadmap", texto: "Te llega por mail: qué te está frenando, qué soltar y tu plan de enero a marzo." },
    { titulo: "Elegimos tu camino", texto: "Según tus respuestas, te mostramos cómo implementar tu 2027 con nosotras." },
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
  trato: "En tu roadmap te hablamos en",
  tratos: { f: "Femenino", m: "Masculino" },
  enviar: "Enviar mi aplicación",
  enviando: "Enviando tu aplicación…",
  atras: "Atrás",
  siguiente: "Siguiente",
};

/** Cuánto tarda el mail del roadmap. Es la espera de la automatización: docs/mailerlite-roadmap.md. */
const ESPERA_ROADMAP = "en unos 15 minutos";

/** Después de aplicar, para quien va a WhatsApp: se abre solo, y el botón queda por si no se abrió. */
export const ENVIADA = {
  franja: "Aplicación recibida ✦ Seguimos por WhatsApp",
  antetitulo: "Aplicación recibida",
  titulo: "¡Gracias por aplicar!",
  manuscrita: "tu roadmap ya se está armando",
  texto: `Te llevamos a WhatsApp para seguir con mi equipo. Tu roadmap 2027 te llega por mail ${ESPERA_ROADMAP}.`,
  boton: "Abrir WhatsApp",
  bajada: "Si no se abrió solo, tocá acá",
  /** Si la página se abre sin venir del formulario. */
  sinDatos: `Si ya completaste tu aplicación, tu roadmap 2027 te llega por mail ${ESPERA_ROADMAP}. Mirá también en Promociones y Spam.`,
  /** Mientras falte el número (solo se ve si no está cargado). */
  falta: { whatsapp: "[Falta el número de WhatsApp del equipo]" },
};

/** En /agenda, para quien llega directo del formulario. */
export const AVISO_AGENDA = {
  titulo: "¡Gracias por aplicar! Falta un paso",
  texto: `Tu roadmap 2027 te llega por mail ${ESPERA_ROADMAP}. Ahora elegí el día y el horario para verlo con mi equipo.`,
};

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

/** De dónde sale el mensaje: al terminar el formulario, o al final del roadmap. */
type Origen = "aplicacion" | "roadmap";

/** Mensaje que la persona le manda al equipo. El código une el chat con su aplicación. */
const MENSAJE: Record<Origen, string> = {
  aplicacion: "Completé mi aplicación y vengo a buscar mi roadmap 2027",
  roadmap: "Ya vi mi roadmap y quiero saber cómo seguir con mi 2027",
};

/** A dónde va cada camino. Llamada y alto ticket agendan igual: el equipo los distingue en GHL. */
export const DESTINO: Record<Camino, Destino> = {
  whatsapp: "whatsapp",
  llamada: "agenda",
  "alto-ticket": "agenda",
};

/** El link del próximo paso, o "" si todavía falta el número de WhatsApp. */
export function linkDestino(destino: Destino, nombre: string, codigo: string, origen: Origen): string {
  if (destino === "agenda") return "/agenda";
  const numero = numeroWhatsapp(codigo);
  const mensaje = `¡Hola! Soy ${nombre}. ${MENSAJE[origen]} 🤍 (código ${codigo})`;
  return numero ? `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}` : "";
}
