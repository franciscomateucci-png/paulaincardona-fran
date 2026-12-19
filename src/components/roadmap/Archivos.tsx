"use client";

import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { ArrowDown, Check } from "lucide-react";
import { Texto } from "@/components/registro-webinar/ui";
import { PAGINA } from "./contenido";
import type { Area } from "./perfiles";
import { useHitos } from "./useHitos";

/** Same time as the fill of .mantener (mini-app.css). */
const ESPERA_MS = 1100;
const ETIQUETA = "text-xs font-semibold uppercase tracking-[0.2em]";

/** The file she lets go of and the one she embodies: holding the first one uncovers the second. */
export function Archivos({ soltar, encarnar, codigo }: Pick<Area, "soltar" | "encarnar"> & { codigo: string }) {
  const [hitos, guardar] = useHitos(`roadmap-soltado-${codigo}`);
  const soltado = Boolean(hitos.soltado);
  const { archivos } = PAGINA;

  return (
    <div className="mt-10 space-y-5">
      <article className="rounded-[18px] border-2 border-dashed border-tinta/50 p-6 sm:p-8">
        <div className={`transition-opacity duration-500 print:opacity-100 ${soltado ? "opacity-45" : ""}`}>
          <p className={`${ETIQUETA} text-gris`}>{archivos.soltar}</p>
          <h3 className="mt-2 font-display text-2xl font-black"><Texto>{soltar.titulo}</Texto></h3>
          <p className="mt-3 text-lg leading-relaxed text-texto"><Texto>{soltar.texto}</Texto></p>
        </div>
        <div aria-live="polite" className="mt-5 print:hidden">
          {soltado ? (
            <p className="inline-flex items-center gap-2 text-[15px] font-semibold text-acento">
              <Check aria-hidden className="h-4 w-4" strokeWidth={3} />
              {archivos.soltado}
            </p>
          ) : (
            <BotonMantener onListo={() => guardar({ soltado: true })} />
          )}
        </div>
      </article>

      <ArrowDown aria-hidden className={`mx-auto h-8 w-8 transition-colors duration-500 ${soltado ? "text-acento" : "text-acento/35"}`} strokeWidth={2} />

      <article className="relative rounded-[18px] border border-tinta bg-papel p-6 shadow-[6px_6px_0_var(--color-cielo)] sm:p-8">
        <p className={`${ETIQUETA} text-acento`}>{archivos.encarnar}</p>
        {/* Blurred until she lets go of the other one. On paper it is always there. */}
        <div inert={!soltado} className={`transition-[opacity,filter] duration-700 print:opacity-100 print:blur-none ${soltado ? "" : "select-none opacity-40 blur-[7px]"}`}>
          <h3 className="mt-2 font-display text-2xl font-black"><Texto>{encarnar.titulo}</Texto></h3>
          <p className="mt-3 text-lg leading-relaxed text-texto"><Texto>{encarnar.texto}</Texto></p>
        </div>
        {!soltado && (
          <p className="absolute inset-x-6 top-1/2 text-center text-[15px] font-semibold print:hidden">{archivos.espera}</p>
        )}
      </article>
    </div>
  );
}

/** A button that has to be held. With a keyboard or a screen reader, one press is enough. */
function BotonMantener({ onListo }: { onListo: () => void }) {
  const [apretado, setApretado] = useState(false);
  const [corto, setCorto] = useState(false);
  const espera = useRef(0);
  const toques = useRef(0);

  function empezar(e: PointerEvent) {
    if (e.button !== 0) return;
    setApretado(true);
    window.clearTimeout(espera.current);
    espera.current = window.setTimeout(() => {
      setApretado(false);
      navigator.vibrate?.(25);
      onListo();
    }, ESPERA_MS);
  }

  function cancelar() {
    window.clearTimeout(espera.current);
    setApretado(false);
  }

  // Runs after a short tap: the first one shows how it works, the second one is accepted as it is.
  function alTocar(e: MouseEvent) {
    if (e.detail === 0) return onListo();
    toques.current += 1;
    if (toques.current > 1) return onListo();
    setCorto(true);
  }

  return (
    <button
      type="button"
      data-apretado={apretado || undefined}
      onPointerDown={empezar}
      onPointerUp={cancelar}
      onPointerLeave={cancelar}
      onPointerCancel={cancelar}
      onContextMenu={(e) => e.preventDefault()}
      onClick={alTocar}
      className="mantener relative w-full overflow-hidden rounded-full border border-tinta bg-white px-5 py-3.5 text-[15px] font-semibold sm:w-auto sm:px-8"
    >
      {corto ? PAGINA.archivos.ayuda : PAGINA.archivos.mantener}
      {/* The same label in white over burgundy, uncovered from left to right while it is held. */}
      <span aria-hidden className="mantener-relleno absolute inset-0 flex items-center justify-center bg-acento text-white">
        {corto ? PAGINA.archivos.ayuda : PAGINA.archivos.mantener}
      </span>
    </button>
  );
}
