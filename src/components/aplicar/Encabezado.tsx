import { FOTOS } from "@/components/registro-webinar/fotos";
import { Antetitulo, Bajada, Destello, Destellos, Estrella, Flecha, Polaroid, Texto } from "@/components/registro-webinar/ui";
import { BotonAplicar } from "./BotonAplicar";
import { ENCABEZADO } from "./contenido";

// Hero. Phone: Paula's photos first (compact), then headline and button. Desktop: text left, photos right.
export function Encabezado() {
  const [antes, despues] = ENCABEZADO.titulo.split("2027");
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-6 sm:px-6 md:pb-24 lg:pt-14">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
        {/* Photo collage */}
        <div className="relative mx-auto h-[17rem] w-full max-w-[22rem] sm:h-[24rem] sm:max-w-[28rem] lg:h-[30rem]">
          <Polaroid
            foto={FOTOS.retrato}
            sizes="(min-width: 1024px) 300px, 60vw"
            posicion="50% 20%"
            className="absolute left-[6%] top-1 w-[58%] -rotate-3"
            cargarYa
          />
          <Polaroid
            foto={FOTOS.libros}
            sizes="(min-width: 1024px) 220px, 42vw"
            className="absolute bottom-0 right-[2%] w-[44%] rotate-[5deg]"
          />
          {/* Desktop only: a hand-written note pointing left, to the button */}
          <div aria-hidden className="absolute -left-10 bottom-6 hidden -rotate-6 items-end gap-1 lg:flex">
            <Flecha className="h-8 w-12 shrink-0 text-acento" />
            <span className="font-manuscrita text-[2rem] leading-none text-acento">{ENCABEZADO.anotacion}</span>
          </div>
          <Destellos className="-right-2 top-2 scale-75 sm:right-0" />
          <Destello className="titila absolute bottom-[38%] left-0 h-5 w-5 text-adorno" />
        </div>

        <div className="min-w-0 text-center lg:order-first lg:text-left">
          <div className="flex items-center justify-center gap-3 lg:justify-start">
            <Estrella /> <Antetitulo>{ENCABEZADO.antetitulo}</Antetitulo> <Estrella />
          </div>
          <h1 className="mt-4 text-balance font-display text-[2.4rem] font-black leading-[0.98] tracking-[-0.03em] [text-shadow:3px_3px_0_var(--color-sombra)] min-[400px]:text-[2.65rem] sm:text-6xl lg:text-[4rem] lg:[text-shadow:4px_4px_0_var(--color-sombra)]">
            {antes}
            <span className="text-acento">2027</span>
            {despues}
          </h1>
          <Bajada className="mx-auto mt-4 max-w-[34rem] text-texto lg:mx-0">
            <Texto>{ENCABEZADO.bajada}</Texto>
          </Bajada>

          <div className="mt-7 flex flex-col items-center gap-3 lg:items-start">
            <BotonAplicar className="w-full sm:w-auto" />
            <p className="max-w-[26rem] text-[13.5px] leading-snug text-gris">{ENCABEZADO.bajoBoton}</p>
            {/* On phones the strip on top already says it */}
            <p className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-acento sm:inline-flex">
              <span aria-hidden className="relative flex h-2 w-2 shrink-0">
                <span className="latido absolute inset-0 rounded-full bg-acento" />
                <span className="relative h-2 w-2 rounded-full bg-acento" />
              </span>
              {ENCABEZADO.cierre}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
