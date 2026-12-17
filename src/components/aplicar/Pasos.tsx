import { Antetitulo, Seccion } from "@/components/registro-webinar/ui";
import { PASOS } from "./contenido";

// How it works: apply → WhatsApp → path. Removes the "what happens after I apply?" doubt.
export function Pasos() {
  return (
    <Seccion>
      <div className="aparece text-center">
        <Antetitulo>{PASOS.antetitulo}</Antetitulo>
        <h2 className="titulo mt-3">{PASOS.titulo}</h2>
      </div>
      <ol className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3 md:gap-6">
        {PASOS.items.map((paso, i) => (
          <li key={paso.titulo} className="aparece relative text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-tinta bg-papel font-display text-2xl font-black shadow-[4px_4px_0_var(--color-cielo)]">
              {String(i + 1).padStart(2, "0")}
            </span>
            {/* Dotted line between steps (desktop) */}
            {i < PASOS.items.length - 1 && (
              <span
                aria-hidden
                className="absolute left-[calc(50%+3rem)] top-8 hidden w-[calc(100%-6rem)] border-t-2 border-dotted border-adorno md:block"
              />
            )}
            <p className="mt-5 font-display text-xl font-bold">{paso.titulo}</p>
            <p className="mx-auto mt-2 max-w-[18rem] leading-relaxed text-texto">{paso.texto}</p>
          </li>
        ))}
      </ol>
    </Seccion>
  );
}
