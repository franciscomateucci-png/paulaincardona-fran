import { Plus } from "lucide-react";
import { Seccion, Texto } from "@/components/registro-webinar/ui";
import { PREGUNTAS_FRECUENTES } from "./contenido";

// FAQ with native <details>: works without JavaScript and opens with the keyboard.
export function PreguntasFrecuentes() {
  return (
    <Seccion>
      <h2 className="titulo aparece text-center">{PREGUNTAS_FRECUENTES.titulo}</h2>
      <div className="mx-auto mt-10 max-w-[46rem] border-t border-tinta">
        {PREGUNTAS_FRECUENTES.items.map((item) => (
          <details key={item.pregunta} className="group border-b border-tinta">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
              {item.pregunta}
              <Plus aria-hidden className="h-5 w-5 shrink-0 text-acento transition group-open:rotate-45" strokeWidth={2} />
            </summary>
            <p className="pb-5 pr-8 leading-relaxed text-texto">
              <Texto>{item.respuesta}</Texto>
            </p>
          </details>
        ))}
      </div>
    </Seccion>
  );
}
