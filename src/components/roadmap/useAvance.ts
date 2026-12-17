import { useEffect, useState } from "react";

/** A list of checked ids kept only in this browser (localStorage). */
export function useAvance(clave: string) {
  const [hechos, setHechos] = useState<string[]>([]);

  useEffect(() => {
    try {
      const guardado: unknown = JSON.parse(localStorage.getItem(clave) ?? "[]");
      // Browser storage can only be read after mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (Array.isArray(guardado)) setHechos(guardado.filter((x) => typeof x === "string"));
    } catch {
      /* blocked or corrupt storage: starts empty */
    }
  }, [clave]);

  function alternar(id: string) {
    const nuevos = hechos.includes(id) ? hechos.filter((h) => h !== id) : [...hechos, id];
    setHechos(nuevos);
    try {
      localStorage.setItem(clave, JSON.stringify(nuevos));
    } catch {
      /* blocked storage: the list still works until the page is closed */
    }
  }

  return { hechos, alternar };
}
