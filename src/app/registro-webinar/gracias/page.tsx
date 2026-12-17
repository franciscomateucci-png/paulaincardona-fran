import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { GRACIAS } from "@/components/registro-webinar/contenido";
import { IconoWhatsApp } from "@/components/registro-webinar/IconoWhatsApp";
import { Pie } from "@/components/registro-webinar/Pie";
import { RegistroCompletado } from "@/components/registro-webinar/RegistroCompletado";
import { Antetitulo, Destello, Destellos, Estrella, Logo, Manuscrita } from "@/components/registro-webinar/ui";

export const metadata: Metadata = {
  title: "¡Tu lugar está reservado! · Paula Incardona",
  robots: { index: false, follow: false },
};

// ⑫ Página de gracias, después del registro
export default function GraciasPage() {
  const link = GRACIAS.linkComunidad;
  return (
    <>
      <RegistroCompletado />
      <div className="bg-acento px-4 py-2.5 text-center text-[11px] font-semibold uppercase tracking-[0.06em] text-white sm:text-[13px]">
        {GRACIAS.antetitulo}
      </div>
      <main className="relative mx-auto flex max-w-[720px] flex-col items-center px-6 pb-6 pt-10 text-center">
        <Destellos className="left-0 top-36 hidden scale-75 sm:block md:-left-16" />
        <Destello className="titila absolute right-2 top-56 hidden h-7 w-7 sm:block md:-right-10" />

        <Logo />

        <div className="mt-10 flex items-center gap-3">
          <Estrella /> <Antetitulo>No cierres esta página</Antetitulo> <Estrella />
        </div>
        {/* text-balance reparte las palabras parejo: nunca queda una sola palabra sola en una línea. */}
        <h1 className="mt-4 max-w-[34rem] text-balance font-display text-[2rem] font-black leading-[1.05] tracking-[-0.02em] sm:text-5xl">
          {GRACIAS.titulo}
        </h1>
        <Manuscrita className="mt-3 text-acento text-balance text-[2rem] md:text-[2.4rem]">{GRACIAS.texto}</Manuscrita>

        {/* Barra de avance */}
        <div className="mt-8 w-full max-w-[26rem] text-left">
          <div className="flex items-baseline justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.12em]">
            <span>{GRACIAS.progreso.texto}</span>
            <span className="text-gris">{GRACIAS.progreso.falta}</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-linea">
            <div className="h-full w-1/2 rounded-full bg-[repeating-linear-gradient(45deg,#1f8f4e_0_8px,#25a55f_8px_16px)]" />
          </div>
        </div>

        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="halo group relative mt-6 flex w-full max-w-[26rem] items-center gap-4 overflow-hidden rounded-full bg-gradient-to-r from-[#1c8448] to-[#25a55f] py-3 pl-3 pr-6 text-left text-white shadow-[0_10px_24px_rgb(31_143_78/0.35)] transition hover:-translate-y-0.5 hover:brightness-110"
          >
            <span aria-hidden className="brillo pointer-events-none absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-white/25 blur-[2px]" />
            <span aria-hidden className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#1f8f4e]">
              <IconoWhatsApp className="h-6 w-6" />
            </span>
            <span className="relative flex-1 leading-tight">
              <span className="block text-[14px] font-bold uppercase tracking-[0.02em] sm:text-[15px] sm:tracking-[0.06em]">{GRACIAS.boton}</span>
              <span className="mt-0.5 block text-[13px] text-white/85">{GRACIAS.botonBajada}</span>
            </span>
            <ArrowRight aria-hidden className="empuja relative h-5 w-5 shrink-0 transition group-hover:translate-x-1" strokeWidth={2.2} />
          </a>
        ) : (
          <p className="mt-8 rounded-[10px] border-2 border-dashed border-amber-500 bg-amber-200/70 px-6 py-4 text-sm font-semibold">
            [Falta el link del grupo de WhatsApp]
          </p>
        )}

        <ol className="mt-12 w-full rounded-[18px] border border-tinta bg-papel p-6 text-left md:p-8">
          {GRACIAS.pasos.map((paso, i) => (
            <li key={paso.titulo} className="flex gap-4 border-b border-linea py-4 first:pt-0 last:border-b-0 last:pb-0">
              <span className="font-display text-3xl font-black leading-none">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="font-display text-lg font-semibold">{paso.titulo}</p>
                <p className="mt-1 leading-relaxed text-texto">{paso.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </main>
      <Pie />
    </>
  );
}
