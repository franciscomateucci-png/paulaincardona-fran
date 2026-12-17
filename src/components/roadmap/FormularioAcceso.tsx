"use client";

import { useActionState } from "react";
import { pedirLink, type EstadoAcceso } from "@/app/roadmap/acciones";
import { ACCESO } from "./contenido";

const inicial: EstadoAcceso = {};

export function FormularioAcceso() {
  const [estado, enviar, enviando] = useActionState(pedirLink, inicial);

  if (estado.enviado) {
    return (
      <div role="status" className="mt-7 w-full rounded-[18px] border border-tinta bg-papel p-6">
        <p className="font-display text-xl font-bold">{ACCESO.enviadoTitulo}</p>
        <p className="mt-2 leading-relaxed text-texto">{ACCESO.enviado}</p>
      </div>
    );
  }

  return (
    <form action={enviar} className="mt-7 flex w-full flex-col gap-3 rounded-[18px] border border-tinta bg-papel p-5 text-left sm:p-6">
      <label className="block">
        <span className="block text-[13px] font-semibold uppercase tracking-[0.1em]">{ACCESO.campo}</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={estado.email}
          placeholder="tu@email.com"
          className="mt-1.5 w-full rounded-lg border border-tinta bg-white p-3.5 text-base outline-none transition focus:ring-2 focus:ring-acento/30"
        />
      </label>
      {estado.error && (
        <p role="alert" className="rounded-lg bg-acento/10 px-4 py-2 text-sm font-medium text-acento">
          {estado.error}
        </p>
      )}
      <button
        type="submit"
        disabled={enviando}
        className="rounded-[10px] bg-gradient-to-br from-[#a12323] via-acento to-[#4a0909] p-4 text-sm font-semibold uppercase tracking-[0.1em] text-white transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
      >
        {enviando ? ACCESO.enviando : ACCESO.boton}
      </button>
    </form>
  );
}
