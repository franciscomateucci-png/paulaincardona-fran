"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { Estrella } from "@/components/registro-webinar/ui";
import { PAGINA } from "./contenido";
import { useAvance } from "./useAvance";

export type MesDelPlan = { mes: string; etapa: string; foco: string; texto: string; acciones: string[] };

/**
 * Three-month checklist. On phones, one month per card: swipe or tap the month. On wider screens and
 * on paper, one below the other. Progress lives only in this browser.
 */
export function PlanTresMeses({ codigo, meses }: { codigo: string; meses: MesDelPlan[] }) {
  const { hechos, alternar } = useAvance(`roadmap-avance-${codigo}`);
  const [visible, setVisible] = useState(0);
  const pista = useRef<HTMLOListElement>(null);

  const hechosDe = (i: number) => meses[i].acciones.filter((_, j) => hechos.includes(`${i}-${j}`)).length;
  const total = meses.reduce((suma, m) => suma + m.acciones.length, 0);
  const cuenta = meses.reduce((suma, _, i) => suma + hechosDe(i), 0);

  function irA(i: number, modo: ScrollBehavior = "auto") {
    const el = pista.current;
    const tarjeta = el?.children[i] as HTMLElement | undefined;
    if (el && tarjeta) el.scrollTo({ left: tarjeta.offsetLeft - (el.firstElementChild as HTMLElement).offsetLeft, behavior: modo });
  }

  // In February or March of the plan's year it opens on that month.
  useEffect(() => {
    const hoy = new Date();
    if (hoy.getFullYear() === 2027 && hoy.getMonth() < meses.length) irA(hoy.getMonth(), "instant");
  }, [meses.length]);

  function alDeslizar() {
    const el = pista.current;
    if (!el) return;
    // The last card cannot reach the left edge: the end of the track counts as the last month.
    const alFinal = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    const ancho = (el.firstElementChild as HTMLElement).offsetWidth;
    setVisible(alFinal ? meses.length - 1 : Math.round(el.scrollLeft / ancho));
  }

  return (
    <>
      <div className="mx-auto mt-6 max-w-[26rem] print:hidden">
        <p className="text-center text-sm font-semibold" aria-live="polite">
          {cuenta} {PAGINA.dia.de} {total} {PAGINA.plan.progreso}
        </p>
        <div aria-hidden className="mt-2 h-2 overflow-hidden rounded-full bg-linea">
          <div className="h-full w-full origin-left rounded-full bg-acento transition-transform duration-500" style={{ transform: `scaleX(${cuenta / total})` }} />
        </div>
        <p className="mt-2 text-center text-xs text-gris">{PAGINA.plan.nota}</p>
      </div>

      {/* Months: only on phones */}
      <div role="group" aria-label={PAGINA.plan.antetitulo} className="mt-6 grid grid-cols-3 gap-1 rounded-full border border-tinta bg-white p-1 md:hidden print:hidden">
        {meses.map((m, i) => (
          <button
            key={m.mes}
            type="button"
            aria-pressed={visible === i}
            onClick={() => irA(i)}
            className={`flex min-h-11 items-center justify-center gap-1.5 rounded-full text-[15px] font-semibold transition-colors ${visible === i ? "bg-tinta text-white" : "text-gris"}`}
          >
            {hechosDe(i) === m.acciones.length && <Estrella className="h-3 w-3" />}
            {m.mes}
          </button>
        ))}
      </div>

      <ol
        ref={pista}
        onScroll={alDeslizar}
        className="pista relative -mx-5 mt-4 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overscroll-x-contain px-5 pb-2 md:mx-0 md:mt-8 md:block md:space-y-5 md:overflow-visible md:px-0 print:mx-0 print:mt-6 print:block print:space-y-3 print:overflow-visible print:px-0"
      >
        {meses.map((m, i) => (
          <li
            key={m.mes}
            className="flex w-[88%] shrink-0 snap-start flex-col overflow-hidden rounded-[18px] border border-tinta bg-white/60 sm:w-[70%] md:grid md:w-auto md:grid-cols-[15rem_minmax(0,1fr)] print:grid print:w-auto print:grid-cols-[12rem_minmax(0,1fr)]"
          >
            <div className="bg-cielo p-5 sm:p-6 print:p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-acento">
                {m.mes} · {m.etapa}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-black leading-tight print:text-xl">{m.foco}</h3>
              <p className="mt-2 text-[15px] leading-snug text-texto">{m.texto}</p>
            </div>
            <ul className="px-5 py-2 sm:px-6 md:self-center">
              {m.acciones.map((accion, j) => {
                const id = `${i}-${j}`;
                const hecho = hechos.includes(id);
                return (
                  <li key={id} className="border-b border-dashed border-linea last:border-b-0">
                    <label className="flex cursor-pointer gap-3.5 py-4 text-[17px] leading-snug print:py-2 print:text-[15px]">
                      <input type="checkbox" checked={hecho} onChange={() => alternar(id)} className="peer sr-only" />
                      <span
                        aria-hidden
                        className={`mt-px flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition peer-focus-visible:ring-2 peer-focus-visible:ring-acento/50 print:h-6 print:w-6 ${
                          hecho ? "border-acento bg-acento text-white" : "border-tinta/60 bg-white"
                        }`}
                      >
                        {hecho && <Check className="marca-hecha h-4 w-4" strokeWidth={3} />}
                      </span>
                      <span className={`transition-colors ${hecho ? "text-gris line-through decoration-linea" : "text-texto"}`}>{accion}</span>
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
