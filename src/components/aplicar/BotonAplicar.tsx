"use client";

import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { BOTON } from "./contenido";
import { abrirAplicacion } from "./ModalAplicacion";

/** Opens the application pop-up. Same look as the registration button (BotonReserva). */
export function BotonAplicar({
  children = BOTON,
  chico = false,
  className = "",
}: {
  children?: ReactNode;
  chico?: boolean;
  className?: string;
}) {
  const tamano = chico
    ? "whitespace-nowrap rounded-lg px-3 py-2 text-[11px] tracking-[0.08em] shadow-[0_6px_16px_rgb(114_16_16/0.28)] sm:px-5 sm:py-3 sm:text-[13px]"
    : "halo-acento gap-3 rounded-[10px] px-8 py-4 text-sm sm:py-5 tracking-[0.1em] shadow-[0_10px_24px_rgb(114_16_16/0.3)] sm:px-11 sm:text-[15px]";
  return (
    <button
      type="button"
      onClick={abrirAplicacion}
      className={`group relative inline-flex cursor-pointer items-center justify-center overflow-hidden bg-gradient-to-br from-[#a12323] via-acento to-[#4a0909] font-semibold uppercase text-white ring-1 ring-inset ring-white/15 transition hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 ${tamano} ${className}`}
    >
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent" />
      <span aria-hidden className="reflejo" />
      <span className="relative">{children}</span>
      {!chico && (
        <ArrowRight aria-hidden className="empuja relative h-5 w-5 shrink-0 transition group-hover:translate-x-1" strokeWidth={2.2} />
      )}
    </button>
  );
}
