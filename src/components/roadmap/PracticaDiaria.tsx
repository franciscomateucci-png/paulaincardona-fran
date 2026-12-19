"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Lock } from "lucide-react";
import { guardarPractica } from "@/app/roadmap/acciones";
import { Estrella, Luna } from "@/components/registro-webinar/ui";
import { PAGINA } from "./contenido";
import { DIAS, LARGO_NOTA, MOMENTOS, idNota } from "./diario";
import type { Nivel } from "./perfiles";

type Notas = Record<string, string>;
/** What this browser keeps: every note, and the ones the server does not have yet. */
type Copia = { notas: Notas; cambios: Notas };
type Estado = "" | "guardando" | "guardado" | "error";

/** How long she has to stop writing before it saves by itself. */
const PAUSA_MS = 1500;

const FASES = ["nueva", "creciente", "gibosa", "llena"] as const;

const escritos = (notas: Notas, dia: number) => Array.from({ length: MOMENTOS }, (_, i) => notas[idNota(i, dia)]).filter((t) => t?.trim()).length;
/** The first day with something left to write, or the last one. */
const diaActual = (notas: Notas) => DIAS.find((d) => escritos(notas, d) < MOMENTOS) ?? DIAS[DIAS.length - 1];

function leerCopia(clave: string): Copia | null {
  try {
    const dato = JSON.parse(localStorage.getItem(clave) ?? "null") as Partial<Copia> | null;
    return dato?.notas && typeof dato.notas === "object" ? { notas: dato.notas, cambios: dato.cambios ?? {} } : null;
  } catch {
    return null;
  }
}

/**
 * The three daily moments as a diary: she picks the day and writes, and each day fills its moon.
 * Every keystroke is kept in this browser; a pause, leaving the box or leaving the page saves it with her
 * link, so it shows on any device. On paper, seven circles to check by hand.
 */
export function PracticaDiaria({
  codigo,
  momentos,
  guardadas,
  enLinea,
}: {
  codigo: string;
  momentos: Nivel["dia"];
  /** What the server has; null if it could not be read. */
  guardadas: Notas | null;
  /** False on samples and on old links: the notes stay only in this browser. */
  enLinea: boolean;
}) {
  const clave = `roadmap-diario-${codigo}`;
  const { dia: t } = PAGINA;
  const [notas, setNotas] = useState<Notas>(guardadas ?? {});
  const [dia, setDia] = useState<number>(() => diaActual(guardadas ?? {}));
  const [estado, setEstado] = useState<Estado>("");
  const actuales = useRef<Copia>({ notas: guardadas ?? {}, cambios: {} });
  const pausa = useRef(0);

  function copiar() {
    try {
      localStorage.setItem(clave, JSON.stringify(actuales.current));
    } catch {
      /* blocked storage: the notes still go to the server */
    }
  }

  async function subir() {
    window.clearTimeout(pausa.current);
    const enviados = actuales.current.cambios;
    if (!Object.keys(enviados).length) return;
    setEstado("guardando");
    const bien = !enLinea || (await guardarPractica(codigo, enviados).catch(() => false));
    if (bien) {
      // What she wrote while it was being sent is still a change.
      const quedan = Object.entries(actuales.current.cambios).filter(([id, texto]) => enviados[id] !== texto);
      actuales.current = { ...actuales.current, cambios: Object.fromEntries(quedan) };
      copiar();
    }
    setEstado(bien ? "guardado" : "error");
  }

  useEffect(() => {
    const copia = leerCopia(clave);
    if (copia) {
      const juntas = guardadas ? { ...guardadas, ...copia.cambios } : copia.notas;
      actuales.current = { notas: juntas, cambios: copia.cambios };
      // Browser storage can only be read after mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNotas(juntas);
      setDia(diaActual(juntas));
      void subir();
    }
    // On phones, switching apps does not always leave the box first.
    const alSalir = () => document.visibilityState === "hidden" && void subir();
    document.addEventListener("visibilitychange", alSalir);
    return () => {
      document.removeEventListener("visibilitychange", alSalir);
      window.clearTimeout(pausa.current);
    };
    // Once, on arrival: later changes come from this same component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function escribir(id: string, texto: string) {
    actuales.current = { notas: { ...actuales.current.notas, [id]: texto }, cambios: { ...actuales.current.cambios, [id]: texto } };
    setNotas(actuales.current.notas);
    setEstado("");
    copiar();
    window.clearTimeout(pausa.current);
    pausa.current = window.setTimeout(() => void subir(), PAUSA_MS);
  }

  const hechos = escritos(notas, dia);
  const semana = DIAS.every((d) => escritos(notas, d) === MOMENTOS);

  return (
    <>
      <div className="mt-8 print:hidden">
        <div role="group" aria-label={t.antetitulo} className="grid grid-cols-7 gap-1 sm:gap-2">
          {DIAS.map((d) => {
            const n = escritos(notas, d);
            return (
              <button
                key={d}
                type="button"
                aria-pressed={d === dia}
                aria-label={`${t.dia} ${d}: ${n} ${t.de} ${MOMENTOS}`}
                onClick={() => setDia(d)}
                className={`flex flex-col items-center gap-1.5 rounded-2xl border pb-2 pt-2.5 text-[13px] font-semibold transition-colors ${
                  d === dia ? "border-tinta bg-papel text-tinta" : "border-transparent text-gris"
                }`}
              >
                <span key={n} className={n === MOMENTOS ? "luna-llena" : undefined}>
                  <Luna fase={FASES[n]} className="h-8 w-8 text-acento sm:h-9 sm:w-9" />
                </span>
                {d}
              </button>
            );
          })}
        </div>

        <p className="mt-6 flex items-baseline justify-between gap-3">
          <span className="font-display text-2xl font-black">
            {t.dia} {dia}
          </span>
          <span className="text-sm font-semibold text-gris">
            {hechos} {t.de} {MOMENTOS}
          </span>
        </p>

        <ol className="mt-3 space-y-4">
          {momentos.map((m, i) => {
            const id = idNota(i, dia);
            const texto = notas[id] ?? "";
            return (
              <li key={id} className="rounded-[18px] border border-tinta bg-papel p-5 sm:p-7">
                <p className="flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-acento">
                  {m.momento}
                  {texto.trim() && <Check aria-hidden className="h-4 w-4" strokeWidth={3} />}
                </p>
                <h3 className="mt-1.5 font-display text-[1.35rem] font-black leading-tight sm:text-2xl">{m.titulo}</h3>
                <p className="mt-2 leading-relaxed text-texto">{m.texto}</p>
                <label className="mt-4 block">
                  <span className="block text-[15px] font-semibold">{m.pregunta}</span>
                  <textarea
                    value={texto}
                    onChange={(e) => escribir(id, e.target.value)}
                    onBlur={() => void subir()}
                    maxLength={LARGO_NOTA}
                    rows={4}
                    className="mt-2 block min-h-[5.25rem] w-full resize-none rounded-xl border border-tinta/60 bg-white p-3.5 text-base leading-relaxed outline-none transition [field-sizing:content] focus:border-acento focus:ring-2 focus:ring-acento/30"
                  />
                </label>
              </li>
            );
          })}
        </ol>

        <div aria-live="polite" className="mt-4 min-h-6 text-center text-sm text-gris">
          {estado === "guardando" && t.guardando}
          {estado === "guardado" && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-tinta">
              <Check aria-hidden className="h-4 w-4 text-acento" strokeWidth={3} /> {t.guardado}
            </span>
          )}
          {estado === "error" && t.sinGuardar}
        </div>

        {hechos === MOMENTOS && (
          <p key={dia} className="entra mt-3 rounded-[18px] bg-cielo px-5 py-4 text-center font-semibold leading-snug">
            <Estrella className="mr-2 inline text-acento" />
            {semana ? t.semana : `${t.completo}. ${dia < DIAS.length ? `${t.sigue} ${dia + 1}.` : ""}`}
          </p>
        )}

        {enLinea && (
          <p className="mt-5 flex items-center justify-center gap-2 text-center text-[13px] text-gris">
            <Lock aria-hidden className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
            {t.quienLee}
          </p>
        )}
      </div>

      {/* On paper */}
      <ol className="mt-8 hidden space-y-5 print:block">
        {momentos.map((m, i) => (
          <li key={m.momento} className="rounded-[18px] border border-tinta bg-papel p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-acento">{m.momento}</p>
            <h3 className="mt-1.5 font-display text-2xl font-black leading-tight">{m.titulo}</h3>
            <p className="mt-2 leading-relaxed text-texto">{m.texto}</p>
            <div className="mt-4 flex gap-4 border-t border-dashed border-linea pt-4">
              {DIAS.map((d) => {
                const hecho = Boolean(notas[idNota(i, d)]?.trim());
                return (
                  <span
                    key={d}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold ${hecho ? "border-acento bg-acento text-white" : "border-tinta/50 bg-white text-gris"}`}
                  >
                    {d}
                  </span>
                );
              })}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
