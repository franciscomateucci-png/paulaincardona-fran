import { Antetitulo, Estrella, Texto } from "@/components/registro-webinar/ui";
import { CURSO } from "./contenido";

/** Card of the recorded course. Only shown to whoever gets that path: it is never announced publicly. */
export function OfertaCurso({ className = "" }: { className?: string }) {
  return (
    <article className={`w-full max-w-[30rem] rounded-[18px] border border-tinta bg-papel p-6 text-left text-tinta shadow-[5px_5px_0_var(--color-cielo)] sm:p-8 ${className}`}>
      <Antetitulo>{CURSO.antetitulo}</Antetitulo>
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="font-display text-2xl font-black"><Texto>{CURSO.titulo}</Texto></h2>
        <p className="font-display text-2xl font-black text-acento">{CURSO.precio}</p>
      </div>
      <p className="mt-3 leading-relaxed text-texto"><Texto>{CURSO.texto}</Texto></p>
      <ul className="mt-4 space-y-2 border-t border-linea pt-4">
        {CURSO.items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Estrella className="mt-1 h-3.5 w-3.5 text-acento" />
            <span><Texto>{item}</Texto></span>
          </li>
        ))}
      </ul>
    </article>
  );
}
