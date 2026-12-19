// Contenido del roadmap 2027: 9 perfiles = 3 áreas × 3 niveles (hacer, sentir, ser).
//
// Cada roadmap se arma solo con las respuestas del formulario, combinando estas piezas:
//  · PERFILES: lo propio de cada uno de los 9 (nombre, descripción, decisión, riesgo y mantra).
//  · AREAS: los archivos de pobreza y de riqueza, y las acciones de cada mes.
//  · NIVELES: cómo se vive ese nivel, el bucle, la práctica diaria y el foco de cada mes.
//  · INTENTOS, SIGUE y FALTA: frases que aparecen según lo que marcó la persona.
// Además, el roadmap cita textual lo que escribió en las preguntas abiertas.
//
// ⚠ BORRADOR: textos provisorios hasta tener el material de Paula. Lo que está entre [corchetes] es
// parte de su método y lo completa Paula. Al terminar, pasar BORRADOR a false (saca el aviso de la
// página y apaga /roadmap/muestra).
// Lo que cambia según a quién le hablamos va como {femenino|masculino} (ver src/lib/trato.ts).
// Nada de porcentajes, mediciones del cuerpo, precios ni promesas: solo lo que la persona respondió.

import { SEPARADOR } from "@/components/aplicar/preguntas";

export const BORRADOR = true;

export type AreaId = "dinero" | "amor" | "salud";
export type NivelId = "hacer" | "sentir" | "ser";
export type PerfilId = `${AreaId}-${NivelId}`;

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
  /** Una aclaración debajo del plan, si el área la necesita. */
  nota?: string;
};

export type Nivel = {
  nombre: string;
  descripcion: string;
  vivis: Trio<string>;
  protege: string;
  cuesta: string;
  bucle: [string, string, string, string];
  vieja: string;
  nueva: string;
  /** Los tres momentos de la práctica. «pregunta» es lo que invita a escribir. */
  dia: Trio<{ momento: string; titulo: string; texto: string; pregunta: string }>;
  /** El foco de enero (hacer), febrero (sentir) y marzo (ser), y la acción que lo acompaña. */
  meses: Trio<{ foco: string; texto: string; accion: string }>;
};

export const MESES = [
  { mes: "Enero", etapa: "Hacer" },
  { mes: "Febrero", etapa: "Sentir" },
  { mes: "Marzo", etapa: "Ser" },
] as const;

export const PERFILES: Record<PerfilId, Perfil> = {
  "dinero-hacer": {
    nombre: "{La|El} que hace todo por el dinero",
    descripcion:
      "Hiciste listas, afirmaciones y ejercicios de abundancia. Hacés mucho por el dinero, y el dinero no termina de llegar. No te falta esfuerzo: te falta sentir que ya es tuyo.",
    decision: "Dejar de sumar técnicas y tomar la decisión de dinero que venís postergando.",
    riesgo: "En diciembre vas a haber probado muchas técnicas más, y tu cuenta va a contar la misma historia.",
    mantra: "No tengo que hacer más para merecer más. El dinero viene a mí.",
  },
  "dinero-sentir": {
    nombre: "{La|El} de los meses buenos",
    descripcion:
      "Hay meses en los que te sentís abundante y todo fluye. Después algo pasa y volvés a la escasez. Tu trabajo en 2027 no es sentirte {rica|rico} un día: es que esa sensación se quede.",
    decision: "Sostener en el mes malo lo mismo que hacés en el mes bueno.",
    riesgo: "En diciembre vas a recordar un par de meses increíbles y vas a estar empezando otra vez.",
    mantra: "Mi abundancia no depende del mes. Es quien soy.",
  },
  "dinero-ser": {
    nombre: "{La|El} que ya rompió su techo",
    descripcion:
      "Ya ganaste lo que antes parecía imposible, y después volviste al número de siempre. Sabés que podés llegar. Lo que falta es que ese nivel se vuelva tu normal.",
    decision: "Subir un precio, un sueldo o un acuerdo al nivel de quien ya sos.",
    riesgo: "En diciembre vas a haber tocado otra vez tu mejor número, y vas a estar otra vez en el de siempre.",
    mantra: "Lo que logré es mi piso, no mi techo.",
  },
  "amor-hacer": {
    nombre: "{La|El} que hace todo para que {la|lo} elijan",
    descripcion:
      "Leíste, hiciste ejercicios y seguiste consejos. Hacés mucho para que el amor llegue o se quede. Lo que falta no es hacer más: es sentir que ya merecés ese amor.",
    decision: "Decir lo que necesitás sin explicarlo ni justificarlo.",
    riesgo: "En diciembre vas a entender perfecto tu historia y vas a seguir eligiendo lo mismo.",
    mantra: "No tengo que ganarme el amor. Ya soy alguien a quien se elige.",
  },
  "amor-sentir": {
    nombre: "{La|El} que siente todo, y se pierde",
    descripcion:
      "Sabés lo que merecés y lo sentís, hasta que alguien te importa. Ahí la emoción te arrastra y te corrés de vos. Lo tuyo no es sentir menos: es quedarte de tu lado mientras sentís.",
    decision: "Poner un límite real, con una persona real, esta misma semana.",
    riesgo: "En diciembre vas a estar volviendo a buscarte, como cada vez que alguien te importó.",
    mantra: "Puedo amar sin irme de mí.",
  },
  "amor-ser": {
    nombre: "{La|El} que ya se eligió",
    descripcion:
      "Aprendiste a elegirte y ya viviste vínculos a la altura de quien sos. Pero cuando aparece el miedo a perderlos, volvés a ser {la|el} de antes. Ahora se trata de quedarte.",
    decision: "Abrirte a un vínculo que acompañe {a la mujer|al hombre} que sos hoy, no {a la|al} de antes.",
    riesgo: "En diciembre vas a extrañar otro vínculo que empezó muy bien y no se sostuvo.",
    mantra: "Me elijo, y me abro a que me elijan igual.",
  },
  "salud-hacer": {
    nombre: "{La|El} que prueba todo para estar bien",
    descripcion:
      "Hiciste rutinas, meditaciones y planes que arrancan el lunes. Hacés mucho para estar bien, y el bienestar dura poco. No te falta otro método: te falta escucharte.",
    decision: "Elegir un solo hábito que te haga bien y sostenerlo tres meses, sin sumar otro.",
    riesgo: "En diciembre vas a haber empezado muchas rutinas más, con el mismo cansancio de hoy.",
    mantra: "Mi bienestar no empieza el lunes. Lo elijo hoy.",
  },
  "salud-sentir": {
    nombre: "{La|El} que se cuida cuando está bien",
    descripcion:
      "Hay semanas en las que te sentís con energía y todo se acomoda. Después viene un día difícil, y lo primero que soltás es a vos. Lo tuyo no es exigirte más: es no abandonarte cuando cuesta.",
    decision: "Cuidarte en el día difícil igual que te cuidás en el día bueno.",
    riesgo: "En diciembre vas a recordar un par de semanas muy buenas y vas a estar empezando otra vez.",
    mantra: "Me cuido también cuando me cuesta.",
  },
  "salud-ser": {
    nombre: "{La|El} que ya sabe lo que es estar bien",
    descripcion:
      "Ya viviste lo que es sentirte bien en tu cuerpo y en tu cabeza. El desafío ahora es otro: que sea tu forma de vivir, y no una etapa que después se pierde.",
    decision: "Defender tu descanso, tus horarios y tus límites como algo que no se negocia.",
    riesgo: "En diciembre vas a estar extrañando lo bien que te sentiste alguna vez.",
    mantra: "Estar bien es mi forma de vivir, no una etapa.",
  },
};

export const AREAS: Record<AreaId, Area> = {
  dinero: {
    nombre: "Dinero y vocación",
    enFrase: "tu dinero y tu vocación",
    soltar: { titulo: "[Archivo de pobreza · dinero]", texto: "[Por qué este archivo frena su dinero y cómo se nota en el día a día.]" },
    encarnar: { titulo: "[Archivo de riqueza · dinero]", texto: "[Cómo piensa, decide y actúa {la mujer|el hombre} que ya lo encarnó.]" },
    acciones: [
      ["Anotá durante una semana todo lo que entra y todo lo que sale.", "Elegí el número que querés ver en tu cuenta a fin de año."],
      ["Revisá un precio, un sueldo o un acuerdo que te está quedando chico.", "Dedicale una hora fija por semana a lo que te gustaría vivir haciendo."],
      ["Tomá una decisión de dinero que venís postergando.", "Compará tus números con los de enero y escribí qué cambió en vos."],
    ],
  },
  amor: {
    nombre: "Amor y vínculos",
    enFrase: "el amor",
    soltar: { titulo: "[Archivo de pobreza · amor]", texto: "[Por qué este archivo repite la misma historia en sus vínculos.]" },
    encarnar: { titulo: "[Archivo de riqueza · amor]", texto: "[Cómo ama, elige y pone límites {la mujer|el hombre} que ya lo encarnó.]" },
    acciones: [
      ["Anotá en qué momentos decís que sí cuando querés decir que no.", "Escribí cómo se siente el vínculo que querés, sin ponerle nombre a nadie."],
      ["Poné un límite chico y sostenelo una semana.", "Pedí algo que normalmente resolvés {sola|solo}."],
      ["Tené la conversación que venís esquivando.", "Elegí con quién querés pasar más tiempo este año, y agendalo."],
    ],
  },
  salud: {
    nombre: "Salud interna y externa",
    enFrase: "tu salud",
    soltar: { titulo: "[Archivo de pobreza · salud]", texto: "[Por qué este archivo {la|lo} deja siempre para después.]" },
    encarnar: { titulo: "[Archivo de riqueza · salud]", texto: "[Cómo se habla, descansa y se cuida {la mujer|el hombre} que ya lo encarnó.]" },
    acciones: [
      ["Anotá durante una semana qué te da energía y qué te la saca.", "Elegí un hábito chico que te haga bien y ponele un horario fijo."],
      ["Reservá diez minutos por día que sean solo tuyos.", "Fijate cómo te hablás cuando algo sale mal, y escribí esa frase de otra forma."],
      ["Sacá ese turno que venís postergando.", "Compará tu energía de hoy con la de enero y escribí qué cambió en vos."],
    ],
    nota: "Este plan acompaña tu proceso. No reemplaza a tu médico ni a tu terapeuta.",
  },
};

export const NIVELES: Record<NivelId, Nivel> = {
  hacer: {
    nombre: "Hacer",
    descripcion:
      "Aprendés, probás, anotás. Es el comienzo de todo, y también donde más {mujeres|personas} se quedan. Hacer sin sentir se vuelve una lista de tareas, y una lista no cambia quién sos.",
    vivis: [
      "Probás una técnica nueva cada vez que algo no sale.",
      "Sabés muchas cosas, pero te cuesta creértelas.",
      "Sentís que si no hacés algo todo el tiempo, nada va a pasar.",
    ],
    protege: "Te da sensación de control: mientras hacés, sentís que avanzás.",
    cuesta: "Energía, tiempo y la confianza de que algo ya está en camino.",
    bucle: ["Querés que algo cambie", "Buscás qué hacer: una técnica, un curso, una rutina", "Lo hacés unos días y te sentís mejor", "No ves el resultado y buscás otra cosa"],
    vieja: "Hace mucho y se lo cree poco",
    nueva: "Hace menos, y lo hace sintiéndolo",
    dia: [
      { momento: "Al despertar", titulo: "Una sola práctica", texto: "Elegí una práctica y hacé solo esa, cinco minutos, antes de mirar el teléfono.", pregunta: "¿Qué práctica elegiste y cómo te sentiste?" },
      { momento: "Durante el día", titulo: "Pará y sentí", texto: "Dos veces por día, frená un minuto y preguntate: «¿Cómo me siento ahora?». Sin cambiar nada.", pregunta: "¿Cómo te sentiste cuando frenaste?" },
      { momento: "Antes de dormir", titulo: "Lo que ya está", texto: "Anotá una cosa que hoy ya tenés de lo que querés manifestar.", pregunta: "¿Qué tenés hoy de lo que querés manifestar?" },
    ],
    meses: [
      { foco: "Una sola práctica", texto: "Menos técnicas, más presencia.", accion: "Elegí una práctica y sostenela todo el mes." },
      { foco: "Sentirlo en el cuerpo", texto: "Lo que hacés empieza a tener sentido cuando lo sentís.", accion: "Antes de cada práctica, tomate un minuto para sentir que ya lo tenés." },
      { foco: "Dejar de empujar", texto: "Ya no hacés para conseguir: hacés porque sos.", accion: "Elegí un día por semana sin técnicas, solo para vivir como {la mujer|el hombre} que ya lo tiene." },
    ],
  },
  sentir: {
    nombre: "Sentir",
    descripcion:
      "Ya hacés el trabajo y hay días en que lo sentís de verdad. Pero la emoción sube y baja, y cuando baja, volvés a dudar. Lo que te falta no es sentir más fuerte: es sentir más seguido.",
    vivis: [
      "Hay días en que te sentís imparable, y otros en que no te reconocés.",
      "Una mala noticia alcanza para que se te caiga todo.",
      "Sabés lo que querés sentir, pero no siempre llegás ahí.",
    ],
    protege: "Te deja esperar el momento ideal para sentirte bien antes de actuar.",
    cuesta: "Constancia: tu frecuencia depende de cómo te fue en el día.",
    bucle: ["Te conectás y sentís que ya es tuyo", "Pasa algo que te saca de ahí", "Volvés a sentir lo de siempre", "Esperás el próximo día bueno para volver a empezar"],
    vieja: "Siente cuando le va bien",
    nueva: "Elige sentir, aunque el día no ayude",
    dia: [
      { momento: "Al despertar", titulo: "Sentilo primero", texto: "Antes de levantarte, imaginá un minuto que ya lo tenés. Quedate en esa sensación.", pregunta: "¿Qué sentiste al imaginarlo?" },
      { momento: "Durante el día", titulo: "Volvé a tu centro", texto: "Cuando algo te saque, respirá tres veces y preguntate: «¿Qué sentiría {ella|él} ahora?».", pregunta: "¿Qué te sacó, y cómo volviste?" },
      { momento: "Antes de dormir", titulo: "Lo que sentiste", texto: "Anotá un momento del día en el que te sentiste como {la mujer|el hombre} que ya lo vive.", pregunta: "¿Cuál fue ese momento?" },
    ],
    meses: [
      { foco: "Tu práctica mínima", texto: "Una práctica fija que te sostenga los días malos.", accion: "Definí tu práctica mínima: la que hacés aunque no tengas ganas." },
      { foco: "Sentir a pesar del día", texto: "Tu frecuencia deja de depender de lo que pasa afuera.", accion: "Cada vez que algo te saque, volvé a tu centro en menos de una hora." },
      { foco: "Volverlo tuyo", texto: "Lo que sentís se vuelve tu forma de estar.", accion: "Tomá una decisión desde cómo querés sentirte, no desde el miedo." },
    ],
  },
  ser: {
    nombre: "Ser",
    descripcion:
      "Ya tuviste resultados y sabés que funciona. Ahora el desafío es otro: que no dependa de un buen momento, sino que sea quien sos todos los días, también cuando la vida te prueba.",
    vivis: [
      "Ya manifestaste cosas que antes parecían imposibles.",
      "Lo que lográs te dura un tiempo, y después se va.",
      "Cuando bajás la guardia, aparecen viejos miedos.",
    ],
    protege: "Te deja volver a lo conocido, donde no hay nada que perder.",
    cuesta: "Lo que ya lograste: mantenerlo te pide más que conseguirlo.",
    bucle: ["Llegás a algo que soñabas", "Lo disfrutás un tiempo y bajás la guardia", "Aparece el miedo a perderlo", "Volvés a lo de siempre y empezás otra vez"],
    vieja: "Llega, y no logra quedarse",
    nueva: "Sostiene lo que logra, porque ya es suyo",
    dia: [
      { momento: "Al despertar", titulo: "Desde quien ya sos", texto: "Empezá el día con una frase en presente sobre {la mujer|el hombre} que ya sos.", pregunta: "Escribí tu frase de hoy" },
      { momento: "Durante el día", titulo: "Una decisión de tu próximo nivel", texto: "Tomá una decisión al día como la tomaría tu versión de diciembre de 2027.", pregunta: "¿Qué decisión tomaste?" },
      { momento: "Antes de dormir", titulo: "Agradecé y pedí más", texto: "Anotá algo que agradecés y algo que ahora te animás a pedir.", pregunta: "¿Qué agradecés? ¿Y qué te animás a pedir?" },
    ],
    meses: [
      { foco: "Ponerle nombre al salto", texto: "Saber cuál es tu próximo nivel.", accion: "Escribí cómo es tu vida en diciembre de 2027, con detalles." },
      { foco: "Sentir que es posible", texto: "Tu cuerpo se acostumbra a la nueva vara.", accion: "Hacé una cosa por semana que tu versión de hoy todavía no haría." },
      { foco: "Encarnarlo", texto: "Tu nuevo nivel se vuelve tu normal.", accion: "Revisá tus acuerdos, tus precios o tus vínculos, y elegí desde quien ya sos." },
    ],
  },
};

/** Lo que ya intentó, en una frase. */
export function fraseIntentos(intentos: string[]): string {
  if (intentos.includes("cursos") || intentos.includes("terapia")) {
    return "Ya invertiste en vos con cursos, terapia o mentorías: sabés lo que es comprometerte. Esta vez el foco no es aprender más, sino sostener lo que ya sabés.";
  }
  if (intentos.includes("gratis") || intentos.includes("libros")) {
    return "Hasta ahora aprendiste por tu cuenta, con libros y contenido gratis. Llegaste lejos {sola|solo}: lo que sigue es más fácil con un orden y con alguien al lado.";
  }
  return "Todavía no probaste nada, y eso tiene una ventaja: no hay nada que desaprender. Empezás de cero, con un orden claro.";
}

/** Abre la carta de Paula según hace cuánto la sigue. */
export const SIGUE: Record<string, string> = {
  "menos-3m": "Hace poco que me conocés, y ya te animaste a mirar esto. Gracias por la confianza.",
  "3m-1a": "Hace un tiempo que me seguís, y me encanta que hoy hayas dado este paso.",
  "mas-1a": "Hace más de un año que me acompañás, y eso para mí vale muchísimo.",
  alumna: "Ya caminamos {juntas|juntos}, y por eso este roadmap tiene otro sabor: sabés cómo trabajo.",
};

/** Lo que siente que necesita, antes del próximo paso. */
export const FALTA: Record<string, string> = {
  pasos: "Nos dijiste que necesitás saber exactamente qué hacer, paso a paso. Eso es justo lo que armamos {juntas|juntos}.",
  persona: "Nos dijiste que necesitás convertirte en la persona que ya lo tiene. De eso se trata el acompañamiento: de sostenerlo hasta que esa persona seas vos.",
  sosten: "Nos dijiste que necesitás constancia y alguien que te sostenga. Ahí es donde el acompañamiento hace la diferencia.",
  comunidad: "Nos dijiste que necesitás una comunidad en el mismo camino. No tenés que hacerlo {sola|solo}.",
  paula: "Nos dijiste que te gustaría un acompañamiento personalizado. Conversemos sobre cómo sería para vos.",
};

/** Lo que respondió, listo para el roadmap. Todo opcional: sin respuestas guardadas, el roadmap se ve igual. */
export type Respuestas = {
  deseo?: string;
  dolor?: string;
  diciembre?: string;
  intentos: string[];
  falta?: string;
  sigue?: string;
};

export function prepararRespuestas(guardadas: Record<string, string> | null | undefined): Respuestas {
  const r = guardadas ?? {};
  const lista = (id: string) => (r[id] ? r[id].split(SEPARADOR) : []);
  return {
    deseo: r.deseo || undefined,
    dolor: r.dolor || undefined,
    diciembre: r.diciembre || undefined,
    intentos: lista("intentos"),
    falta: Object.hasOwn(FALTA, r.falta ?? "") ? r.falta : undefined,
    sigue: Object.hasOwn(SIGUE, r.sigue ?? "") ? r.sigue : undefined,
  };
}

// Links de pruebas anteriores traen perfiles viejos («vinculos-sostener»): se llevan al más cercano.
const AREA_VIEJA: Record<string, AreaId> = { vinculos: "amor", proposito: "dinero" };
const NIVEL_VIEJO: Record<string, NivelId> = { infoxicacion: "hacer", entretenimiento: "sentir", sostener: "ser" };

export type Roadmap = { perfil: Perfil; area: Area; nivel: Nivel; areaId: AreaId; nivelId: NivelId };

/** Arma el roadmap de un perfil («dinero-hacer»). Null si no existe. */
export function armarRoadmap(id: string): Roadmap | null {
  const [a = "", n = ""] = id.split("-");
  const areaId = (AREA_VIEJA[a] ?? a) as AreaId;
  const nivelId = (NIVEL_VIEJO[n] ?? n) as NivelId;
  const perfilId = `${areaId}-${nivelId}`;
  if (!Object.hasOwn(PERFILES, perfilId)) return null;
  return { perfil: PERFILES[perfilId as PerfilId], area: AREAS[areaId], nivel: NIVELES[nivelId], areaId, nivelId };
}
