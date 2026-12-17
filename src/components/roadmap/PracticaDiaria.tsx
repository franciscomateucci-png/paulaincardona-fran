"use client";

import { Check } from "lucide-react";
import type { Patron } from "./perfiles";
import { useAvance } from "./useAvance";

const DIAS = [1, 2, 3, 4, 5, 6, 7];

/** The three daily moments, each one with seven days to check. Kept in this browser, like the plan. */
export function PracticaDiaria({ perfil, momentos }: { perfil: string; momentos: Patron["dia"] }) {
  const { hechos, alternar } = useAvance(`roadmap-dias-${perfil}`);
  return (
    <ol className="mt-8 space-y-5">
      {momentos.map((m, i) => (
        <li key={m.momento} className="rounded-[18px] border border-tinta bg-papel p-5 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-acento">{m.momento}</p>
          <h3 className="mt-1.5 font-display text-2xl font-black leading-tight">{m.titulo}</h3>
          <p className="mt-2 leading-relaxed text-texto">{m.texto}</p>
          <div className="mt-4 flex justify-between gap-1 border-t border-dashed border-linea pt-4 sm:justify-start sm:gap-4">
            {DIAS.map((dia) => {
              const id = `${i}-${dia}`;
              const hecho = hechos.includes(id);
              return (
                <button
                  key={dia}
                  type="button"
                  aria-pressed={hecho}
                  aria-label={`${m.momento}, día ${dia}`}
                  onClick={() => alternar(id)}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition sm:h-11 sm:w-11 ${
                    hecho ? "border-acento bg-acento text-white" : "border-tinta/50 bg-white text-gris hover:border-acento"
                  }`}
                >
                  {hecho ? <Check aria-hidden className="h-4 w-4" strokeWidth={3} /> : dia}
                </button>
              );
            })}
          </div>
        </li>
      ))}
    </ol>
  );
}
