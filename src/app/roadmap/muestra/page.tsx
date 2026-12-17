import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AREAS, BORRADOR, PERFILES, type AreaId } from "@/components/roadmap/perfiles";
import { Antetitulo, Logo } from "@/components/registro-webinar/ui";

export const metadata: Metadata = { title: "Muestra del roadmap · Paula Incardona", robots: { index: false, follow: false } };

const MOMENTOS = { estancada: "Estancada", sostener: "Le cuesta sostener", expandir: "Va bien, quiere más" } as const;

// Review index of the 9 profiles. Only while the content is a draft: with BORRADOR = false it is a 404.
export default function MuestraPage() {
  if (!BORRADOR) notFound();
  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <Logo />
      <Antetitulo className="mt-10">Solo para revisar · se apaga al publicar el contenido final</Antetitulo>
      <h1 className="mt-3 font-display text-4xl font-black">Los 9 roadmaps</h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {(Object.keys(AREAS) as AreaId[]).map((area) => (
          <section key={area}>
            <h2 className="font-display text-xl font-bold">{AREAS[area].nombre}</h2>
            <ul className="mt-3 space-y-2">
              {(Object.keys(MOMENTOS) as (keyof typeof MOMENTOS)[]).map((momento) => (
                <li key={momento}>
                  <Link href={`/roadmap/muestra/${area}-${momento}`} className="block rounded-xl border border-tinta bg-papel p-3 transition hover:border-acento">
                    <span className="block font-semibold">{PERFILES[`${area}-${momento}`].nombre}</span>
                    <span className="text-sm text-gris">{MOMENTOS[momento]}</span>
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
