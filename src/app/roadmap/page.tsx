import type { Metadata } from "next";
import { Suspense } from "react";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { Acceso } from "@/components/roadmap/Acceso";
import { RoadmapPersonal } from "@/components/roadmap/RoadmapPersonal";
import { armarRoadmap, prepararRespuestas } from "@/components/roadmap/perfiles";
import { leerDiario, leerRespuestas } from "@/lib/aplicaciones";
import { COOKIE_ROADMAP, leerToken } from "@/lib/roadmap-token";

export const metadata: Metadata = {
  title: "Tu roadmap 2027 · Paula Incardona",
  description: "Tu roadmap 2027 personalizado, de Paula Incardona.",
  robots: { index: false, follow: false },
};

// Mini app: with the personal link already opened on this device, the roadmap; otherwise, the access form.
// Her answers come from the private Blob store (lib/aplicaciones.ts), to quote them; without them it still shows.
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
  if (!datos || !roadmap) return <Acceso />;
  // The Blob client reads the clock: without this, Next logs an error every time a roadmap opens.
  await io();
  const [guardadas, diario] = datos.clave
    ? await Promise.all([leerRespuestas(datos.codigo, datos.clave), leerDiario(datos.codigo, datos.clave)])
    : [null, null];
  return <RoadmapPersonal datos={datos} roadmap={roadmap} respuestas={prepararRespuestas(guardadas)} diario={diario} />;
}
