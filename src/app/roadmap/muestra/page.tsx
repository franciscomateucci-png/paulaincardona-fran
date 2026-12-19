import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AREAS, BORRADOR, NIVELES, PERFILES, type AreaId, type NivelId } from "@/components/roadmap/perfiles";
import { conTrato } from "@/lib/trato";
import { Antetitulo, Logo } from "@/components/registro-webinar/ui";

export const metadata: Metadata = { title: "Muestra del roadmap · Paula Incardona", robots: { index: false, follow: false } };

// Review index of the 9 profiles. Only while the content is a draft: with BORRADOR = false it is a 404.
export default function MuestraPage() {
  if (!BORRADOR) notFound();
  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <Logo />
      <Antetitulo className="mt-10">Solo para revisar · se apaga al publicar el contenido final</Antetitulo>
      <h1 className="mt-3 font-display text-4xl font-black">Los 9 roadmaps</h1>
      <p className="mt-3 text-gris">Con respuestas de ejemplo. «Sin respuestas» muestra cómo se ve si no se pudieron leer.</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {(Object.keys(AREAS) as AreaId[]).map((area) => (
          <section key={area}>
            <h2 className="font-display text-xl font-bold">{AREAS[area].nombre}</h2>
            <ul className="mt-3 space-y-2">
              {(Object.keys(NIVELES) as NivelId[]).map((nivel) => (
                <li key={nivel}>
                  <Link href={`/roadmap/muestra/${area}-${nivel}`} className="block rounded-xl border border-tinta bg-papel p-3 transition hover:border-acento">
                    <span className="block font-semibold">{conTrato(PERFILES[`${area}-${nivel}`].nombre, "f")}</span>
                    <span className="text-sm text-gris">Nivel {NIVELES[nivel].nombre.toLowerCase()}</span>
                  </Link>
                  <Link href={`/roadmap/muestra/${area}-${nivel}?sin=1`} className="mt-1 inline-block text-xs text-gris underline underline-offset-2">
                    Sin respuestas
                  </Link>
                  <Link href={`/roadmap/muestra/${area}-${nivel}?trato=m`} className="ml-3 mt-1 inline-block text-xs text-gris underline underline-offset-2">
                    En masculino
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
