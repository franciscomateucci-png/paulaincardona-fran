import { Bajada, Destellos, Manuscrita, Seccion } from "@/components/registro-webinar/ui";
import { PROBLEMA } from "./contenido";

// The real problem after a masterclass: not knowing what to do, but sustaining it.
export function Problema() {
  return (
    <Seccion className="relative">
      <Destellos className="right-[4%] top-12 hidden md:block" />
      <div className="aparece mx-auto max-w-[46rem] text-center">
        <h2 className="titulo">{PROBLEMA.titulo}</h2>
        <Manuscrita className="mt-1 text-acento">{PROBLEMA.subtitulo}</Manuscrita>
      </div>

      <ul className="mx-auto mt-10 grid max-w-[52rem] gap-3.5 sm:grid-cols-2 sm:gap-4">
        {PROBLEMA.dolores.map((dolor, i) => (
          <li
            key={dolor}
            className={`aparece tarjeta-viva rounded-[14px] border border-tinta bg-papel p-5 text-[16.5px] leading-relaxed text-texto shadow-[4px_4px_0_var(--color-cielo)] ${
              i % 2 ? "aparece-tarde sm:rotate-[0.6deg]" : "sm:-rotate-[0.6deg]"
            }`}
          >
            <span aria-hidden className="mb-2 block font-bajada text-3xl leading-none text-acento">
              “
            </span>
            {dolor}
          </li>
        ))}
      </ul>

      <Bajada className="aparece mx-auto mt-10 max-w-[36rem] text-balance text-center text-acento">{PROBLEMA.remate}</Bajada>
    </Seccion>
  );
}
