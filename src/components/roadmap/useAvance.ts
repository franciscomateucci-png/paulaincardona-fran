import { useLocal } from "./useLocal";

const VACIO: string[] = [];
const esLista = (dato: unknown): dato is string[] => Array.isArray(dato) && dato.every((x) => typeof x === "string");

/** A list of checked ids kept only in this browser. */
export function useAvance(clave: string) {
  const [hechos, guardar] = useLocal(clave, VACIO, esLista);

  function alternar(id: string) {
    guardar(hechos.includes(id) ? hechos.filter((h) => h !== id) : [...hechos, id]);
  }

  return { hechos, alternar };
}
