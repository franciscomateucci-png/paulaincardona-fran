import type { Metadata } from "next";
import { Suspense } from "react";
import { cookies } from "next/headers";
import { Acceso } from "@/components/roadmap/Acceso";
import { RoadmapPersonal } from "@/components/roadmap/RoadmapPersonal";
import { armarRoadmap } from "@/components/roadmap/perfiles";
import { COOKIE_ROADMAP, leerToken } from "@/lib/roadmap-token";

export const metadata: Metadata = {
  title: "Tu roadmap 2027 · Paula Incardona",
  description: "Tu roadmap 2027 personalizado, de Paula Incardona.",
  robots: { index: false, follow: false },
};

// Mini app: with the personal link already opened on this device, the roadmap; otherwise, the access form.
// Content: src/components/roadmap/perfiles.ts · Fixed texts: src/components/roadmap/contenido.ts
export default function RoadmapPage() {
  return (
    <Suspense fallback={<div aria-hidden className="min-h-screen" />}>
      <Contenido />
    </Suspense>
  );
}

async function Contenido() {
  const datos = leerToken((await cookies()).get(COOKIE_ROADMAP)?.value);
  const roadmap = datos && armarRoadmap(datos.perfil);
  return roadmap ? <RoadmapPersonal datos={datos} roadmap={roadmap} /> : <Acceso />;
}
