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

export const PAGINA = {
  aviso: "Borrador: textos provisorios hasta tener el material de Paula",
  hola: "Roadmap 2027 de",
  area: "Tu área",
  archivos: { antetitulo: "El cambio", titulo: "Lo que soltás y lo que encarnás", soltar: "Soltás", encarnar: "Encarnás" },
  practica: { antetitulo: "Empezá esta semana" },
  plan: { antetitulo: "Tu plan", titulo: "Tus primeros tres meses", progreso: "pasos hechos", nota: "Tu avance se guarda en este dispositivo." },
  cruces: { antetitulo: "Todo se toca", titulo: "Cómo mueve al resto de tu vida" },
  guardar: "Guardar como PDF",
  salir: "No soy",
};

/** Link de pago de la oferta 1. Vacío: quien tiene camino «checkout» va a WhatsApp, como el resto. */
export const LINK_CHECKOUT = "";

/** El cierre cambia según el camino de cada persona, sin nombrarlo nunca. */
export const PROXIMO_PASO: Record<Camino, { titulo: string; texto: string; boton: string }> = {
  checkout: {
    titulo: "Ya tenés el mapa. Hagámoslo juntas.",
    texto: "Saber qué hacer es el primer paso. En la Implementación 2027 te acompañamos a sostenerlo, desde enero.",
    boton: "Quiero implementarlo",
  },
  llamada: {
    titulo: "Ya tenés el mapa. Hagámoslo juntas.",
    texto: "Conversemos sobre tu roadmap y sobre cómo acompañarte a sostenerlo durante tu 2027.",
    boton: "Quiero hablar con el equipo",
  },
  "alto-ticket": {
    titulo: "Tu próximo nivel pide otra cercanía",
    texto: "Por lo que nos contaste, hay una forma más personal de acompañarte en tu 2027. Conversémoslo.",
    boton: "Quiero conversarlo",
  },
  nutrir: {
    titulo: "Empezá por acá, a tu ritmo",
    texto: "Con este roadmap ya tenés por dónde arrancar. Te espero en Instagram para seguir cerca.",
    boton: "Seguir a Paula en Instagram",
  },
};

export const INSTAGRAM = "https://www.instagram.com/paula.incardona/";

export function mensajeProximoPaso(nombre: string, codigo: string) {
  return `¡Hola! Soy ${nombre}. Ya vi mi roadmap 2027 y quiero saber cómo seguir 🤍 (código ${codigo})`;
}
