import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoadmapPersonal } from "@/components/roadmap/RoadmapPersonal";
import { BORRADOR, PERFILES, armarRoadmap } from "@/components/roadmap/perfiles";

export const metadata: Metadata = { title: "Muestra del roadmap · Paula Incardona", robots: { index: false, follow: false } };

export function generateStaticParams() {
  return Object.keys(PERFILES).map((perfil) => ({ perfil }));
}

// One profile with a sample name, to review the content. Only while BORRADOR is true.
export default async function MuestraPerfilPage({ params }: PageProps<"/roadmap/muestra/[perfil]">) {
  const { perfil } = await params;
  const roadmap = BORRADOR ? armarRoadmap(perfil) : null;
  if (!roadmap) notFound();
  return <RoadmapPersonal datos={{ nombre: "Muestra", perfil, camino: "llamada", codigo: "MUESTRA" }} roadmap={roadmap} />;
}
