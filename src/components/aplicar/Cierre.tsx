import { Destello, Destellos, FasesLunares, Manuscrita } from "@/components/registro-webinar/ui";
import { BotonAplicar } from "./BotonAplicar";
import { CIERRE } from "./contenido";
import { SellosAplicacion } from "./SellosAplicacion";

// Last call before the footer: one idea, one button, the real deadline.
export function Cierre() {
  return (
    <section className="relative px-6 pb-12 pt-4 text-center md:pb-16">
      <Destellos className="left-[8%] top-0 hidden md:block" />
      <Destello className="titila absolute right-[10%] top-10 hidden h-7 w-7 md:block" />
      <div className="aparece mx-auto max-w-[44rem]">
        <FasesLunares animada className="text-tinta" />
        <h2 className="titulo mt-8">{CIERRE.titulo}</h2>
        <Manuscrita className="mt-1 text-acento">{CIERRE.subtitulo}</Manuscrita>
        <div className="mt-8 flex flex-col items-center gap-4">
          <BotonAplicar className="w-full sm:w-auto" />
          <SellosAplicacion />
        </div>
      </div>
    </section>
  );
}
