"use client";

import { AVISO_AGENDA } from "@/components/aplicar/contenido";
import { useAplicacion } from "@/components/aplicar/useAplicacion";

/** On /agenda, only for who comes from the form: her application arrived, and what is left to do. */
export function AvisoAplicacion() {
  const aplicacion = useAplicacion();
  if (aplicacion?.destino !== "agenda") return null;
  return (
    <div role="status" className="mx-auto mt-6 max-w-[34rem] rounded-[14px] border border-tinta bg-papel px-5 py-4 text-center lg:mx-0 lg:text-left">
      <p className="font-display text-lg font-bold text-acento">{AVISO_AGENDA.titulo}</p>
      <p className="mt-1 text-[15px] leading-relaxed text-texto">{AVISO_AGENDA.texto}</p>
    </div>
  );
}
