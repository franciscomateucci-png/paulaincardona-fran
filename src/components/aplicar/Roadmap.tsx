import { Antetitulo, BordeRasgado, Destellos, Luna, SelloCircular, Texto } from "@/components/registro-webinar/ui";
import { BotonAplicar } from "./BotonAplicar";
import { ROADMAP } from "./contenido";

const FASES = ["creciente", "cuarto", "llena"] as const;

// The hook to complete the application: a personalized 2027 roadmap. Dark band, like a gift.
export function Roadmap() {
  return (
    <section className="relative my-5 bg-oscuro grano px-6 py-20 text-crema md:my-8 md:py-24">
      <BordeRasgado lado="arriba" color="var(--color-oscuro)" semilla={23} />
      <BordeRasgado lado="abajo" color="var(--color-oscuro)" semilla={61} />
      <Destellos className="left-[5%] top-12 hidden text-crema md:block" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,25rem)]">
        <div className="aparece text-center md:text-left">
          <Antetitulo claro>{ROADMAP.antetitulo}</Antetitulo>
          <h2 className="titulo mt-3">{ROADMAP.titulo}</h2>
          <p className="mx-auto mt-5 max-w-[34rem] text-[17px] leading-[1.7] text-crema/85 md:mx-0">{ROADMAP.texto}</p>
          <div className="mt-8">
            <BotonAplicar className="w-full sm:w-auto" />
          </div>
        </div>

        {/* The roadmap, drawn as a paper sheet */}
        <div className="aparece relative mx-auto w-full max-w-[25rem]">
          <SelloCircular texto="TU ROADMAP 2027 ✦ PARA VOS ✦" className="gira absolute -right-5 -top-8 z-10 h-24 w-24 md:-right-8" />
          <div className="rotate-[1.5deg] rounded-[6px] bg-papel p-6 text-tinta shadow-[0_18px_40px_rgba(0,0,0,0.35)] sm:p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-acento">{ROADMAP.etiqueta}</p>
            <p className="mt-1 font-display text-2xl font-black">Roadmap 2027</p>
            <div className="mt-4 h-px bg-linea" />
            <ul className="mt-2">
              {ROADMAP.areas.map((area, i) => (
                <li key={area.titulo} className="flex items-center gap-4 border-b border-dashed border-linea py-3.5 last:border-b-0">
                  <Luna fase={FASES[i]} animada className="h-7 w-7 text-acento" />
                  <div>
                    <p className="font-display font-bold">{area.titulo}</p>
                    <p className="text-[14px] text-gris">{area.texto}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[13px] leading-snug text-gris">
              <Texto>{ROADMAP.perfiles}</Texto>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
