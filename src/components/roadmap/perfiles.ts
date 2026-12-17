// Contenido del roadmap 2027: 9 perfiles = 3 áreas × 3 patrones.
//
// Cada roadmap se arma solo con las respuestas del formulario, combinando tres piezas:
//  · PERFILES: lo propio de cada uno de los 9 (nombre, descripción, decisión, riesgo y mantra).
//  · AREAS: los archivos de pobreza y de riqueza, y las acciones de cada mes.
//  · PATRONES: lo que la frena, cómo lo vive, el bucle, la práctica diaria y el foco de cada mes.
//
// ⚠ BORRADOR: textos provisorios hasta tener el material de Paula. Lo que está entre [corchetes] es
// parte de su método y lo completa Paula. Los nombres de los 3 patrones también hay que confirmarlos.
// Al terminar, pasar BORRADOR a false (saca el aviso de la página y apaga /roadmap/muestra).
// Nada de porcentajes, mediciones del cuerpo ni promesas médicas: solo lo que la persona respondió.

import { PREGUNTAS } from "@/components/aplicar/preguntas";

export const BORRADOR = true;

export type AreaId = "dinero" | "vinculos" | "salud";
export type PatronId = "infoxicacion" | "entretenimiento" | "sostener";
export type PerfilId = `${AreaId}-${PatronId}`;

type Archivo = { titulo: string; texto: string };
type Trio<T> = [T, T, T];

export type Perfil = {
  nombre: string;
  descripcion: string;
  /** La decisión que su vieja identidad no tomaría. */
  decision: string;
  /** Qué pasa en diciembre de 2027 si nada cambia. */
  riesgo: string;
  mantra: string;
};

export type Area = {
  nombre: string;
  /** Para usar en medio de una frase: «tu dinero». */
  enFrase: string;
  soltar: Archivo;
  encarnar: Archivo;
  /** Dos acciones para enero, febrero y marzo. */
  acciones: Trio<[string, string]>;
};

export type Patron = {
  nombre: string;
  descripcion: string;
  vivis: Trio<string>;
  protege: string;
  cuesta: string;
  bucle: [string, string, string, string];
  vieja: string;
  nueva: string;
  dia: Trio<{ momento: string; titulo: string; texto: string }>;
  /** El foco de enero (hacer), febrero (sentir) y marzo (ser), y la acción que lo acompaña. */
  meses: Trio<{ foco: string; texto: string; accion: string }>;
};

export const MESES = [
  { mes: "Enero", etapa: "Hacer" },
  { mes: "Febrero", etapa: "Sentir" },
  { mes: "Marzo", etapa: "Ser" },
] as const;

export const PERFILES: Record<PerfilId, Perfil> = {
  "dinero-infoxicacion": {
    nombre: "La de las mil pestañas abiertas",
    descripcion:
      "Leíste, guardaste y anotaste todo sobre dinero. Sabés más que la mayoría, y aun así tu cuenta no cuenta esa historia. No te falta una idea más: te falta elegir una.",
    decision: "Elegir un solo número para tu 2027 y tomar una decisión de dinero por semana, aunque no te sientas lista.",
    riesgo: "En diciembre vas a tener más cursos guardados y la misma conversación con tu cuenta.",
    mantra: "Ya sé lo suficiente. Elijo, me muevo y el dinero me encuentra en camino.",
  },
  "dinero-entretenimiento": {
    nombre: "La que ya probó todos los rituales",
    descripcion:
      "Visualizaste, escribiste, prendiste la vela. Mientras lo hacías te sentías abundante, y al otro día cobrabas lo mismo. La técnica no falló: nunca llegó a tus decisiones.",
    decision: "Cambiar un precio, un sueldo o un acuerdo que te queda chico, antes de empezar otra técnica.",
    riesgo: "En diciembre vas a conocer tres técnicas nuevas y vas a seguir cobrando igual.",
    mantra: "Mi abundancia no es un ritual: es cómo decido, cómo cobro y cómo recibo.",
  },
  "dinero-sostener": {
    nombre: "La de los meses buenos",
    descripcion:
      "Ya viste que podés: hay meses en los que todo fluye. Después algo se cae y volvés a empezar. Tu trabajo en 2027 no es ganar más una vez, es que tu nuevo nivel se vuelva normal.",
    decision: "Sostener en el mes malo lo mismo que hacés en el mes bueno.",
    riesgo: "En diciembre vas a recordar un par de meses increíbles y vas a estar empezando otra vez.",
    mantra: "Mi nuevo nivel es mi normal. Lo que construyo se queda conmigo.",
  },
  "vinculos-infoxicacion": {
    nombre: "La que analiza cada vínculo",
    descripcion:
      "Podés explicar tu historia, la del otro y la de los dos. Entender te tranquiliza, pero no te cambia de lugar. En los vínculos, la claridad aparece cuando hacés algo distinto.",
    decision: "Decir lo que te pasa sin ensayarlo veinte veces antes.",
    riesgo: "En diciembre vas a entender perfecto por qué se repitió la misma historia.",
    mantra: "No necesito entenderlo todo para elegirme hoy.",
  },
  "vinculos-entretenimiento": {
    nombre: "La que entiende todo y elige igual",
    descripcion:
      "Hiciste el trabajo: cartas, constelaciones, círculos. En la sala sos otra. Y cuando volvés a tu vida, aceptás lo mismo de siempre. Lo que falta no es sanar más: es elegir distinto.",
    decision: "Poner un límite real, con una persona real, esta misma semana.",
    riesgo: "En diciembre vas a tener otro proceso encima y la misma clase de vínculo al lado.",
    mantra: "Lo que aprendí lo vivo. Elijo de verdad, y me elijo primero.",
  },
  "vinculos-sostener": {
    nombre: "La que se pierde en el otro",
    descripcion:
      "Sabés poner límites y sabés lo que merecés, hasta que alguien te importa. Ahí te corrés de vos. Lo tuyo no es aprender más: es quedarte de tu lado.",
    decision: "Guardar un espacio de tu semana que no se mueve por nadie.",
    riesgo: "En diciembre vas a estar volviendo a buscarte, como cada vez que alguien te importó.",
    mantra: "Puedo amar sin irme de mí. Me quedo de mi lado.",
  },
  "salud-infoxicacion": {
    nombre: "La que guarda rutinas que no empieza",
    descripcion:
      "Tenés la rutina ideal, la receta ideal y el horario ideal, todo guardado en el teléfono. Tu cuerpo no necesita el plan perfecto: necesita que aparezcas hoy.",
    decision: "Empezar por algo tan chico que te dé un poco de vergüenza, y hacerlo hoy.",
    riesgo: "En diciembre vas a tener más rutinas guardadas y el mismo cansancio.",
    mantra: "Hoy aparezco para mí. Simple, imperfecta y presente.",
  },
  "salud-entretenimiento": {
    nombre: "La que probó de todo para estar bien",
    descripcion:
      "Retiros, respiraciones, detox, desafíos. Cada uno te hizo bien por unos días. Cuidarte se volvió un evento, y tu cuerpo necesita que sea tu vida de todos los días.",
    decision: "Cambiar el próximo reto por un solo hábito que puedas mantener todo el año.",
    riesgo: "En diciembre vas a estar buscando otro reinicio para tu cuerpo.",
    mantra: "Cuidarme no es un evento. Es cómo vivo mis días.",
  },
  "salud-sostener": {
    nombre: "La de los lunes",
    descripcion:
      "Empezás con todo y a las semanas lo soltás. No es falta de voluntad: te cuidás desde el castigo, y nadie sostiene un castigo por mucho tiempo.",
    decision: "Tratarte con cariño justo el día que no cumpliste.",
    riesgo: "En diciembre vas a estar esperando otro lunes.",
    mantra: "No empiezo de nuevo: sigo. Me cuido porque me quiero.",
  },
};

export const AREAS: Record<AreaId, Area> = {
  dinero: {
    nombre: "Dinero y trabajo",
    enFrase: "tu dinero",
    soltar: { titulo: "[Archivo de pobreza · dinero]", texto: "[Por qué este archivo frena su dinero y cómo se nota en el día a día.]" },
    encarnar: { titulo: "[Archivo de riqueza · dinero]", texto: "[Cómo piensa, decide y actúa la mujer que ya lo encarnó.]" },
    acciones: [
      ["Anotá durante una semana todo lo que entra y todo lo que sale.", "Elegí el número que querés ver en tu cuenta a fin de año."],
      ["Revisá un precio, un sueldo o un acuerdo que te está quedando chico.", "Separá una parte fija de lo que entra, aunque sea mínima."],
      ["Tomá una decisión de dinero que venís postergando.", "Compará tus números con los de enero y escribí qué cambió en vos."],
    ],
  },
  vinculos: {
    nombre: "Vínculos y pareja",
    enFrase: "tus vínculos",
    soltar: { titulo: "[Archivo de pobreza · vínculos]", texto: "[Por qué este archivo repite la misma historia en sus relaciones.]" },
    encarnar: { titulo: "[Archivo de riqueza · vínculos]", texto: "[Cómo ama, elige y pone límites la mujer que ya lo encarnó.]" },
    acciones: [
      ["Anotá en qué momentos decís que sí cuando querés decir que no.", "Escribí cómo se siente el vínculo que querés, sin ponerle nombre a nadie."],
      ["Poné un límite chico y sostenelo una semana.", "Pedí algo que normalmente resolvés sola."],
      ["Tené la conversación que venís esquivando.", "Elegí con quién querés pasar más tiempo este año, y agendalo."],
    ],
  },
  salud: {
    nombre: "Salud y cuerpo",
    enFrase: "tu salud",
    soltar: { titulo: "[Archivo de pobreza · salud]", texto: "[Por qué este archivo la deja siempre para después.]" },
    encarnar: { titulo: "[Archivo de riqueza · salud]", texto: "[Cómo se trata y se cuida la mujer que ya lo encarnó.]" },
    acciones: [
      ["Elegí un horario para dormir y respetalo cinco noches por semana.", "Anotá qué cosas te dan energía y cuáles te la sacan."],
      ["Sumá un movimiento que disfrutes, no uno que te castigue.", "Agendá el control médico que venís postergando."],
      ["Sacá de tu semana una cosa que te agota y que no es tuya.", "Escribí tres cosas que tu cuerpo hizo posibles este verano."],
    ],
  },
};

export const PATRONES: Record<PatronId, Patron> = {
  infoxicacion: {
    nombre: "Infoxicación",
    descripcion:
      "Consumís tanta información que ya no sabés qué funciona y qué no. Cada video abre una puerta nueva y ninguna se termina de cruzar. Buscar el cómo perfecto se volvió una forma muy prolija de no empezar.",
    vivis: [
      "Guardás posteos para «después», y después no llega.",
      "Antes de dar un paso necesitás una clase, una opinión o una señal más.",
      "Terminás el día agotada de pensar y sin haber movido nada.",
    ],
    protege: "Te cuida de equivocarte. Mientras seguís averiguando, nada puede salir mal.",
    cuesta: "Tu claridad, tu tiempo y la confianza en lo que ya sabés.",
    bucle: ["Aparece algo que querés cambiar", "Salís a buscar más información", "Sentís alivio: parece que avanzaste", "Nada cambió, y la duda es más grande"],
    vieja: "Averigua, compara y espera",
    nueva: "Elige, prueba y corrige",
    dia: [
      { momento: "Al despertar", titulo: "Tu voz primero", texto: "Antes de abrir el teléfono, escribí una frase: qué querés que pase hoy." },
      { momento: "Durante el día", titulo: "Una cosa hecha", texto: "Por cada contenido que consumas, hacé una acción de cinco minutos." },
      { momento: "Antes de dormir", titulo: "Lo que hiciste", texto: "Anotá una cosa que hiciste, no una que aprendiste." },
    ],
    meses: [
      { foco: "Cerrar pestañas", texto: "Menos información y una sola dirección.", accion: "Dejá de seguir diez cuentas y quedate con una sola guía." },
      { foco: "Escucharte", texto: "La respuesta que buscás afuera ya te habla adentro.", accion: "Antes de pedir una opinión, escribí la tuya." },
      { foco: "Confiar en vos", texto: "Decidir deja de darte miedo.", accion: "Tomá una decisión importante sin consultarla con nadie." },
    ],
  },
  entretenimiento: {
    nombre: "Entretenimiento espiritual",
    descripcion:
      "Coleccionás herramientas. Cada curso, ritual o técnica te levanta por unos días, y después volvés al mismo lugar. No es que no funcionen: se quedaron en la experiencia y no llegaron a tus decisiones.",
    vivis: [
      "Salís de cada taller encendida, y a la semana estás igual que antes.",
      "Tenés respuestas para todas tus amigas, menos para vos.",
      "Cuando algo se pone incómodo, buscás otra técnica.",
    ],
    protege: "Te cuida de la incomodidad de cambiar, y te deja sentir que ya estás en camino.",
    cuesta: "Años de trabajo interno que todavía no se ven en tu vida.",
    bucle: ["Algo te incomoda", "Encontrás una técnica nueva", "Te sentís en las nubes unos días", "La vida sigue igual y buscás otra"],
    vieja: "Busca, siente y vuelve a buscar",
    nueva: "Se compromete, aplica y lo vive",
    dia: [
      { momento: "Al despertar", titulo: "Una sola herramienta", texto: "Elegí una práctica que ya conozcas y hacé solo esa, todos los días." },
      { momento: "Durante el día", titulo: "Bajalo a un gesto", texto: "Preguntate: «¿Qué haría hoy la mujer que ya lo vive?». Y hacelo." },
      { momento: "Antes de dormir", titulo: "La prueba del día", texto: "Anotá una decisión que hoy tomaste distinto, aunque sea chica." },
    ],
    meses: [
      { foco: "Quedarte con una", texto: "Una práctica sostenida vale más que diez nuevas.", accion: "Elegí una sola herramienta y no sumes ninguna otra este mes." },
      { foco: "Sentirlo en lo cotidiano", texto: "No en el ritual: en la cocina, en el trabajo, en la charla difícil.", accion: "Elegí una situación de todos los días y vivila desde tu nueva identidad." },
      { foco: "Que se note", texto: "Tu vida empieza a mostrar lo que ya sabías.", accion: "Pedile a alguien cercano que te diga qué ve distinto en vos." },
    ],
  },
  sostener: {
    nombre: "No sostener",
    descripcion:
      "Arrancás con una fuerza enorme y soltás justo antes de que se vuelva tuyo. No te falta voluntad. Empezar te da energía, y cuando se vuelve rutina parece que algo anda mal. No anda mal: ahí empieza lo importante.",
    vivis: [
      "Tus lunes son impecables y tus jueves, no tanto.",
      "Un solo día que no cumplís alcanza para dejar todo.",
      "Ya te da un poco de vergüenza contar que empezaste algo nuevo.",
    ],
    protege: "Te cuida de probar en serio y descubrir que quizás no alcanza.",
    cuesta: "Resultados que estaban a semanas, y la confianza en tu propia palabra.",
    bucle: ["Arrancás con todo", "Se vuelve rutina o fallás un día", "Soltás, y sentís alivio", "Te prometés que la próxima es distinta"],
    vieja: "Arranca, se exige y suelta",
    nueva: "Baja la vara, vuelve y sigue",
    dia: [
      { momento: "Al despertar", titulo: "Tu versión mínima", texto: "Hacé la versión de dos minutos. Si después querés más, mejor." },
      { momento: "Durante el día", titulo: "Atrapá el «ya fue»", texto: "Cuando quieras soltar, anotá qué pasó justo antes. No para juzgarte: para verlo." },
      { momento: "Antes de dormir", titulo: "Marcá que volviste", texto: "Anotá si lo hiciste o si volviste. Las dos cosas cuentan igual." },
    ],
    meses: [
      { foco: "Bajar la vara", texto: "Que sea tan simple que puedas hacerlo en un mal día.", accion: "Definí tu versión mínima: lo que hacés aunque no tengas ganas." },
      { foco: "Quedarte en lo incómodo", texto: "Reconocé el momento exacto en el que querés soltar.", accion: "La próxima vez que quieras dejarlo, seguí tres días más." },
      { foco: "Volverlo tuyo", texto: "Deja de ser un esfuerzo y pasa a ser quien sos.", accion: "Contá las veces que volviste, no las que fallaste." },
    ],
  },
};

/** Cambia una frase del diagnóstico según su respuesta sobre la masterclass. */
export const SOBRE_MASTERCLASS: Record<string, string> = {
  completa: "Viste la masterclass completa, así que las ideas ya las tenés. Lo que sigue es bajarlas a tu vida.",
  parte: "Viste una parte de la masterclass. Con eso alcanza para empezar: acá tenés el orden.",
  no: "No pudiste ver la masterclass, y no pasa nada: este roadmap arranca desde el principio.",
};

/** Lo mismo, según cuándo quiere empezar. */
export const SOBRE_DECISION: Record<string, string> = {
  enero: "Y nos dijiste que ya estás decidida a empezar en enero. Por eso tu plan tiene fecha.",
  pronto: "Y nos dijiste que querés empezar en los próximos meses. Tu plan arranca en enero, pero podés correrlo a tu ritmo.",
  nose: "Todavía no sabés cuándo empezar, y está bien. Tu práctica diaria lleva unos minutos: podés arrancar por ahí.",
};

export type Roadmap = { perfil: Perfil; area: Area; patron: Patron; /** La frase que eligió en el formulario. */ frase: string };

/** Arma el roadmap de un perfil («dinero-sostener»). Null si no existe. */
export function armarRoadmap(id: string): Roadmap | null {
  if (!Object.hasOwn(PERFILES, id)) return null;
  const [area, patron] = id.split("-") as [AreaId, PatronId];
  const frase = PREGUNTAS.find((p) => p.id === "patron")?.opciones.find((o) => o.id === patron)?.texto ?? "";
  return { perfil: PERFILES[id as PerfilId], area: AREAS[area], patron: PATRONES[patron], frase };
}
