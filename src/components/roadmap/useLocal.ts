import { useCallback, useEffect, useState } from "react";

/**
 * A value kept only in this browser (localStorage). It starts as «inicial» on the server and on the
 * first render, then loads what was saved. Blocked or corrupt storage: it works until the page closes.
 * «inicial» and «valido» must be stable (defined outside the component).
 */
export function useLocal<T>(clave: string, inicial: T, valido: (dato: unknown) => dato is T): [T, (nuevo: T) => void] {
  const [valor, setValor] = useState(inicial);

  useEffect(() => {
    try {
      const guardado: unknown = JSON.parse(localStorage.getItem(clave) ?? "null");
      // Browser storage can only be read after mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (valido(guardado)) setValor(guardado);
    } catch {
      /* starts with the initial value */
    }
  }, [clave, valido]);

  const guardar = useCallback(
    (nuevo: T) => {
      setValor(nuevo);
      try {
        localStorage.setItem(clave, JSON.stringify(nuevo));
      } catch {
        /* kept in memory */
      }
    },
    [clave],
  );

  return [valor, guardar];
}
