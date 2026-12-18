"use client";

import { useActionState } from "react";
import { ArrowRight, Mail, MailCheck } from "lucide-react";
import { pedirLink, type EstadoAcceso } from "@/app/roadmap/acciones";
import { ACCESO } from "./contenido";

const inicial: EstadoAcceso = {};

export function FormularioAcceso() {
  const [estado, enviar, enviando] = useActionState(pedirLink, inicial);

  if (estado.enviado) {
    return (
      <div role="status" className="entra mt-7 w-full rounded-[18px] border border-tinta bg-papel p-6 text-left shadow-[5px_5px_0_var(--color-cielo)]">
        <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-acento text-white">
          <MailCheck className="h-5 w-5" strokeWidth={2.2} />
        </span>
        <p className="mt-4 font-display text-xl font-bold">{ACCESO.enviadoTitulo}</p>
        <p className="mt-2 leading-relaxed text-texto">{ACCESO.enviado}</p>
      </div>
    );
  }

  return (
    <form
      action={enviar}
      className="mt-7 flex w-full flex-col gap-3 rounded-[18px] border border-tinta bg-papel p-5 text-left shadow-[5px_5px_0_var(--color-cielo)] sm:p-6"
    >
      <label className="block">
        <span className="block text-[13px] font-semibold uppercase tracking-[0.1em]">{ACCESO.campo}</span>
        <span className="relative mt-1.5 block">
          <Mail aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gris" strokeWidth={2} />
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={estado.email}
            placeholder="tu@email.com"
            className="w-full rounded-lg border border-tinta bg-white py-3.5 pl-11 pr-3.5 text-base outline-none transition-shadow focus:ring-2 focus:ring-acento/30"
          />
        </span>
      </label>
      {estado.error && (
        <p role="alert" className="rounded-lg bg-acento/10 px-4 py-2 text-sm font-medium text-acento">
          {estado.error}
        </p>
      )}
      <button
        type="submit"
        disabled={enviando}
        className="group inline-flex items-center justify-center gap-2.5 rounded-[10px] bg-gradient-to-br from-[#a12323] via-acento to-[#4a0909] p-4 text-sm font-semibold uppercase tracking-[0.1em] text-white shadow-[0_10px_24px_rgb(114_16_16/0.25)] ring-1 ring-inset ring-white/15 transition-[filter] hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
      >
        {enviando ? ACCESO.enviando : ACCESO.boton}
        {!enviando && <ArrowRight aria-hidden className="flecha-empuja h-4 w-4" strokeWidth={2.4} />}
      </button>
    </form>
  );
}
