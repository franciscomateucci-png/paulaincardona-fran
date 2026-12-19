import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { RoadmapPersonal } from "@/components/roadmap/RoadmapPersonal";
import { BORRADOR, PERFILES, armarRoadmap, prepararRespuestas } from "@/components/roadmap/perfiles";

export const metadata: Metadata = { title: "Muestra del roadmap · Paula Incardona", robots: { index: false, follow: false } };

export function generateStaticParams() {
  return Object.keys(PERFILES).map((perfil) => ({ perfil }));
}

// Sample answers, as the form saves them, to review how the quotes look. One wish per area.
const DESEO: Record<string, string> = {
  dinero: "Quiero ganar lo suficiente con mi trabajo para dejar de contar cada peso a fin de mes, y sentirme tranquila cuando entra la plata, no culpable.",
  amor: "Quiero una pareja que me elija todos los días, sin tener que demostrar nada, y dejar de repetir la misma historia con distintas personas.",
  proposito: "Quiero animarme a vivir de lo que me apasiona y dejar el trabajo que me apaga, aunque todavía no sé bien por dónde empezar.",
};
const EJEMPLO = {
  dolor: "Estoy cansada de empezar cada año con muchas ganas y en marzo volver a lo mismo de siempre.",
  bloqueos: "merecer,constancia",
  intentos: "gratis,libros",
  falta: "sosten",
  diciembre: "Frustrada, con la sensación de que otra vez se me pasó el año.",
  sigue: "3m-1a",
};

// The longest answers the form accepts (?largo=1): to check that every PDF sheet still fits.
const LARGO = {
  deseo: "Quiero vivir de lo que amo y sentirme en paz con el dinero. ".repeat(10).trim(),
  dolor: "Siento que todos los años empiezo igual y termino igual. ".repeat(7).trim(),
  diciembre: "Frustrada, cansada y con la sensación de que otra vez se me pasó. ".repeat(4).trim(),
  bloqueos: "merecer,sabotaje,constancia,culpa,empezar,probado",
};

// One profile with a sample name, to review the content. Only while BORRADOR is true.
export default function MuestraPerfilPage(props: PageProps<"/roadmap/muestra/[perfil]">) {
  return (
    <Suspense fallback={<div aria-hidden className="min-h-screen" />}>
      <Muestra {...props} />
    </Suspense>
  );
}

async function Muestra({ params, searchParams }: PageProps<"/roadmap/muestra/[perfil]">) {
  const { perfil } = await params;
  const { sin, largo, trato } = await searchParams;
  const roadmap = BORRADOR ? armarRoadmap(perfil) : null;
  if (!roadmap) notFound();
  const datos = { nombre: "Muestra Ejemplo", perfil, camino: "llamada", codigo: "MUESTRA", trato: trato === "m" ? "m" : "f" } as const;
  return <RoadmapPersonal datos={datos} roadmap={roadmap} respuestas={prepararRespuestas(sin ? null : { ...EJEMPLO, deseo: DESEO[roadmap.areaId], ...(largo ? LARGO : {}) })} />;
}
