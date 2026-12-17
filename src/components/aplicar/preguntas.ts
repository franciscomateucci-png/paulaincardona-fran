// Preguntas de la aplicación y cómo se califica a cada persona.
// Lo usan el formulario (navegador) y la acción del servidor: el puntaje SIEMPRE se calcula
// en el servidor con esta misma lista, así nadie puede mandarse un puntaje inventado.
//
// Rangos de inversión y destinos: reunión con Santi del 17/12 (pendiente de confirmar con Fran).
//
// Cómo se califica:
//  · Cada opción suma «puntos» (0 a 3). La suma da la temperatura: caliente, tibia o fría.
//  · La pregunta de inversión define el camino (y con él, a dónde va la persona al terminar):
//      curso        → curso grabado de USD 47 (Whop)
//      whatsapp     → WhatsApp del equipo, para filtrar
//      llamada      → agenda una llamada
//      alto-ticket  → agenda una llamada, marcada como perfil alto (círculo o 1 a 1)
//  · Las preguntas de área y de patrón definen el roadmap (3 × 3 = 9). Sus ids son los de
//    src/components/roadmap/perfiles.ts: los textos se cambian libremente, los ids no.

export type Camino = "curso" | "whatsapp" | "llamada" | "alto-ticket";
export type Temperatura = "caliente" | "tibia" | "fria";

export type Opcion = {
  id: string;
  texto: string;
  puntos: number;
  /** Solo en la pregunta de inversión. */
  camino?: Camino;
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
      { id: "dinero", texto: "Dinero y trabajo", puntos: 0 },
      { id: "vinculos", texto: "Vínculos y pareja", puntos: 0 },
      { id: "salud", texto: "Salud y cuerpo", puntos: 0 },
    ],
  },
  {
    id: "patron",
    titulo: "¿Cuál de estas frases te describe mejor?",
    ayuda: "Elegí la que más te pasa, aunque te identifiques con más de una.",
    opciones: [
      { id: "infoxicacion", texto: "Consumo mucho contenido y no sé por dónde empezar", puntos: 0 },
      { id: "entretenimiento", texto: "Hice cursos, rituales y técnicas, pero mi vida sigue igual", puntos: 0 },
      { id: "sostener", texto: "Arranco con todo y a las semanas lo dejo", puntos: 0 },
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
    ayuda: "Pensalo para todo el año. No hay respuesta correcta: es para recomendarte el camino que va con vos.",
    opciones: [
      { id: "menos-250", texto: "Menos de USD 250", puntos: 1, camino: "curso" },
      { id: "250-500", texto: "Entre USD 250 y USD 500", puntos: 2, camino: "whatsapp" },
      { id: "500-1000", texto: "Entre USD 500 y USD 1.000", puntos: 3, camino: "llamada" },
      { id: "1000-2000", texto: "Entre USD 1.000 y USD 2.000", puntos: 3, camino: "llamada" },
      { id: "mas-2000", texto: "Más de USD 2.000", puntos: 3, camino: "alto-ticket" },
    ],
  },
];

/** Desde cuántos puntos una persona es caliente o tibia (el máximo hoy es 9). */
export const UMBRAL = { caliente: 8, tibia: 5 };

export type Calificacion = {
  puntos: number;
  maximo: number;
  temperatura: Temperatura;
  camino: Camino;
  /** Perfil del roadmap, «área-patrón»: por ejemplo, «dinero-sostener». */
  perfil: string;
};

/** Calcula la calificación. Devuelve null si falta alguna respuesta o alguna no existe. */
export function calificar(respuestas: Record<string, string>): Calificacion | null {
  let puntos = 0;
  let maximo = 0;
  let camino: Camino | undefined;

  for (const pregunta of PREGUNTAS) {
    const opcion = pregunta.opciones.find((o) => o.id === respuestas[pregunta.id]);
    if (!opcion) return null;
    puntos += opcion.puntos;
    maximo += Math.max(...pregunta.opciones.map((o) => o.puntos));
    if (opcion.camino) camino = opcion.camino;
  }
  if (!camino) return null;

  const temperatura: Temperatura = puntos >= UMBRAL.caliente ? "caliente" : puntos >= UMBRAL.tibia ? "tibia" : "fria";
  return { puntos, maximo, temperatura, camino, perfil: `${respuestas.area}-${respuestas.patron}` };
}

/** Pregunta y respuesta en texto, para que el equipo las lea sin tener que traducir ids. */
export function respuestasLegibles(respuestas: Record<string, string>) {
  return PREGUNTAS.map((p) => ({
    pregunta: p.titulo,
    respuesta: p.opciones.find((o) => o.id === respuestas[p.id])?.texto ?? "",
  }));
}
