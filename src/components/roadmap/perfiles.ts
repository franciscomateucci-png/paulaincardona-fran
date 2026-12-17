// Contenido del roadmap 2027: 9 perfiles = 3 áreas × 3 momentos.
//
// Cada roadmap se arma combinando tres piezas, así Paula escribe 15 bloques cortos y no 9 documentos:
//  · PERFILES: el nombre y la descripción de cada uno de los 9.
//  · AREAS: los archivos, la práctica, las acciones del área y cómo se cruza con las otras dos.
//  · MOMENTOS: el foco de cada mes, según cómo está hoy.
//
// ⚠ BORRADOR: textos provisorios hasta tener el material de Paula. Lo que está entre [corchetes] es
// parte de su método y lo completa Paula. Al terminar, pasar BORRADOR a false (saca el aviso de la página).
// Salud: solo hábitos y relación con el cuerpo. Nada de promesas médicas ni de dietas.

export const BORRADOR = true;

export type AreaId = "dinero" | "vinculos" | "salud";
export type MomentoId = "estancada" | "sostener" | "expandir";
export type PerfilId = `${AreaId}-${MomentoId}`;

type Archivo = { titulo: string; texto: string };
type Trio<T> = [T, T, T];

export type Area = {
  nombre: string;
  soltar: Archivo;
  encarnar: Archivo;
  practica: { titulo: string; intro: string; pasos: string[] };
  /** Dos acciones para enero, febrero y marzo. */
  acciones: Trio<[string, string]>;
  cruces: { area: string; texto: string }[];
};

export type Momento = {
  /** El foco de enero, febrero y marzo, y la acción que lo acompaña. */
  meses: Trio<{ foco: string; texto: string; accion: string }>;
};

export const MESES = ["Enero", "Febrero", "Marzo"] as const;

export const PERFILES: Record<PerfilId, { nombre: string; descripcion: string }> = {
  "dinero-estancada": {
    nombre: "La que sostiene todo",
    descripcion:
      "Trabajás, resolvés y te esforzás, pero el dinero entra y se va. No te falta capacidad: estás intentando llegar a otro lugar desde la misma exigencia de siempre.",
  },
  "dinero-sostener": {
    nombre: "La de los meses buenos",
    descripcion:
      "Ya viste que podés: hay meses en los que todo fluye. Después algo se cae y volvés a empezar. Tu trabajo en 2027 no es ganar más una vez, es que tu nuevo nivel se vuelva normal.",
  },
  "dinero-expandir": {
    nombre: "La que ya sabe que puede más",
    descripcion:
      "Tu dinero está en orden y tu vida funciona. Lo que te incomoda es saber que te quedaste cómoda en un techo que ya no es tuyo.",
  },
  "vinculos-estancada": {
    nombre: "La que espera que cambien",
    descripcion:
      "Distintas personas, la misma historia. Diste mucho esperando que el otro se diera cuenta. Tu 2027 empieza cuando dejás de mirar al otro y volvés a elegirte.",
  },
  "vinculos-sostener": {
    nombre: "La que se pierde en el otro",
    descripcion:
      "Sabés poner límites y sabés lo que merecés, hasta que alguien te importa. Ahí te corrés de vos. Lo tuyo no es aprender más: es quedarte de tu lado.",
  },
  "vinculos-expandir": {
    nombre: "La que está lista para más amor",
    descripcion:
      "Tenés vínculos sanos y lo valorás. Ahora querés más profundidad: que te vean entera y animarte a recibir sin devolver enseguida.",
  },
  "salud-estancada": {
    nombre: "La que se dejó para después",
    descripcion:
      "Primero todos, después vos. Tu cuerpo te viene pidiendo lugar hace tiempo. No necesitás exigirte más: necesitás volver a estar en tu propia lista.",
  },
  "salud-sostener": {
    nombre: "La de los lunes",
    descripcion:
      "Empezás con todo y a las semanas lo soltás. No es falta de voluntad: es que te cuidás desde el castigo, y nadie sostiene un castigo por mucho tiempo.",
  },
  "salud-expandir": {
    nombre: "La que quiere vivir con energía",
    descripcion:
      "Te cuidás y se nota. Lo que buscás ahora es otra cosa: una energía que te alcance para la vida grande que estás creando.",
  },
};

export const AREAS: Record<AreaId, Area> = {
  dinero: {
    nombre: "Dinero",
    soltar: { titulo: "[Archivo de pobreza · dinero]", texto: "[Por qué este archivo frena su dinero y cómo se nota en el día a día.]" },
    encarnar: { titulo: "[Archivo de riqueza · dinero]", texto: "[Cómo piensa, decide y actúa la mujer que ya lo encarnó.]" },
    practica: {
      titulo: "Mirar tu dinero sin pelearte",
      intro: "Diez minutos, una sola vez esta semana.",
      pasos: [
        "Abrí tus cuentas y anotá cuánto hay hoy. Solo el número, sin juzgarlo.",
        "Escribí la primera frase que te aparece en la cabeza al verlo.",
        "Debajo, escribí qué diría la mujer que querés ser en diciembre de 2027.",
      ],
    },
    acciones: [
      ["Anotá durante una semana todo lo que entra y todo lo que sale.", "Elegí el número que querés ver en tu cuenta a fin de año."],
      ["Revisá un precio, un sueldo o un acuerdo que te está quedando chico.", "Separá una parte fija de lo que entra, aunque sea mínima."],
      ["Tomá una decisión de dinero que venís postergando.", "Compará tus números con los de enero y escribí qué cambió en vos."],
    ],
    cruces: [
      { area: "Vínculos", texto: "Lo que aceptás cobrar suele parecerse a lo que aceptás recibir de los demás." },
      { area: "Salud", texto: "Cuando vivís en urgencia por el dinero, el primero que lo paga es tu descanso." },
    ],
  },
  vinculos: {
    nombre: "Vínculos",
    soltar: { titulo: "[Archivo de pobreza · vínculos]", texto: "[Por qué este archivo repite la misma historia en sus relaciones.]" },
    encarnar: { titulo: "[Archivo de riqueza · vínculos]", texto: "[Cómo ama, elige y pone límites la mujer que ya lo encarnó.]" },
    practica: {
      titulo: "La lista de lo que callaste",
      intro: "Quince minutos, en un lugar donde nadie te interrumpa.",
      pasos: [
        "Pensá en un vínculo que hoy te pesa.",
        "Escribí tres cosas que nunca le dijiste. No hace falta mandarlas.",
        "Marcá cuál de las tres es, en realidad, un pedido para vos misma.",
      ],
    },
    acciones: [
      ["Anotá en qué momentos decís que sí cuando querés decir que no.", "Escribí cómo se siente el vínculo que querés, sin ponerle nombre a nadie."],
      ["Poné un límite chico y sostenelo una semana.", "Pedí algo que normalmente resolvés sola."],
      ["Tené la conversación que venís esquivando.", "Elegí con quién querés pasar más tiempo este año, y agendalo."],
    ],
    cruces: [
      { area: "Dinero", texto: "Cuando dejás de necesitar que te aprueben, también cambia cómo cobrás y cómo negociás." },
      { area: "Salud", texto: "Lo que no decís queda en algún lado. Muchas veces lo primero que se afloja es el cuerpo." },
    ],
  },
  salud: {
    nombre: "Salud",
    soltar: { titulo: "[Archivo de pobreza · salud]", texto: "[Por qué este archivo la deja siempre para después.]" },
    encarnar: { titulo: "[Archivo de riqueza · salud]", texto: "[Cómo se trata y se cuida la mujer que ya lo encarnó.]" },
    practica: {
      titulo: "Una pregunta al despertar",
      intro: "Un minuto por día, durante siete días.",
      pasos: [
        "Antes de agarrar el teléfono, poné una mano en el pecho.",
        "Preguntate: «¿Qué necesita hoy mi cuerpo de mí?».",
        "Hacé una sola cosa de lo que aparezca, por chica que sea.",
      ],
    },
    acciones: [
      ["Elegí un horario para dormir y respetalo cinco noches por semana.", "Anotá qué cosas te dan energía y cuáles te la sacan."],
      ["Sumá un movimiento que disfrutes, no uno que te castigue.", "Agendá el control médico que venís postergando."],
      ["Sacá de tu semana una cosa que te agota y que no es tuya.", "Escribí tres cosas que tu cuerpo hizo posibles este verano."],
    ],
    cruces: [
      { area: "Dinero", texto: "Con energía decidís mejor, y casi todo lo que cambia tu economía empieza en una decisión." },
      { area: "Vínculos", texto: "Cuando te cuidás vos, dejás de pedirle al otro que lo haga en tu lugar." },
    ],
  },
};

export const MOMENTOS: Record<MomentoId, Momento> = {
  estancada: {
    meses: [
      { foco: "Soltar", texto: "Antes de sumar nada, hacé lugar.", accion: "Elegí una sola cosa que vas a dejar de hacer este mes." },
      { foco: "Elegir", texto: "Una dirección clara, sin abrir diez frentes.", accion: "Escribí tu intención para 2027 en una sola frase." },
      { foco: "Moverte", texto: "Pasos chicos, pero tuyos.", accion: "Contale a alguien de confianza en qué estás trabajando." },
    ],
  },
  sostener: {
    meses: [
      { foco: "Ver el patrón", texto: "Descubrí en qué momento exacto lo soltás.", accion: "Anotá la última vez que abandonaste algo y qué pasó justo antes." },
      { foco: "Bajar la vara", texto: "Que sea tan simple que puedas hacerlo en un mal día.", accion: "Definí tu versión mínima: lo que hacés aunque no tengas ganas." },
      { foco: "Volverlo tuyo", texto: "Que deje de ser un esfuerzo y pase a ser quien sos.", accion: "Cuando te caigas, volvé al otro día. Anotá cada vuelta." },
    ],
  },
  expandir: {
    meses: [
      { foco: "Ver tu techo", texto: "Reconocé dónde te acomodaste.", accion: "Escribí qué querrías si supieras que no puede salir mal." },
      { foco: "Incomodarte", texto: "Elegí un paso que te dé un poco de vértigo.", accion: "Ponele fecha a algo que hoy te queda grande." },
      { foco: "Recibir", texto: "Animate a que llegue más de lo que pediste.", accion: "Durante una semana, recibí sin justificarte ni devolver enseguida." },
    ],
  },
};

export type Roadmap = { perfil: { nombre: string; descripcion: string }; area: Area; momento: Momento };

/** Arma el roadmap de un perfil («dinero-sostener»). Null si no existe. */
export function armarRoadmap(id: string): Roadmap | null {
  if (!Object.hasOwn(PERFILES, id)) return null;
  const [area, momento] = id.split("-") as [AreaId, MomentoId];
  return { perfil: PERFILES[id as PerfilId], area: AREAS[area], momento: MOMENTOS[momento] };
}
