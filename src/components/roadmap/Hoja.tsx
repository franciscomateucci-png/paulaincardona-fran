import type { ReactNode } from "react";
import { BordeRasgado } from "@/components/registro-webinar/ui";
import { PAGINA } from "./contenido";

const TONOS = {
  crema: { clase: "", borde: "" },
  papel: { clase: "bg-papel", borde: "var(--color-papel)" },
  cielo: { clase: "bg-cielo grano", borde: "var(--color-cielo)" },
  oscuro: { clase: "bg-oscuro grano text-crema", borde: "var(--color-oscuro)" },
  acento: { clase: "bg-acento grano text-crema", borde: "var(--color-acento)" },
} as const;

/** One section of the roadmap: a strip on screen, a full A4 sheet with its footer in the PDF. */
export function Hoja({
  children,
  nombre,
  tono = "crema",
  id,
}: {
  children: ReactNode;
  /** Full name, for the footer of each sheet. */
  nombre: string;
  tono?: keyof typeof TONOS;
  id?: string;
}) {
  const { clase, borde } = TONOS[tono];
  return (
    <section id={id} className={`hoja relative ${clase}`}>
      {borde && (
        <div aria-hidden className="print:hidden">
          <BordeRasgado lado="arriba" color={borde} semilla={tono.length * 7} />
        </div>
      )}
      <div className="mx-auto w-full max-w-4xl pb-16 pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-14 sm:pl-[max(2rem,env(safe-area-inset-left))] sm:pr-[max(2rem,env(safe-area-inset-right))] md:py-24 print:px-[16mm] print:py-[12mm]">{children}</div>
      <p className="hoja-pie hidden justify-between text-[11px] font-medium tracking-[0.04em] opacity-70 print:flex">
        <span>
          {nombre} · {PAGINA.pie}
        </span>
      </p>
    </section>
  );
}
