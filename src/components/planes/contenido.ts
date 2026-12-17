// Textos de /planes: página interna para que el equipo elija cómo se hace el roadmap.
// Presenta los dos planes en igualdad, sin recomendar ninguno. Base: 500 personas.
// Las preguntas del formulario NO van acá: la página las lee de src/components/aplicar/preguntas.ts.
//
// Costos: precios de lista de Anthropic a diciembre de 2026, por roadmap ~13 mil tokens de entrada
// (método de Paula reusado con caché + respuestas) y ~8 mil de salida (roadmap + razonamiento).

import type { Camino } from "@/components/aplicar/preguntas";

export const PERSONAS = 500;

export const ENCABEZADO = {
  antetitulo: "Para el equipo · Roadmap 2027",
  titulo: "Dos formas de hacer el roadmap",
  bajada: `Cada persona que aplica recibe su roadmap. Acá están los dos planes posibles, calculados para ${PERSONAS} personas, para elegir uno.`,
};

export type Plan = {
  letra: "A" | "B";
  nombre: string;
  resumen: string;
  pasos: string[];
  ventajas: string[];
  aTener: string[];
};

export const PLANES: Plan[] = [
  {
    letra: "A",
    nombre: "Sin IA",
    resumen: "9 roadmaps escritos y aprobados de antemano. Cada persona recibe el suyo según sus respuestas, completado con sus datos.",
    pasos: [
      "Completa las 5 preguntas de opciones del formulario.",
      "Ve la pantalla de gracias con su próximo paso: curso, WhatsApp o llamada.",
      "El área y la frase que eligió le asignan uno de los 9 roadmaps, completado con su nombre y sus otras respuestas.",
      "A los 30 minutos le llega el mail con su link: es el tiempo que le decimos que lleva armar su roadmap personalizado. Lo ve en la web y lo descarga en PDF.",
    ],
    ventajas: [
      "Costo cero por roadmap.",
      "Ya está online y probado.",
      "Paula aprueba cada palabra antes de que llegue a alguien.",
      "No depende de un servicio externo durante la venta.",
    ],
    aTener: [
      "Dos personas con las mismas respuestas reciben el mismo contenido: cambian el nombre y los detalles.",
      "Hay que escribir y revisar los 9 roadmaps con el material de Paula.",
    ],
  },
  {
    letra: "B",
    nombre: "Con IA",
    resumen: "Cada roadmap lo escribe Claude a medida, con el método de Paula y lo que la persona contó con sus palabras.",
    pasos: [
      "Completa el formulario: todas las preguntas abiertas, o las 5 de opciones más 2 o 3 abiertas.",
      "Ve la misma pantalla de gracias con su próximo paso.",
      "En segundo plano, Claude escribe su roadmap con el método de Paula y sus respuestas.",
      "Una segunda IA lo revisa sola. Si no pasa, se reescribe una vez; si vuelve a fallar, recibe el roadmap del plan A.",
      "A los 30 minutos le llega el mail con su link, con el mismo diseño y el mismo PDF.",
    ],
    ventajas: [
      "Cada roadmap usa las palabras de la persona.",
      "Puede tomar detalles que las opciones no captan.",
      "El equipo de ventas lee las respuestas abiertas antes de hablar con cada persona.",
    ],
    aTener: [
      "Hay que desarrollarlo: puede dejar el tiempo muy justo para la fecha de la venta.",
      "El formulario es más largo: algunas personas pueden dejarlo a la mitad.",
      "El costo depende de cuántas personas apliquen.",
    ],
  },
];

/** Comparación lado a lado: [tema, plan A, plan B]. */
export const COMPARACION: [string, string, string][] = [
  [`Costo para ${PERSONAS} personas`, "USD 0", "USD 45 a 130 (detalle abajo)"],
  ["Costo por persona", "USD 0", "USD 0,09 a 0,26"],
  ["Para tenerlo listo", "Ya está online. Falta el material de Paula", "Hay que desarrollarlo: puede dejar el tiempo muy justo para la fecha"],
  ["Qué prepara Paula", "El contenido de los 9 roadmaps (13 archivos y 3 patrones)", "Su método completo como guía para la IA"],
  ["Formulario", "5 preguntas de opciones", "Dos opciones: todas abiertas, o las 5 de opciones + 2 o 3 abiertas"],
  ["Qué se personaliza", "Nombre, frase elegida, área, masterclass, cuándo empieza y próximo paso", "Todo lo anterior + lo que escribe con sus palabras"],
  ["Revisión antes de que llegue", "Paula revisa los 9 una sola vez", "Una segunda IA lo revisa sola"],
  ["Cuándo le llega", "A los 30 minutos, por mail", "A los 30 minutos, por mail"],
  ["Si algo falla", "No depende de un servicio externo", "Recibe el roadmap del plan A"],
];

/** Costo del plan B para PERSONAS roadmaps, con dos modelos posibles. */
export const COSTOS = {
  titulo: `Plan B: cuánto cuesta para ${PERSONAS} personas`,
  columnas: ["", "Modelo más potente (Claude Opus 5.5)", "Modelo intermedio (Claude Sonnet 5.5)"],
  filas: [
    ["Escribir los roadmaps", "~USD 85", "~USD 43"],
    ["Revisar cada uno con una segunda IA", "~USD 13", "~USD 1"],
    ["Reintentos (10 a 15 %)", "~USD 15", "~USD 6"],
  ],
  total: ["Total", "USD 100 a 130", "USD 45 a 60"],
  lote: ["Procesados en lote", "USD 55 a 65", "USD 25 a 30"],
  notas: [
    "En lote cuesta la mitad, pero tarda más en generarse: normalmente menos de una hora y como máximo 24 horas. Con el mail a los 30 minutos, hay que generar de a uno, al precio total.",
    "Servidor y almacenamiento: a este volumen entran en el plan de Vercel actual.",
    "Precios de lista a diciembre de 2026. El total puede variar según el largo final del método de Paula.",
  ],
};

/** Preguntas abiertas posibles para el plan B: a definir con el equipo. */
export const PREGUNTAS_ABIERTAS = [
  "¿Qué querés que sea distinto en tu vida en diciembre de 2027?",
  "¿Qué probaste hasta ahora y por qué creés que no funcionó?",
  "Con tus palabras: ¿qué te frena hoy?",
];

export const FORMULARIO = {
  titulo: "El formulario hoy",
  bajada:
    "5 preguntas, más nombre, mail, país y WhatsApp. El área y la frase eligen el roadmap. Las otras tres suman puntos, y la de inversión además decide a dónde va la persona al terminar. El número de cada opción son sus puntos.",
  usos: {
    area: "Elige el roadmap",
    patron: "Elige el roadmap",
    masterclass: "Suma puntos y cambia un párrafo del roadmap",
    decision: "Suma puntos y cambia un párrafo del roadmap",
    inversion: "Suma puntos y decide a dónde va",
  } as Record<string, string>,
  abiertasTitulo: "En el plan B hay dos opciones: que todas las preguntas sean abiertas, o sumar 2 o 3 abiertas a las de opciones. Por ejemplo:",
  abiertasNota: "Si todas son abiertas, la IA también lee cuánto quiere invertir cada persona para mandarla al curso, a WhatsApp o a la llamada.",
  temperatura: "Temperatura: solo la ve el equipo en GHL, nunca la persona.",
};

export const DESTINO_TEXTO: Record<Camino, string> = {
  curso: "Curso grabado de USD 47, pago en Whop",
  whatsapp: "WhatsApp del equipo",
  llamada: "Agenda una llamada de 20 minutos",
  "alto-ticket": "Agenda la llamada, marcada como perfil alto",
};

export const SECCIONES = {
  titulo: "Qué trae el roadmap, en los dos planes",
  bajada: "Se ve en la web y se descarga como PDF A4 con el mismo diseño: una hoja por sección, con el nombre de la persona al pie.",
  items: [
    "Portada con su nombre",
    "Lo que leímos en vos",
    "Tu patrón",
    "Tu vieja identidad es adictiva",
    "El archivo que soltás y el que instalás",
    "Plan de enero, febrero y marzo, con casillas",
    "Tu decisión puente",
    "Práctica diaria de 7 días",
    "Si nada cambia… y si lo sostenés",
    "Tu mantra",
    "Carta de Pau",
    "El siguiente nivel, según su destino",
  ],
  muestras: "Ver las 9 muestras",
  muestrasNota: "Los textos marcados en amarillo son provisorios.",
};

export const PENDIENTES = {
  titulo: "Lo que hace falta en los dos planes",
  items: [
    "Link de pago de Whop y contenido del curso de USD 47.",
    "Número o números de WhatsApp del equipo.",
    "Confirmar la oferta (trimestral USD 250, anual USD 777) y qué incluye cada una.",
    "El material de Paula: los 13 archivos y los nombres de los 3 patrones.",
  ],
};
