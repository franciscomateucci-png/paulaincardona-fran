/**
 * How the roadmap speaks to each person: feminine («f») or masculine («m»).
 *
 * A name does not settle it (Andrea, Ariel, René…), so it only proposes an option in the form and
 * the person can change it. Texts that vary are written «{femenino|masculino}» and go through
 * conTrato() before they are shown.
 */
export type Trato = "f" | "m";

/** Feminine names and nicknames that end in «o»: without this list they would be read as masculine. */
const FEMENINOS_EN_O = new Set(
  "amparo caro charo chelo cleo conso consuelo coro dolo flo geo juno lo maro milagro refugio ro rocio rosario sagrario so socorro vero yoko".split(" "),
);

/** Common masculine names that do not end in «o». The ones used by anybody (Alex, Ariel, Cruz, René…) are left out. */
const MASCULINOS = new Set(
  (
    "aaron abel adrian agustin alan andres angel axel bautista benjamin brian bryan carlos cesar christian cristian cristobal damian daniel dante " +
    "david dylan edgar elian elias emanuel enrique esteban exequiel ezequiel fabian facu fede felipe felix fermin gabriel gaston german gonza hector hernan ian " +
    "isaias ismael israel ivan jaime javier jeremias jesus joaquin joel jonatan jonathan jorge jose josue juan juanma julian kevin leon " +
    "lionel lucas luis manuel marcos martin matias maxi miguel milton misael moises nahuel nehuen nestor nicolas omar oscar pepe rafael " +
    "ramon raul rodri roman ruben salvador samuel santi saul sebas sebastian simon tobias tomas tomi ulises uriel valentin vicente victor " +
    "walter william zacarias"
  ).split(" "),
);

/** The option to offer first. Anything unclear stays feminine: almost everyone who applies is a woman. */
export function sugerirTrato(nombre: string): Trato {
  const primero = nombre
    .trim()
    .split(/\s+/)[0]
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  if (MASCULINOS.has(primero)) return "m";
  return primero.length > 1 && primero.endsWith("o") && !FEMENINOS_EN_O.has(primero) ? "m" : "f";
}

/** Resolves every «{femenino|masculino}» in a text, or in all the texts of a list or an object. */
export function conTrato<T>(valor: T, trato: Trato): T {
  if (typeof valor === "string") {
    return valor.replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, femenino: string, masculino: string) => (trato === "m" ? masculino : femenino)) as T;
  }
  if (Array.isArray(valor)) return valor.map((v) => conTrato(v, trato)) as T;
  if (valor && typeof valor === "object") {
    return Object.fromEntries(Object.entries(valor).map(([clave, v]) => [clave, conTrato(v, trato)])) as T;
  }
  return valor;
}
