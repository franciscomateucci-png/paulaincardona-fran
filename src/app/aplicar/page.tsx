import type { Metadata } from "next";
import { Acompanamiento } from "@/components/aplicar/Acompanamiento";
import { Cabecera } from "@/components/aplicar/Cabecera";
import { Cierre } from "@/components/aplicar/Cierre";
import { Encabezado } from "@/components/aplicar/Encabezado";
import { ModalAplicacion } from "@/components/aplicar/ModalAplicacion";
import { ParaQuien } from "@/components/aplicar/ParaQuien";
import { Pasos } from "@/components/aplicar/Pasos";
import { PreguntasFrecuentes } from "@/components/aplicar/PreguntasFrecuentes";
import { Problema } from "@/components/aplicar/Problema";
import { Roadmap } from "@/components/aplicar/Roadmap";
import { CIERRE_APLICACIONES, PAULA_SUBTITULO } from "@/components/aplicar/contenido";
import { Pie } from "@/components/registro-webinar/Pie";
import { QuienEsPaula } from "@/components/registro-webinar/QuienEsPaula";
import { Testimonios } from "@/components/registro-webinar/Testimonios";
import { Divisor } from "@/components/registro-webinar/ui";

export const metadata: Metadata = {
  title: "Implementemos juntas tu 2027 · Paula Incardona",
  description: "Aplicá al acompañamiento de Paula Incardona para implementar tu 2027 y recibí tu roadmap personalizado de regalo.",
  robots: { index: false, follow: false },
};

// Post-masterclass sales page. Its goal is the application form (it qualifies the lead), not a checkout.
// Texts: src/components/aplicar/contenido.ts · Questions and scoring: src/components/aplicar/preguntas.ts
export default function AplicarPage() {
  return (
    <>
      <Cabecera />
      <main>
        <Encabezado />
        <Divisor />
        <Problema />
        <Acompanamiento />
        <Roadmap />
        <Testimonios />
        <Pasos />
        <ParaQuien />
        <QuienEsPaula subtitulo={PAULA_SUBTITULO} />
        <Divisor />
        <PreguntasFrecuentes />
        <Cierre />
      </main>
      <Pie despedida="Implementemos juntas tu 2027" sello={`Aplicaciones abiertas hasta el ${CIERRE_APLICACIONES}`} />
      <ModalAplicacion />
    </>
  );
}
