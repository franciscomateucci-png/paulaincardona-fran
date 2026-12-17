import { ArrowRight } from "lucide-react";
import { salir } from "@/app/roadmap/acciones";
import { WHATSAPP } from "@/components/aplicar/contenido";
import { FOTOS } from "@/components/registro-webinar/fotos";
import { Antetitulo, Bajada, BordeRasgado, Destellos, Logo, Polaroid, Texto } from "@/components/registro-webinar/ui";
import type { DatosRoadmap } from "@/lib/roadmap-token";
import { BotonGuardar } from "./BotonGuardar";
import { PlanTresMeses } from "./PlanTresMeses";
import { INSTAGRAM, LINK_CHECKOUT, PAGINA, PROXIMO_PASO, mensajeProximoPaso } from "./contenido";
import { BORRADOR, MESES, type Roadmap } from "./perfiles";

function linkProximoPaso({ camino, nombre, codigo }: DatosRoadmap): string {
  if (camino === "nutrir") return INSTAGRAM;
  if (camino === "checkout" && LINK_CHECKOUT) return LINK_CHECKOUT;
  const numero = WHATSAPP[camino] || WHATSAPP.general;
  return numero ? `https://wa.me/${numero}?text=${encodeURIComponent(mensajeProximoPaso(nombre, codigo))}` : "";
}

/** The personal roadmap: who she is, what she lets go, what to do first, the plan and the next step. */
export function RoadmapPersonal({ datos, roadmap }: { datos: DatosRoadmap; roadmap: Roadmap }) {
  const { perfil, area, momento } = roadmap;
  const nombre = datos.nombre.split(/\s+/)[0];
  const paso = PROXIMO_PASO[datos.camino] ?? PROXIMO_PASO.nutrir;
  const link = linkProximoPaso(datos);
  const meses = MESES.map((mes, i) => ({
    mes,
    foco: momento.meses[i].foco,
    texto: momento.meses[i].texto,
    acciones: [momento.meses[i].accion, ...area.acciones[i]],
  }));

  return (
    <>
      {BORRADOR && <p className="bg-amber-200 px-4 py-2 text-center text-xs font-semibold text-tinta">{PAGINA.aviso}</p>}

      <main className="mx-auto max-w-5xl px-5 pb-16 pt-7 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <Logo bajada={false} />
          <form action={salir} className="print:hidden">
            <button type="submit" className="text-[13px] text-gris underline underline-offset-4 transition hover:text-tinta">
              {PAGINA.salir} {nombre}
            </button>
          </form>
        </div>

        {/* Profile */}
        <header className="relative mt-10 grid items-center gap-8 text-center md:mt-14 md:grid-cols-[minmax(0,1fr)_15rem] md:text-left">
          <div>
            <Antetitulo>
              {PAGINA.hola} {nombre}
            </Antetitulo>
            <h1 className="mt-3 text-balance font-display text-[2.4rem] font-black leading-none tracking-[-0.03em] [text-shadow:3px_3px_0_var(--color-sombra)] sm:text-6xl">
              {perfil.nombre}
            </h1>
            <p className="mt-5 inline-block rounded-full border border-tinta bg-papel px-4 py-1.5 text-[13px] font-semibold">
              {PAGINA.area}: {area.nombre}
            </p>
            <Bajada className="mt-5 text-texto">{perfil.descripcion}</Bajada>
          </div>
          <div className="relative mx-auto hidden w-52 md:block">
            <Polaroid foto={FOTOS.retrato} sizes="208px" posicion="50% 20%" className="relative rotate-3" cargarYa />
            <Destellos className="-right-10 -top-8 scale-75" />
          </div>
        </header>

        {/* Let go / embody */}
        <section className="mt-16">
          <div className="text-center">
            <Antetitulo>{PAGINA.archivos.antetitulo}</Antetitulo>
            <h2 className="titulo mt-2">{PAGINA.archivos.titulo}</h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="break-inside-avoid rounded-[18px] border border-dashed border-tinta/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gris">{PAGINA.archivos.soltar}</p>
              <h3 className="mt-2 font-display text-xl font-bold"><Texto>{area.soltar.titulo}</Texto></h3>
              <p className="mt-2 leading-relaxed text-texto"><Texto>{area.soltar.texto}</Texto></p>
            </article>
            <article className="break-inside-avoid rounded-[18px] border border-tinta bg-papel p-6 shadow-[5px_5px_0_var(--color-cielo)]">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-acento">{PAGINA.archivos.encarnar}</p>
              <h3 className="mt-2 font-display text-xl font-bold"><Texto>{area.encarnar.titulo}</Texto></h3>
              <p className="mt-2 leading-relaxed text-texto"><Texto>{area.encarnar.texto}</Texto></p>
            </article>
          </div>
        </section>

        {/* First practice */}
        <section className="mt-16 break-inside-avoid rounded-[18px] bg-cielo grano p-6 sm:p-9">
          <Antetitulo>{PAGINA.practica.antetitulo}</Antetitulo>
          <h2 className="mt-2 font-display text-[1.7rem] font-black leading-tight sm:text-4xl">{area.practica.titulo}</h2>
          <p className="mt-2 text-texto">{area.practica.intro}</p>
          <ol className="mt-5 space-y-3.5">
            {area.practica.pasos.map((texto, i) => (
              <li key={texto} className="flex gap-4 leading-relaxed">
                <span aria-hidden className="font-display text-2xl font-black leading-none text-acento">{i + 1}</span>
                {texto}
              </li>
            ))}
          </ol>
        </section>

        {/* Plan */}
        <section className="mt-16">
          <div className="text-center">
            <Antetitulo>{PAGINA.plan.antetitulo}</Antetitulo>
            <h2 className="titulo mt-2">{PAGINA.plan.titulo}</h2>
          </div>
          <PlanTresMeses perfil={datos.perfil} meses={meses} />
        </section>

        {/* Other areas */}
        <section className="mt-16 break-inside-avoid">
          <div className="text-center">
            <Antetitulo>{PAGINA.cruces.antetitulo}</Antetitulo>
            <h2 className="titulo mt-2">{PAGINA.cruces.titulo}</h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {area.cruces.map((c) => (
              <article key={c.area} className="break-inside-avoid border-l-2 border-acento pl-5">
                <h3 className="font-display text-xl font-bold">{c.area}</h3>
                <p className="mt-1.5 leading-relaxed text-texto">{c.texto}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-14 text-center print:hidden">
          <BotonGuardar />
        </div>
      </main>

      {/* Next step, according to her sales path (never named on the page) */}
      <footer className="relative mt-4 bg-oscuro grano px-6 py-16 text-center text-crema print:hidden">
        <BordeRasgado lado="arriba" color="var(--color-oscuro)" semilla={37} />
        <div className="mx-auto max-w-[38rem]">
          <h2 className="titulo">{paso.titulo}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-crema/85">{paso.texto}</p>
          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-3 rounded-[10px] bg-gradient-to-br from-[#a12323] via-acento to-[#4a0909] px-7 py-4 text-sm font-semibold uppercase tracking-[0.1em] text-white ring-1 ring-inset ring-white/15 transition hover:brightness-110"
            >
              {paso.boton}
              <ArrowRight aria-hidden className="h-5 w-5 shrink-0 transition group-hover:translate-x-1" strokeWidth={2.2} />
            </a>
          ) : (
            <p className="mt-8"><Texto>[Falta el número de WhatsApp del equipo]</Texto></p>
          )}
        </div>
      </footer>
    </>
  );
}
