// Preguntas de la aplicación y cómo se califica a cada persona.
// Lo usan el formulario (navegador) y la acción del servidor: el puntaje SIEMPRE se calcula
// en el servidor con esta misma lista, así nadie puede mandarse un puntaje inventado.
//
// ⚠ PROVISORIO: estas preguntas y los rangos en pesos son un borrador armado con la estrategia
// del 16/12. Se reemplazan por las finales: cambiar textos, opciones y puntos acá alcanza.
//
// Cómo se califica:
//  · Cada opción suma «puntos» (0 a 3). La suma da la temperatura: caliente, tibia o fría.
//  · La pregunta de inversión define el camino: checkout directo, llamada o llamada de alto ticket.
//  · La pregunta de área define el perfil del roadmap personalizado.

export type Camino = "checkout" | "llamada" | "alto-ticket" | "nutrir";
export type Temperatura = "caliente" | "tibia" | "fria";

export type Opcion = {
  id: string;
  texto: string;
  puntos: number;
  /** Solo en la pregunta de inversión. */
  camino?: Camino;
  /** Solo en la pregunta de área. */
  perfil?: string;
};

export type Pregunta = {
  id: string;
  titulo: string;
  ayuda?: string;
  opciones: Opcion[];
};

export const PREGUNTAS: Pregunta[] = [
  {
    id: "area",
    titulo: "¿Qué área querés transformar primero en tu 2027?",
    ayuda: "Con esto armamos tu roadmap personalizado.",
    opciones: [
      { id: "dinero", texto: "Dinero y trabajo", puntos: 1, perfil: "dinero" },
      { id: "vinculos", texto: "Vínculos y pareja", puntos: 1, perfil: "vinculos" },
      { id: "salud", texto: "Salud y cuerpo", puntos: 1, perfil: "salud" },
      { id: "todo", texto: "Todo junto: quiero ser otra mujer en 2027", puntos: 2, perfil: "identidad" },
    ],
  },
  {
    id: "momento",
    titulo: "¿Cómo estás hoy con esa área?",
    opciones: [
      { id: "estancada", texto: "Estancada hace tiempo, ya probé de todo", puntos: 3 },
      { id: "sostener", texto: "Avanzo, pero me cuesta sostenerlo", puntos: 3 },
      { id: "bien", texto: "Bastante bien, pero sé que puedo más", puntos: 2 },
      { id: "empezando", texto: "Recién empiezo a mirarlo", puntos: 1 },
    ],
  },
  {
    id: "masterclass",
    titulo: "¿Estuviste en la masterclass del sábado 19?",
    opciones: [
      { id: "completa", texto: "Sí, la vi completa", puntos: 3 },
      { id: "parte", texto: "Vi una parte", puntos: 2 },
      { id: "no", texto: "No pude verla", puntos: 1 },
    ],
  },
  {
    id: "decision",
    titulo: "¿Cuándo querés empezar a implementar?",
    opciones: [
      { id: "enero", texto: "En enero: ya estoy decidida", puntos: 3 },
      { id: "pronto", texto: "En los próximos meses", puntos: 2 },
      { id: "nose", texto: "Todavía no lo sé", puntos: 0 },
    ],
  },
  {
    id: "inversion",
    titulo: "¿Cuánto estás dispuesta a invertir en vos en tu 2027?",
    ayuda: "Es para todo el año: no hay respuesta correcta, es para recomendarte el camino que va con vos.",
    opciones: [
      { id: "hasta-300", texto: "Hasta $300.000", puntos: 1, camino: "checkout" },
      { id: "300-800", texto: "Entre $300.000 y $800.000", puntos: 2, camino: "llamada" },
      { id: "mas-800", texto: "Más de $800.000", puntos: 3, camino: "alto-ticket" },
      { id: "ahora-no", texto: "Hoy no puedo invertir", puntos: 0, camino: "nutrir" },
    ],
  },
];

/** Desde cuántos puntos una persona es caliente o tibia (el máximo hoy es 14). */
const UMBRAL = { caliente: 11, tibia: 7 };

export type Calificacion = {
  puntos: number;
  maximo: number;
  temperatura: Temperatura;
  camino: Camino;
  perfil: string;
};

/** Calcula la calificación. Devuelve null si falta alguna respuesta o alguna no existe. */
export function calificar(respuestas: Record<string, string>): Calificacion | null {
  let puntos = 0;
  let maximo = 0;
  let camino: Camino = "nutrir";
  let perfil = "identidad";

  for (const pregunta of PREGUNTAS) {
    const opcion = pregunta.opciones.find((o) => o.id === respuestas[pregunta.id]);
    if (!opcion) return null;
    puntos += opcion.puntos;
    maximo += Math.max(...pregunta.opciones.map((o) => o.puntos));
    if (opcion.camino) camino = opcion.camino;
    if (opcion.perfil) perfil = opcion.perfil;
  }

  const temperatura: Temperatura = puntos >= UMBRAL.caliente ? "caliente" : puntos >= UMBRAL.tibia ? "tibia" : "fria";
  return { puntos, maximo, temperatura, camino, perfil };
}

/** Pregunta y respuesta en texto, para que el equipo las lea sin tener que traducir ids. */
export function respuestasLegibles(respuestas: Record<string, string>) {
  return PREGUNTAS.map((p) => ({
    pregunta: p.titulo,
    respuesta: p.opciones.find((o) => o.id === respuestas[p.id])?.texto ?? "",
  }));
}
