import { useLocal } from "./useLocal";

/** The marks she leaves along the way: the file she let go of and the day she signed her decision. */
type Hitos = { soltado?: boolean; firma?: string };

const NINGUNO: Hitos = {};
const esHitos = (dato: unknown): dato is Hitos => Boolean(dato) && typeof dato === "object" && !Array.isArray(dato);

/** «clave» is one per section: each one saves its own mark without touching the others. */
export function useHitos(clave: string) {
  return useLocal(clave, NINGUNO, esHitos);
}
