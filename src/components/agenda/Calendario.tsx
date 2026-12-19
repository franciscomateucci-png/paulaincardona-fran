"use client";

import { useAplicacion } from "@/components/aplicar/useAplicacion";
import { CalendarioCalendly } from "./CalendarioCalendly";
import { CalendarioGhl } from "./CalendarioGhl";
import { CALENDLY } from "./contenido";

/** The booking calendar: Calendly once its link is loaded (contenido.ts), GoHighLevel until then. */
export function Calendario() {
  const aplicacion = useAplicacion();
  if (!CALENDLY) return <CalendarioGhl />;
  // Waits for her details, so the calendar loads once and already filled in.
  if (aplicacion === undefined) return <div aria-hidden className="h-[700px]" />;
  return <CalendarioCalendly url={CALENDLY} aplicacion={aplicacion} />;
}
