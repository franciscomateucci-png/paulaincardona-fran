"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export type Freno = { id: string; titulo: string; texto: string };

/** What holds her back, as cards that open with a tap. On paper they are always open. */
export function Frenos({ frenos }: { frenos: Freno[] }) {
  const [abiertos, setAbiertos] = useState<string[]>([]);

  return (
    // In the PDF, two columns: the six of them still fit on one sheet.
    <ul className="mt-7 space-y-4 print:grid print:grid-cols-2 print:gap-3 print:space-y-0">
      {frenos.map(({ id, titulo, texto }) => {
        const abierto = abiertos.includes(id);
        return (
          <li key={id} className={`overflow-hidden rounded-[18px] border border-tinta transition-colors duration-300 ${abierto ? "bg-papel" : "bg-papel/50"}`}>
            <h3>
              <button
                type="button"
                aria-expanded={abierto}
                aria-controls={`freno-${id}`}
                onClick={() => setAbiertos((a) => (abierto ? a.filter((x) => x !== id) : [...a, id]))}
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-[1.15rem] font-black leading-snug sm:p-6 sm:text-xl print:p-4 print:pb-0 print:text-base"
              >
                «{titulo}»
                <span
                  aria-hidden
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition duration-300 print:hidden ${
                    abierto ? "rotate-45 border-acento bg-acento text-white" : "border-tinta/60 text-acento"
                  }`}
                >
                  <Plus className="h-5 w-5" strokeWidth={2.2} />
                </span>
              </button>
            </h3>
            <div
              id={`freno-${id}`}
              inert={!abierto}
              className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] print:grid-rows-[1fr] ${abierto ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-[17px] leading-relaxed text-texto sm:px-6 sm:pb-6 print:px-4 print:pb-4 print:pt-2 print:text-sm">{texto}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
