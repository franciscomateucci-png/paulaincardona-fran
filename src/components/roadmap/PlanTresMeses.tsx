"use client";

import { Check } from "lucide-react";
import { PAGINA } from "./contenido";
import { useAvance } from "./useAvance";

export type MesDelPlan = { mes: string; etapa: string; foco: string; texto: string; acciones: string[] };

/** Three-month checklist. Progress lives only in this browser, one list per profile. */
export function PlanTresMeses({ perfil, meses }: { perfil: string; meses: MesDelPlan[] }) {
  const { hechos, alternar } = useAvance(`roadmap-avance-${perfil}`);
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

      <ol className="mt-8 space-y-5 print:mt-6 print:space-y-3">
        {meses.map((m, i) => (
          <li key={m.mes} className="grid overflow-hidden rounded-[18px] border border-tinta bg-white/60 md:grid-cols-[15rem_minmax(0,1fr)] print:grid-cols-[12rem_minmax(0,1fr)]">
            <div className="bg-cielo p-5 sm:p-6 print:p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-acento">
                {m.mes} · {m.etapa}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-black leading-tight print:text-xl">{m.foco}</h3>
              <p className="mt-2 text-[15px] leading-snug text-texto">{m.texto}</p>
            </div>
            <ul className="self-center px-5 py-2 sm:px-6">
              {m.acciones.map((accion, j) => {
                const id = `${i}-${j}`;
                const hecho = hechos.includes(id);
                return (
                  <li key={id} className="border-b border-dashed border-linea last:border-b-0">
                    <label className="flex cursor-pointer gap-3 py-3.5 leading-snug print:py-2 print:text-[15px]">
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
