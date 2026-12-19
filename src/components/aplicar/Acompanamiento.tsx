import { Antetitulo, Bajada, Constelacion, Seccion, Texto } from "@/components/registro-webinar/ui";
import { conTrato } from "@/lib/trato";
import { ACOMPANAMIENTO } from "./contenido";

// What the offer is: implementation with close support, in three pillars.
export function Acompanamiento() {
  return (
    <Seccion className="relative bg-piedra/60">
      <Constelacion animada className="absolute right-[6%] top-10 hidden w-44 text-adorno md:block" />
      <div className="aparece mx-auto max-w-[44rem] text-center">
        <Antetitulo>{ACOMPANAMIENTO.antetitulo}</Antetitulo>
        <h2 className="titulo mt-3">{ACOMPANAMIENTO.titulo}</h2>
        <Bajada className="mt-3 text-balance text-texto">{ACOMPANAMIENTO.bajada}</Bajada>
      </div>

      <ol className="mt-12 grid gap-11 md:grid-cols-3 md:gap-6">
        {conTrato(ACOMPANAMIENTO.pilares, "f").map((p) => (
          <li key={p.numero} className="aparece tarjeta-viva relative rounded-[18px] border border-tinta bg-papel px-6 pb-7 pt-9 text-center">
            <span className="numero-gira absolute left-1/2 top-0 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-tinta bg-crema font-bajada text-xl font-semibold italic">
              {p.numero}
            </span>
            <p className="font-display text-xl font-bold">{p.titulo}</p>
            <p className="mt-2.5 leading-relaxed text-texto">
              <Texto>{p.texto}</Texto>
            </p>
          </li>
        ))}
      </ol>
    </Seccion>
  );
}
