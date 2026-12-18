import type { CSSProperties } from "react";
import { Clock3, Gift } from "lucide-react";
import { ENCABEZADO } from "./contenido";

const ICONOS = [Clock3, Gift];

/**
 * Under the apply button: what it takes and what she gets (two badges), then the real deadline with a
 * live dot. `izquierda` aligns them left from desktop up, like the hero text.
 */
export function SellosAplicacion({ izquierda = false }: { izquierda?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-3 ${izquierda ? "lg:items-start" : ""}`}>
      <ul className={`flex flex-wrap justify-center gap-2 ${izquierda ? "lg:justify-start" : ""}`}>
        {ENCABEZADO.sellos.map((texto, i) => {
          const Icono = ICONOS[i] ?? Gift;
          return (
            <li
              key={texto}
              style={{ "--retraso": `${150 + i * 70}ms` } as CSSProperties}
              className="entra inline-flex items-center gap-2 rounded-full border border-tinta/20 bg-papel px-3.5 py-1.5 text-[13.5px] font-medium text-tinta shadow-[2px_2px_0_var(--color-cielo)]"
            >
              <Icono aria-hidden className="h-4 w-4 shrink-0 text-acento" strokeWidth={2.2} />
              {texto}
            </li>
          );
        })}
      </ul>
      <p
        style={{ "--retraso": "300ms" } as CSSProperties}
        className="entra inline-flex items-center gap-2.5 rounded-full bg-acento/[0.08] px-3.5 py-1.5 text-[13px] font-semibold text-acento ring-1 ring-inset ring-acento/20"
      >
        <span aria-hidden className="relative flex h-2 w-2 shrink-0">
          <span className="latido absolute inset-0 rounded-full bg-acento" />
          <span className="relative h-2 w-2 rounded-full bg-acento" />
        </span>
        {ENCABEZADO.cierre}
      </p>
    </div>
  );
}
