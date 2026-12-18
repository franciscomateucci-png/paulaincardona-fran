import { Check, X } from "lucide-react";
import { Seccion } from "@/components/registro-webinar/ui";
import { PARA_QUIEN } from "./contenido";

// Who it's for (and who it isn't): the page also filters, like the form.
export function ParaQuien() {
  return (
    <Seccion className="pt-0 md:pt-0">
      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
        <div className="aparece rounded-[18px] border border-tinta bg-papel p-7 md:p-8">
          <h2 className="font-display text-2xl font-black">{PARA_QUIEN.si.titulo}</h2>
          <ul className="mt-5 space-y-4">
            {PARA_QUIEN.si.items.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-texto">
                <span aria-hidden className="marca mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-acento text-white">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="aparece rounded-[18px] border border-dashed border-tinta/60 p-7 md:p-8">
          <h2 className="font-display text-2xl font-black text-gris">{PARA_QUIEN.no.titulo}</h2>
          <ul className="mt-5 space-y-4">
            {PARA_QUIEN.no.items.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-gris">
                <span aria-hidden className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gris/60">
                  <X className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Seccion>
  );
}
