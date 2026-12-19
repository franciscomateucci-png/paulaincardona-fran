"use client";

import { useState, type CSSProperties } from "react";
import { Scissors, X } from "lucide-react";
import { Bajada } from "@/components/registro-webinar/ui";
import { PAGINA } from "./contenido";

/** Where each step sits in the 2 × 2 grid (clockwise) and the arrow that leads to the next one. */
const PASOS = [
  { lugar: "order-1", flecha: "→", posicion: "-right-[1.4rem] top-1/2 -translate-y-1/2 sm:-right-[2.15rem]" },
  { lugar: "order-2", flecha: "↓", posicion: "-bottom-[1.4rem] left-1/2 -translate-x-1/2 sm:-bottom-[2.15rem]" },
  { lugar: "order-4", flecha: "←", posicion: "-left-[1.4rem] top-1/2 -translate-y-1/2 sm:-left-[2.15rem]" },
  { lugar: "order-3", flecha: "↑", posicion: "-top-[1.4rem] left-1/2 -translate-x-1/2 sm:-top-[2.15rem]" },
];

/** The loop that always brings her back to the same place. It keeps turning until she cuts it. */
export function Bucle({ pasos }: { pasos: readonly string[] }) {
  const [cortado, setCortado] = useState(false);

  return (
    <>
      <ol className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:gap-8">
        {pasos.map((texto, i) => {
          const corte = cortado && i === pasos.length - 1;
          return (
            <li
              key={texto}
              style={{ "--i": i } as CSSProperties}
              className={`relative flex min-h-36 flex-col justify-center rounded-[18px] border border-tinta bg-papel p-4 sm:min-h-44 sm:p-7 ${PASOS[i].lugar} ${cortado ? "" : "bucle-paso"}`}
            >
              <span aria-hidden className="font-display text-3xl font-black leading-none text-acento sm:text-4xl">{i + 1}</span>
              <span className="mt-2 text-[15px] font-semibold leading-snug sm:text-lg">{texto}</span>
              <span
                aria-hidden
                className={`absolute z-10 flex h-7 w-7 items-center justify-center rounded-full text-sm text-crema transition-colors duration-300 sm:h-9 sm:w-9 ${corte ? "bg-acento" : "bg-tinta"} ${PASOS[i].posicion}`}
              >
                {corte ? <X className="h-4 w-4" strokeWidth={3} /> : PASOS[i].flecha}
              </span>
            </li>
          );
        })}
      </ol>
      <div aria-live="polite" className="mt-9 flex min-h-[3.5rem] items-center justify-center">
        {!cortado && (
          <button
            type="button"
            onClick={() => setCortado(true)}
            className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-tinta px-6 text-[15px] font-semibold text-crema print:hidden"
          >
            <Scissors aria-hidden className="h-4 w-4" strokeWidth={2.2} />
            {PAGINA.bucle.boton}
          </button>
        )}
        <Bajada className={`text-balance text-center ${cortado ? "entra" : "hidden print:block"}`}>{PAGINA.bucle.remate}</Bajada>
      </div>
    </>
  );
}
