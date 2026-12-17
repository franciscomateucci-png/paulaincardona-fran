import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { PREGUNTAS, UMBRAL } from "@/components/aplicar/preguntas";
import {
  COMPARACION,
  COSTOS,
  DESTINO_TEXTO,
  ENCABEZADO,
  FORMULARIO,
  PENDIENTES,
  PLANES,
  PREGUNTAS_ABIERTAS,
  SECCIONES,
  type Plan,
} from "@/components/planes/contenido";
import { PATRONES, type PatronId } from "@/components/roadmap/perfiles";
import { Antetitulo, Bajada, BordeRasgado, Estrella, Logo } from "@/components/registro-webinar/ui";

export const metadata: Metadata = {
  title: "Roadmap 2027: dos planes · Paula Incardona",
  robots: { index: false, follow: false },
};

const ETIQUETA = "text-xs font-semibold uppercase tracking-[0.2em]";

// Internal page: the two ways of making the roadmap, side by side, so the team picks one.
// Texts: src/components/planes/contenido.ts. The form is read from preguntas.ts, so it never drifts.
export default function PlanesPage() {
  const maximo = PREGUNTAS.reduce((suma, p) => suma + Math.max(...p.opciones.map((o) => o.puntos)), 0);

  return (
    <main>
      <header className="mx-auto max-w-5xl px-5 pb-14 pt-8 sm:px-8">
        <Logo />
        <Antetitulo className="mt-14">{ENCABEZADO.antetitulo}</Antetitulo>
        <h1 className="mt-3 max-w-[16ch] font-display text-[2.6rem] font-black leading-[1.02] tracking-[-0.03em] sm:text-6xl">
          {ENCABEZADO.titulo}
        </h1>
        <Bajada className="mt-5 max-w-[38rem] text-texto">{ENCABEZADO.bajada}</Bajada>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PLANES.map((plan) => (
            <TarjetaPlan key={plan.letra} plan={plan} />
          ))}
        </div>
      </header>

      {/* Side by side */}
      <section className="relative bg-papel px-5 py-16 sm:px-8">
        <BordeRasgado lado="arriba" color="var(--color-papel)" semilla={11} />
        <div className="mx-auto max-w-5xl">
          <h2 className="titulo">Lado a lado</h2>
          <div className="mt-8 overflow-hidden rounded-[18px] border border-tinta bg-white/70">
            <div className="hidden grid-cols-[minmax(0,13rem)_minmax(0,1fr)_minmax(0,1fr)] bg-tinta text-crema md:grid">
              <span className="p-4" />
              {PLANES.map((p) => (
                <span key={p.letra} className="p-4 font-display text-lg font-bold">
                  Plan {p.letra} · {p.nombre}
                </span>
              ))}
            </div>
            {COMPARACION.map(([tema, a, b]) => (
              <div key={tema} className="grid border-t border-linea first:border-t-0 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)_minmax(0,1fr)] md:first:border-t">
                <span className={`${ETIQUETA} bg-crema/60 px-4 pb-2 pt-4 text-gris md:p-4 md:text-[11px]`}>{tema}</span>
                <Celda plan="A" texto={a} />
                <Celda plan="B" texto={b} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How each plan works */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <h2 className="titulo">Cómo funciona cada uno</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {PLANES.map((plan) => (
            <article key={plan.letra} className="rounded-[18px] border border-tinta bg-papel p-6 sm:p-8">
              <p className={`${ETIQUETA} text-acento`}>
                Plan {plan.letra} · {plan.nombre}
              </p>
              <ol className="mt-5 space-y-4">
                {plan.pasos.map((paso, i) => (
                  <li key={paso} className="flex gap-4 leading-snug">
                    <span aria-hidden className="font-display text-2xl font-black leading-none text-acento">{i + 1}</span>
                    <span>{paso}</span>
                  </li>
                ))}
              </ol>
              <h3 className={`${ETIQUETA} mt-8`}>A favor</h3>
              <Lista items={plan.ventajas} icono="check" />
              <h3 className={`${ETIQUETA} mt-6`}>A tener en cuenta</h3>
              <Lista items={plan.aTener} icono="menos" />
            </article>
          ))}
        </div>
      </section>

      {/* Plan B costs */}
      <section className="relative bg-oscuro grano px-5 py-16 text-crema sm:px-8">
        <BordeRasgado lado="arriba" color="var(--color-oscuro)" semilla={23} />
        <div className="mx-auto max-w-5xl">
          <h2 className="titulo">{COSTOS.titulo}</h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b border-crema/30">
                  {COSTOS.columnas.map((c, i) => (
                    <th key={i} className="py-3 pr-3 align-bottom text-xs font-semibold text-linea sm:pr-4 sm:text-sm">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COSTOS.filas.map((fila) => (
                  <tr key={fila[0]} className="border-b border-crema/15">
                    {fila.map((c, i) => (
                      <td key={i} className={`py-3 pr-3 sm:pr-4 ${i ? "text-crema" : "text-crema/75"}`}>{c}</td>
                    ))}
                  </tr>
                ))}
                <tr className="border-b border-crema/30">
                  {COSTOS.total.map((c, i) => (
                    <td key={i} className="py-4 pr-3 font-display text-lg font-black sm:pr-4 sm:text-2xl">{c}</td>
                  ))}
                </tr>
                <tr>
                  {COSTOS.lote.map((c, i) => (
                    <td key={i} className={`py-3 pr-3 sm:pr-4 ${i ? "font-semibold text-cielo" : "text-crema/75"}`}>{c}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="mt-8 space-y-2 text-[15px] leading-relaxed text-crema/75">
            {COSTOS.notas.map((n) => (
              <li key={n} className="flex gap-3">
                <Estrella className="mt-1.5 h-3 w-3 text-cielo" />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The form */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <h2 className="titulo">{FORMULARIO.titulo}</h2>
        <p className="mt-4 max-w-[44rem] text-lg leading-relaxed text-texto">{FORMULARIO.bajada}</p>
        <ol className="mt-8 border-t border-tinta">
          {PREGUNTAS.map((p, i) => (
            <li key={p.id} className="border-b border-linea py-6">
              <h3 className="font-display text-xl font-bold leading-snug sm:text-2xl">
                <span className="mr-2 text-acento">{i + 1}.</span>
                {p.titulo}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-acento">{FORMULARIO.usos[p.id]}</p>
              {p.id === "inversion" ? (
                <div className="mt-4 grid gap-2">
                  {p.opciones.map((o) => (
                    <div key={o.id} className="grid items-center gap-x-4 gap-y-1 rounded-xl bg-papel px-4 py-3 sm:grid-cols-[15rem_2rem_minmax(0,1fr)]">
                      <span>{o.texto}</span>
                      <Puntos n={o.puntos} className="justify-self-start" />
                      <span className="flex items-center gap-2 font-semibold">
                        <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-acento" />
                        {o.camino && DESTINO_TEXTO[o.camino]}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.opciones.map((o) => (
                    <li key={o.id} className="flex items-center gap-2 rounded-2xl bg-papel px-4 py-2 text-[15px] leading-snug">
                      <span>
                        {o.texto}
                        {p.id === "patron" && <span className="text-gris"> ({PATRONES[o.id as PatronId].nombre})</span>}
                      </span>
                      {o.puntos > 0 && <Puntos n={o.puntos} />}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-8 rounded-[18px] border-2 border-dashed border-acento/50 p-6">
          <p className="font-semibold">{FORMULARIO.abiertasTitulo}</p>
          <ul className="mt-3 space-y-2">
            {PREGUNTAS_ABIERTAS.map((q) => (
              <li key={q} className="flex gap-3 text-texto">
                <Estrella className="mt-1.5 h-3 w-3 text-acento" />
                {q}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-gris">{FORMULARIO.abiertasNota}</p>
        </div>

        <div className="mt-8 rounded-[18px] bg-cielo p-6">
          <p className="font-semibold">{FORMULARIO.temperatura}</p>
          <div role="img" aria-label={`Fría de 0 a ${UMBRAL.tibia - 1} puntos, tibia de ${UMBRAL.tibia} a ${UMBRAL.caliente - 1}, caliente de ${UMBRAL.caliente} a ${maximo}`} className="mt-4 flex h-10 overflow-hidden rounded-xl text-[11px] font-semibold text-white sm:text-[13px]">
            <span className="flex min-w-max items-center justify-center bg-gris px-2" style={{ flex: UMBRAL.tibia }}>Fría 0–{UMBRAL.tibia - 1}</span>
            <span className="flex min-w-max items-center justify-center bg-acero px-2" style={{ flex: UMBRAL.caliente - UMBRAL.tibia }}>Tibia {UMBRAL.tibia}–{UMBRAL.caliente - 1}</span>
            <span className="flex min-w-max items-center justify-center bg-acento px-2" style={{ flex: maximo - UMBRAL.caliente + 1 }}>Caliente {UMBRAL.caliente}–{maximo}</span>
          </div>
        </div>
      </section>

      {/* The roadmap */}
      <section className="relative bg-papel px-5 py-16 sm:px-8">
        <BordeRasgado lado="arriba" color="var(--color-papel)" semilla={31} />
        <div className="mx-auto max-w-5xl">
          <h2 className="titulo">{SECCIONES.titulo}</h2>
          <p className="mt-4 max-w-[44rem] text-lg leading-relaxed text-texto">{SECCIONES.bajada}</p>
          <ol className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {SECCIONES.items.map((s, i) => (
              <li key={s} className="flex gap-3 rounded-xl border border-linea bg-white/70 px-4 py-3">
                <span className="font-display font-black text-acento">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <Link
            href="/roadmap/muestra"
            className="mt-8 inline-flex items-center gap-3 rounded-[10px] bg-gradient-to-br from-[#a12323] via-acento to-[#4a0909] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-white transition hover:brightness-110"
          >
            {SECCIONES.muestras}
            <ArrowRight aria-hidden className="h-5 w-5" />
          </Link>
          <p className="mt-2 text-sm text-gris">{SECCIONES.muestrasNota}</p>
        </div>
      </section>

      {/* Pending either way */}
      <section className="mx-auto max-w-5xl px-5 pb-24 pt-16 sm:px-8">
        <h2 className="titulo">{PENDIENTES.titulo}</h2>
        <Lista items={PENDIENTES.items} icono="estrella" className="mt-6 text-lg" />
      </section>
    </main>
  );
}

function TarjetaPlan({ plan }: { plan: Plan }) {
  const fila = (tema: string) => COMPARACION.find(([t]) => t === tema);
  const costo = COMPARACION[0][plan.letra === "A" ? 1 : 2];
  const listo = fila("Para tenerlo listo")?.[plan.letra === "A" ? 1 : 2];
  return (
    <article className="flex flex-col rounded-[18px] border-2 border-tinta bg-papel p-6 shadow-[6px_6px_0_var(--color-cielo)] sm:p-8">
      <p className="font-display text-6xl font-black leading-none text-acento">{plan.letra}</p>
      <h2 className="mt-3 font-display text-3xl font-black">{plan.nombre}</h2>
      <p className="mt-3 text-lg leading-relaxed text-texto">{plan.resumen}</p>
      <div aria-hidden className="min-h-6 flex-1" />
      <dl className="grid gap-3 border-t border-tinta pt-5">
        <div>
          <dt className={`${ETIQUETA} text-gris`}>{COMPARACION[0][0]}</dt>
          <dd className="mt-1 font-display text-2xl font-black">{costo}</dd>
        </div>
        <div>
          <dt className={`${ETIQUETA} text-gris`}>Para tenerlo listo</dt>
          <dd className="mt-1 font-semibold">{listo}</dd>
        </div>
      </dl>
    </article>
  );
}

function Celda({ plan, texto }: { plan: "A" | "B"; texto: string }) {
  return (
    <span className="px-4 py-2 leading-snug last:pb-4 md:p-4">
      <span className="mr-2 font-display font-black text-acento md:hidden">{plan}</span>
      {texto}
    </span>
  );
}

function Puntos({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span aria-label={`${n} puntos`} className={`${className} inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-acento px-1.5 text-xs font-bold text-white`}>
      {n}
    </span>
  );
}

function Lista({ items, icono, className = "" }: { items: string[]; icono: "check" | "menos" | "estrella"; className?: string }) {
  return (
    <ul className={`mt-3 space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-snug">
          {icono === "check" && <Check aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-acento" strokeWidth={2.5} />}
          {icono === "menos" && <Minus aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-gris" strokeWidth={2.5} />}
          {icono === "estrella" && <Estrella className="mt-1.5 h-3.5 w-3.5 text-acento" />}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
