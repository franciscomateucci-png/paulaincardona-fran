import { Antetitulo, Seccion } from "@/components/registro-webinar/ui";
import { PASOS } from "./contenido";

// How it works: apply → roadmap → path. Removes the "what happens after I apply?" doubt.
// The dotted line joining the steps draws itself while scrolling: down the left on phones, across on
// desktop (01 → 02, then 02 → 03). Without scroll-driven animation support it is simply there.
export function Pasos() {
  const ultimo = PASOS.items.length - 1;
  return (
    <Seccion>
      <div className="aparece text-center">
        <Antetitulo>{PASOS.antetitulo}</Antetitulo>
        <h2 className="titulo mt-3">{PASOS.titulo}</h2>
      </div>
      <ol className="mx-auto mt-12 grid max-w-5xl gap-10 md:grid-cols-3 md:gap-6">
        {PASOS.items.map((paso, i) => (
          <li key={paso.titulo} className="aparece relative grid grid-cols-[4rem_minmax(0,1fr)] gap-x-5 text-left md:block md:text-center">
            <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-tinta bg-papel font-display text-2xl font-black shadow-[4px_4px_0_var(--color-cielo)] md:mx-auto">
              {String(i + 1).padStart(2, "0")}
            </span>
            {i < ultimo && (
              <>
                {/* Phone: from this circle down to the next one (across the gap between steps) */}
                <span aria-hidden className="une-y absolute -bottom-8 left-8 top-[4.5rem] border-l-2 border-dotted border-adorno md:hidden" />
                {/* Desktop: from this circle to the next one */}
                <span
                  aria-hidden
                  className={`une-x absolute left-[calc(50%+3rem)] top-8 hidden w-[calc(100%-4.5rem)] border-t-2 border-dotted border-adorno md:block ${i > 0 ? "une-tarde" : ""}`}
                />
              </>
            )}
            <div className="self-center md:mt-5">
              <p className="font-display text-xl font-bold">{paso.titulo}</p>
              <p className="mt-2 max-w-[18rem] leading-relaxed text-texto md:mx-auto">{paso.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </Seccion>
  );
}
