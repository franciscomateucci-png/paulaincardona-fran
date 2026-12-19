"use client";

import { useEffect } from "react";
import { sierraEvento } from "@/components/sierra-tracking";
import { BotonDestino } from "./BotonDestino";
import { ENVIADA } from "./contenido";
import { useAplicacion } from "./useAplicacion";

const ORIGEN = "aplicacion-enviada";
/** Going to WhatsApp cancels whatever the pixel has not sent: it leaves a moment after the pixel loads, or at the limit. */
const PAUSA_MS = 700;
const LIMITE_MS = 2800;

/** The link already opened by itself: coming back to this page does not open WhatsApp again. */
let abierto = "";

/** On /aplicar/enviada: opens WhatsApp by itself with the message ready. The button stays in case it did not open. */
export function DestinoAplicacion() {
  const aplicacion = useAplicacion();
  // Who books a call has no business here (only by opening this page by hand).
  const porWhatsapp = aplicacion?.destino === "whatsapp";
  const link = aplicacion?.link ?? "";
  const abrir = Boolean(aplicacion?.recien && link);

  useEffect(() => {
    if (!abrir || abierto === link) return;
    let espera = 0;
    const ir = () => {
      abierto = link;
      sierraEvento("whatsapp_click", ORIGEN);
      window.location.assign(link);
    };
    const limite = Date.now() + LIMITE_MS;
    const revisar = () => {
      if (window.fbq?.callMethod) espera = window.setTimeout(ir, PAUSA_MS);
      else if (Date.now() >= limite) ir();
      else espera = window.setTimeout(revisar, 150);
    };
    revisar();
    return () => window.clearTimeout(espera);
  }, [abrir, link]);

  // While it reads the cookie: similar height, so the page barely moves.
  if (aplicacion === undefined) return <div aria-hidden className="h-52 w-full" />;

  return (
    <div className="flex w-full flex-col items-center">
      <p className="mt-4 max-w-[32rem] text-[17px] leading-relaxed text-texto">{porWhatsapp ? ENVIADA.texto : ENVIADA.sinDatos}</p>
      {porWhatsapp && (
        <div className="mt-8 flex w-full justify-center">
          <BotonDestino destino="whatsapp" link={link} boton={ENVIADA.boton} bajada={ENVIADA.bajada} origen={ORIGEN} />
        </div>
      )}
    </div>
  );
}
