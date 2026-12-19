import { ArrowDown } from "lucide-react";
import { salir } from "@/app/roadmap/acciones";
import { BotonDestino } from "@/components/aplicar/BotonDestino";
import { ACOMPANAMIENTO, DESTINO, linkDestino } from "@/components/aplicar/contenido";
import { Antetitulo, Bajada, Constelacion, Destellos, Estrella, FasesLunares, Logo, Manuscrita, SelloCircular, Texto } from "@/components/registro-webinar/ui";
import type { DatosRoadmap } from "@/lib/roadmap-token";
import { conTrato } from "@/lib/trato";
import { Archivos } from "./Archivos";
import { BarraCapitulos } from "./BarraCapitulos";
import { BotonGuardar } from "./BotonGuardar";
import { Bucle } from "./Bucle";
import { Compromiso } from "./Compromiso";
import { Curvas } from "./Curvas";
import { Frenos } from "./Frenos";
import { Hoja } from "./Hoja";
import { PlanTresMeses } from "./PlanTresMeses";
import { PracticaDiaria } from "./PracticaDiaria";
import { CIERRE, PORTADA } from "./secciones";
import { PAGINA as TEXTOS, PROXIMO_PASO, personalizar, recortar } from "./contenido";
import { BLOQUEOS, BORRADOR, FALTA, MESES, SIGUE, fraseIntentos, textoOpcion, type Respuestas, type Roadmap } from "./perfiles";

const ETIQUETA = "text-xs font-semibold uppercase tracking-[0.2em]";

/**
 * The personal roadmap. Every section is a strip on screen and a sheet in the PDF: what she told us
 * (in her own words), her diagnosis and level, what holds her back, the loop, the files, the plan, the
 * decision, the daily practice, the two ways, the mantra, the letter and the next step.
 * Without saved answers it still shows: the quotes and «what holds you back» are left out.
 *
 * Read mostly on phones: a bar at the bottom moves between sections, and several of them respond to
 * touch. Whatever is closed or covered on screen shows in full in the PDF.
 */
export function RoadmapPersonal({
  datos,
  roadmap,
  respuestas,
  diario = null,
}: {
  datos: DatosRoadmap;
  roadmap: Roadmap;
  respuestas: Respuestas;
  /** What she wrote in the daily practice; null if there is none to read. */
  diario?: Record<string, string> | null;
}) {
  const trato = datos.trato ?? "f";
  const enTrato = <T,>(textos: T) => conTrato(textos, trato);
  const { perfil, area, nivel } = enTrato(roadmap);
  const PAGINA = enTrato(TEXTOS);
  const completo = datos.nombre;
  const nombre = completo.split(/\s+/)[0];
  const t = (texto: string) => personalizar(texto, { nombre, area: area.enFrase, nivel: nivel.nombre.toLowerCase() });

  const paso = enTrato(PROXIMO_PASO[datos.camino]);
  const destino = DESTINO[datos.camino];
  const link = linkDestino(destino, completo, datos.codigo);
  const meses = MESES.map((m, i) => ({
    ...m,
    foco: nivel.meses[i].foco,
    texto: nivel.meses[i].texto,
    acciones: [nivel.meses[i].accion, ...area.acciones[i]],
  }));
  const { deseo, dolor, diciembre, bloqueos, intentos, falta, sigue } = respuestas;
  const contaste = Boolean(deseo || dolor);

  // Sections are numbered in the order they show, so the numbers never skip.
  const orden = ["contaste", "diagnostico", "nivel", ...(bloqueos.length ? ["frenos"] : []), "bucle", "archivos", "plan", "decision", "dia", "futuro", "mantra", "carta"];
  const numero = (id: string) => String(orden.indexOf(id) + 1).padStart(2, "0");
  const n = (id: string) => `${numero(id)} · `;
  const capitulos = orden.map((id) => ({ id, numero: numero(id), titulo: PAGINA[id as "contaste"].antetitulo }));

  return (
    <>
      {BORRADOR && <p className="bg-amber-200 px-4 py-2 text-center text-xs font-semibold text-tinta print:hidden">{PAGINA.aviso}</p>}

      <main>
        {/* Cover */}
        <Hoja nombre={completo} id={PORTADA}>
          <div className="-mt-8 flex items-center justify-between gap-4 md:-mt-14 print:mt-0">
            <Logo />
            <form action={salir} className="print:hidden">
              <button type="submit" className="text-[13px] text-gris underline underline-offset-4 transition hover:text-tinta">
                {PAGINA.salir} {nombre}
              </button>
            </form>
          </div>
          <div className="relative">
            <div className="mt-8 grid items-center gap-10 sm:mt-12 sm:grid-cols-[minmax(0,1fr)_14rem] print:mt-[24mm]">
              <div>
                <Antetitulo>{PAGINA.portada.antetitulo}</Antetitulo>
                <h1 className="mt-4 font-display font-black tracking-[-0.03em]">
                  <span className="block text-[2.1rem] leading-none sm:text-[2.9rem]">{PAGINA.portada.titulo}</span>
                  <span className="mt-1 block text-[6.5rem] leading-[0.9] text-acento [text-shadow:4px_4px_0_var(--color-sombra)] sm:text-[9rem]">
                    {PAGINA.portada.anio}
                  </span>
                </h1>
                <Bajada className="mt-5 text-balance text-texto">{PAGINA.portada.bajada}</Bajada>
              </div>
              {/* A seal instead of a photo: the roadmap is about her, not about Paula.
                  On phones it sits next to the dates, so her name shows above the bar on the first screen. */}
              <div className="absolute bottom-0 right-2 w-28 sm:relative sm:right-0 sm:w-full">
                <SelloCircular texto="TU ROADMAP 2027 ✦ PARA VOS ✦" className="gira w-full" />
                <Destellos className="-right-6 -top-6 scale-75" />
              </div>
            </div>
            <dl className="mt-8 grid gap-x-10 gap-y-5 border-t-2 border-tinta pt-6 sm:mt-12 sm:grid-cols-[minmax(0,1fr)_auto_auto] print:mt-[22mm]">
              <div>
                <dt className={`${ETIQUETA} text-gris`}>{PAGINA.portada.para}</dt>
                <dd className="mt-1 break-words font-display text-3xl font-black leading-tight">{completo}</dd>
              </div>
              <div>
                <dt className={`${ETIQUETA} text-gris`}>{PAGINA.portada.documento}</dt>
                <dd className="mt-1 text-lg font-semibold">{datos.codigo}</dd>
              </div>
              <div>
                <dt className={`${ETIQUETA} text-gris`}>{PAGINA.portada.fecha.mes}</dt>
                <dd className="mt-1 text-lg font-semibold">{PAGINA.portada.fecha.anio}</dd>
              </div>
            </dl>
          </div>
          <FasesLunares className="mt-12 text-acero print:mt-[22mm]" />
        </Hoja>

        {/* What she told us, in her own words */}
        <Hoja nombre={completo} tono="papel" id="contaste">
          <Antetitulo>{n("contaste")}{PAGINA.contaste.antetitulo}</Antetitulo>
          <h2 className="titulo mt-3">{t(PAGINA.contaste.titulo)}</h2>
          {contaste ? (
            <div className="mt-8 space-y-8">
              {deseo && <Cita titulo={PAGINA.contaste.deseo} texto={deseo} />}
              {dolor && <Cita titulo={PAGINA.contaste.dolor} texto={dolor} />}
            </div>
          ) : (
            <p className="mt-6 text-lg leading-relaxed text-texto">{t(PAGINA.contaste.sinRespuestas)}</p>
          )}
          <p className="mt-10 font-display text-xl font-black leading-snug sm:text-2xl">
            {PAGINA.contaste.remate[0]} <span className="text-acento">{PAGINA.contaste.remate[1]}</span>
          </p>
        </Hoja>

        {/* Diagnosis */}
        <Hoja nombre={completo} id="diagnostico">
          <Antetitulo>{n("diagnostico")}{PAGINA.diagnostico.antetitulo}</Antetitulo>
          <h2 className="titulo mt-3">{PAGINA.diagnostico.titulo}</h2>
          <p className="mt-6 text-lg leading-relaxed text-texto">{t(PAGINA.diagnostico.nivel)}</p>
          <div className="mt-8 rounded-[18px] border border-tinta bg-crema p-6 shadow-[5px_5px_0_var(--color-cielo)] sm:p-8">
            <h3 className="font-display text-[1.7rem] font-black leading-tight sm:text-4xl">{perfil.nombre}</h3>
            <p className="mt-3 text-lg leading-relaxed text-texto">{perfil.descripcion}</p>
          </div>
          {intentos.length > 0 && <p className="mt-8 leading-relaxed text-texto">{enTrato(fraseIntentos(intentos))}</p>}
          <p className="mt-8 font-display text-xl font-black leading-snug sm:text-2xl">
            {PAGINA.diagnostico.remate[0]} <span className="text-acento">{PAGINA.diagnostico.remate[1]}</span>
          </p>
          <p className="mt-10 border-t border-linea pt-5 text-[15px] leading-relaxed text-gris">
            <strong className="text-tinta">{PAGINA.diagnostico.instruccionTitulo}.</strong> {PAGINA.diagnostico.instruccion}
          </p>
        </Hoja>

        {/* Her level */}
        <Hoja nombre={completo} tono="papel" id="nivel">
          <Antetitulo>{n("nivel")}{PAGINA.nivel.antetitulo}</Antetitulo>
          <h2 className="mt-3">
            <span className="block text-lg text-gris">{PAGINA.nivel.titulo}</span>
            <span className="titulo block text-acento">{nivel.nombre}</span>
          </h2>
          <Bajada className="mt-5 text-texto">{nivel.descripcion}</Bajada>
          <h3 className={`${ETIQUETA} mt-10`}>{PAGINA.nivel.vivis}</h3>
          <ul className="mt-3 border-t border-tinta">
            {nivel.vivis.map((texto) => (
              <li key={texto} className="flex items-start gap-3.5 border-b border-linea py-4 text-lg leading-snug">
                <Estrella className="mt-1 text-acento" />
                {texto}
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <article className="rounded-[18px] bg-cielo p-6">
              <h3 className={ETIQUETA}>{PAGINA.nivel.protege}</h3>
              <p className="mt-2 text-lg leading-snug">{nivel.protege}</p>
            </article>
            <article className="rounded-[18px] bg-acento p-6 text-crema">
              <h3 className={`${ETIQUETA} text-linea`}>{PAGINA.nivel.cuesta}</h3>
              <p className="mt-2 text-lg leading-snug">{nivel.cuesta}</p>
            </article>
          </div>
        </Hoja>

        {/* What holds her back: only the ones she ticked */}
        {bloqueos.length > 0 && (
          <Hoja nombre={completo} id="frenos">
            <Antetitulo>{n("frenos")}{PAGINA.frenos.antetitulo}</Antetitulo>
            <h2 className="titulo mt-3">{PAGINA.frenos.titulo}</h2>
            <p className="mt-5 text-lg leading-relaxed text-texto">
              {PAGINA.frenos.intro} <span className="print:hidden">{PAGINA.frenos.tocar}</span>
            </p>
            <Frenos frenos={bloqueos.map((id) => ({ id, titulo: textoOpcion("bloqueos", id), texto: enTrato(BLOQUEOS[id]) }))} />
          </Hoja>
        )}

        {/* The loop */}
        <Hoja nombre={completo} tono="cielo" id="bucle">
          <div className="text-center">
            <Antetitulo>{n("bucle")}{PAGINA.bucle.antetitulo}</Antetitulo>
            <h2 className="titulo mt-3">{PAGINA.bucle.titulo}</h2>
            <p className="mx-auto mt-5 max-w-[38rem] text-lg leading-relaxed text-texto">{PAGINA.bucle.texto}</p>
          </div>
          <Bucle pasos={nivel.bucle} />
        </Hoja>

        {/* Let go / embody */}
        <Hoja nombre={completo} id="archivos">
          <div className="text-center">
            <Antetitulo>{n("archivos")}{PAGINA.archivos.antetitulo}</Antetitulo>
            <h2 className="titulo mt-3">{PAGINA.archivos.titulo}</h2>
          </div>
          <Archivos soltar={area.soltar} encarnar={area.encarnar} codigo={datos.codigo} />
        </Hoja>

        {/* Plan */}
        <Hoja nombre={completo} tono="papel" id="plan">
          <div className="text-center">
            <Antetitulo>{n("plan")}{PAGINA.plan.antetitulo}</Antetitulo>
            <h2 className="titulo mt-3">{PAGINA.plan.titulo}</h2>
            <p className="mx-auto mt-4 max-w-[34rem] text-lg leading-relaxed text-texto">{PAGINA.plan.texto}</p>
          </div>
          <PlanTresMeses codigo={datos.codigo} meses={meses} />
        </Hoja>

        {/* The decision */}
        <Hoja nombre={completo} tono="oscuro" id="decision">
          <div className="relative text-center">
            <Constelacion className="absolute -top-10 right-0 hidden w-40 text-acero/60 sm:block" />
            <Antetitulo claro>{n("decision")}{PAGINA.decision.antetitulo}</Antetitulo>
            <h2 className="titulo mt-3">{PAGINA.decision.titulo}</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
              <div className="rounded-[18px] border border-dashed border-crema/40 p-6">
                <p className={`${ETIQUETA} text-linea`}>{PAGINA.decision.vieja}</p>
                <p className="mt-2 text-lg text-crema/80">{nivel.vieja}</p>
              </div>
              <ArrowDown aria-hidden className="mx-auto h-7 w-7 self-center sm:-rotate-90" strokeWidth={2} />
              <div className="rounded-[18px] bg-crema p-6 text-tinta">
                <p className={`${ETIQUETA} text-acento`}>{PAGINA.decision.nueva}</p>
                <p className="mt-2 text-lg font-semibold">{nivel.nueva}</p>
              </div>
            </div>
            <p className="mt-12 text-linea">{PAGINA.decision.intro}</p>
            <p className="mx-auto mt-3 max-w-[38rem] text-balance font-bajada text-[1.9rem] font-medium italic leading-tight sm:text-[2.5rem]">
              {perfil.decision}
            </p>
            <Compromiso nombre={nombre} codigo={datos.codigo} />
            <p className="mx-auto mt-6 max-w-[34rem] leading-relaxed text-crema/80">{PAGINA.decision.texto}</p>
          </div>
        </Hoja>

        {/* Daily practice: she writes it, and it stays with her link */}
        <Hoja nombre={completo} id="dia">
          <div className="text-center">
            <Antetitulo>{n("dia")}{PAGINA.dia.antetitulo}</Antetitulo>
            <h2 className="titulo mt-3">{PAGINA.dia.titulo}</h2>
            <p className="mx-auto mt-4 max-w-[34rem] text-lg leading-relaxed text-texto print:hidden">{PAGINA.dia.texto}</p>
            <p className="mx-auto mt-4 hidden max-w-[34rem] text-lg leading-relaxed text-texto print:block">{PAGINA.dia.textoPapel}</p>
          </div>
          <PracticaDiaria codigo={datos.codigo} momentos={nivel.dia} guardadas={diario} enLinea={Boolean(datos.clave)} />
        </Hoja>

        {/* Two ways: her own December words against the change */}
        <Hoja nombre={completo} tono="cielo" id="futuro">
          <Antetitulo>{n("futuro")}{PAGINA.futuro.antetitulo}</Antetitulo>
          <h2 className="titulo mt-3">{PAGINA.futuro.titulo}</h2>
          {diciembre && (
            <>
              <p className="mt-5 text-gris">{PAGINA.futuro.diciembre}</p>
              <blockquote className="mt-2 border-l-4 border-tinta/40 pl-5">
                <Frase texto={diciembre} />
              </blockquote>
            </>
          )}
          <p className="mt-4 text-xl leading-relaxed text-texto">{perfil.riesgo}</p>
          <h2 className="titulo mt-12 text-acento">{PAGINA.futuro.subtitulo}</h2>
          {deseo && (
            <>
              <p className="mt-5 text-gris">{PAGINA.futuro.deseo}</p>
              <blockquote className="mt-2 border-l-4 border-acento pl-5">
                <Frase texto={recortar(deseo, 180)} />
              </blockquote>
            </>
          )}
          <p className="mt-4 text-xl leading-relaxed text-texto">{PAGINA.futuro.texto}</p>
          <Curvas className="mt-8 rounded-[18px] border border-tinta bg-papel p-4 sm:p-7" />
        </Hoja>

        {/* Mantra */}
        <Hoja nombre={completo} tono="acento" id="mantra">
          <div className="text-center">
            <Estrella className="mx-auto h-8 w-8" />
            <Antetitulo claro className="mt-6">{n("mantra")}{PAGINA.mantra.antetitulo}</Antetitulo>
            <p className="mx-auto mt-8 max-w-[42rem] text-balance font-bajada text-[2.4rem] font-medium italic leading-[1.15] sm:text-[3.6rem]">
              {perfil.mantra}
            </p>
            <p className="mt-10 text-crema/80">
              {nombre}, {PAGINA.mantra.intro}
            </p>
            <FasesLunares className="mt-10 text-crema/70" />
          </div>
        </Hoja>

        {/* Letter */}
        <Hoja nombre={completo} id="carta">
          <div className="relative mx-auto max-w-[40rem]">
            <Constelacion className="absolute -top-6 right-0 hidden w-32 text-adorno sm:block" />
            <div>
              <Antetitulo>{n("carta")}{PAGINA.carta.antetitulo}</Antetitulo>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-texto">
                <p>{t(PAGINA.carta.saludo)}</p>
                {PAGINA.carta.parrafos.map((p, i) => (
                  <p key={p}>{i === 0 ? `${sigue ? enTrato(SIGUE[sigue]) : PAGINA.carta.abre} ${t(p)}` : t(p)}</p>
                ))}
                <p>{PAGINA.carta.despedida}</p>
              </div>
              <Manuscrita className="mt-3 !text-[4.5rem] leading-none text-acento">{PAGINA.carta.firma}</Manuscrita>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center gap-8 text-center print:hidden">
            <a
              href={`#${CIERRE}`}
              className="inline-flex items-center gap-3 rounded-[10px] bg-gradient-to-br from-[#a12323] via-acento to-[#4a0909] px-7 py-4 text-sm font-semibold uppercase tracking-[0.1em] text-white ring-1 ring-inset ring-white/15 transition hover:brightness-110"
            >
              {PAGINA.carta.boton}
              <ArrowDown aria-hidden className="h-5 w-5 shrink-0" strokeWidth={2.2} />
            </a>
            <BotonGuardar nombre={completo} />
          </div>
        </Hoja>

        {/* Next step, according to her sales path (never named on the page) */}
        <Hoja nombre={completo} tono="oscuro" id={CIERRE}>
          <div className="flex flex-col items-center text-center">
            <Antetitulo claro>{PAGINA.siguiente.antetitulo}</Antetitulo>
            <h2 className="titulo mt-3">{t(paso.titulo)}</h2>
            {falta && <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-crema">{enTrato(FALTA[falta])}</p>}
            <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-crema/85">{paso.texto}</p>
            <ul className="mt-10 w-full max-w-[38rem] border-t border-crema/25 text-left">
              {enTrato(ACOMPANAMIENTO.pilares).map((p) => (
                <li key={p.numero} className="flex gap-5 border-b border-crema/25 py-5">
                  <span aria-hidden className="w-8 shrink-0 font-bajada text-3xl italic leading-none text-cielo">{p.numero}</span>
                  <div>
                    <h3 className="font-display text-xl font-bold">{p.titulo}</h3>
                    <p className="mt-1 leading-relaxed text-crema/80"><Texto>{p.texto}</Texto></p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex w-full justify-center">
              <BotonDestino destino={destino} link={link} boton={paso.boton} origen="roadmap" />
            </div>
          </div>
        </Hoja>
      </main>
      <BarraCapitulos capitulos={capitulos} codigo={datos.codigo} />
    </>
  );
}

/** One of her open answers, quoted word for word. */
function Cita({ titulo, texto }: { titulo: string; texto: string }) {
  return (
    <figure>
      <figcaption className={`${ETIQUETA} text-gris`}>{titulo}</figcaption>
      <blockquote className="mt-3 border-l-4 border-acento pl-5 sm:pl-7">
        <Frase texto={texto} />
      </blockquote>
    </figure>
  );
}

/** Her words in italics, smaller when the answer is long so the PDF sheet still fits. */
function Frase({ texto }: { texto: string }) {
  const tamano = texto.length > 320 ? "text-lg md:text-xl" : texto.length > 160 ? "text-xl md:text-2xl" : "text-[1.6rem] md:text-[1.9rem]";
  return <p className={`whitespace-pre-line text-pretty font-bajada font-medium italic leading-snug ${tamano}`}>«{texto}»</p>;
}
