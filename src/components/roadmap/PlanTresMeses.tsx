"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { PAGINA } from "./contenido";

export type MesDelPlan = { mes: string; foco: string; texto: string; acciones: string[] };

/** Three-month checklist. Progress lives only in this browser (localStorage), one list per profile. */
export function PlanTresMeses({ perfil, meses }: { perfil: string; meses: MesDelPlan[] }) {
  const clave = `roadmap-avance-${perfil}`;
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

  const ids = meses.flatMap((m, i) => m.acciones.map((_, j) => `${i}-${j}`));
  const total = ids.length;
  const cuenta = ids.filter((id) => hechos.includes(id)).length;

  return (
    <>
      <div className="mx-auto mt-6 max-w-[26rem] print:hidden">
        <p className="text-center text-sm font-semibold" aria-live="polite">
          {cuenta} de {total} {PAGINA.plan.progreso}
        </p>
        <div aria-hidden className="mt-2 h-2 overflow-hidden rounded-full bg-linea">
          <div className="h-full rounded-full bg-acento transition-[width] duration-500" style={{ width: `${(cuenta / total) * 100}%` }} />
        </div>
        <p className="mt-2 text-center text-xs text-gris">{PAGINA.plan.nota}</p>
      </div>

      <ol className="mt-8 grid gap-5 lg:grid-cols-3 print:grid-cols-1">
        {meses.map((m, i) => (
          <li key={m.mes} className="break-inside-avoid rounded-[18px] border border-tinta bg-papel p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-acento">{m.mes}</p>
            <h3 className="mt-1 font-display text-2xl font-black">{m.foco}</h3>
            <p className="mt-1.5 leading-relaxed text-gris">{m.texto}</p>
            <ul className="mt-4 border-t border-linea">
              {m.acciones.map((accion, j) => {
                const id = `${i}-${j}`;
                const hecho = hechos.includes(id);
                return (
                  <li key={id} className="border-b border-dashed border-linea last:border-b-0">
                    <label className="flex cursor-pointer gap-3 py-3.5 leading-snug">
                      <input type="checkbox" checked={hecho} onChange={() => alternar(id)} className="peer sr-only" />
                      <span
                        aria-hidden
                        className={`mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition peer-focus-visible:ring-2 peer-focus-visible:ring-acento/50 ${
                          hecho ? "border-acento bg-acento text-white" : "border-tinta/60 bg-white"
                        }`}
                      >
                        {hecho && <Check className="h-4 w-4" strokeWidth={3} />}
                      </span>
                      <span className={hecho ? "text-gris line-through decoration-linea" : "text-texto"}>{accion}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </>
  );
}
