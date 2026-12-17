"use client";

import { useEffect, useState } from "react";
import { BotonDestino } from "./BotonDestino";
import { OfertaCurso } from "./OfertaCurso";
import { COOKIE_APLICACION, type DatosCookieAplicacion, type Destino } from "./cookie";
import { ENVIADA } from "./contenido";

type Paso = { destino: Destino; link: string };

const CLAVE_PASO = "aplicacion-paso";

function esDestino(valor: unknown): valor is Destino {
  return typeof valor === "string" && Object.hasOwn(ENVIADA.destinos, valor);
}

function leerCookie(): DatosCookieAplicacion | null {
  const fila = document.cookie.split("; ").find((c) => c.startsWith(`${COOKIE_APLICACION}=`));
  if (!fila) return null;
  try {
    const base64 = fila.slice(COOKIE_APLICACION.length + 1).replace(/-/g, "+").replace(/_/g, "/");
    const datos = JSON.parse(atob(base64)) as Partial<DatosCookieAplicacion>;
    return esDestino(datos.d) ? { e: String(datos.e ?? ""), d: datos.d, w: String(datos.w ?? "") } : null;
  } catch {
    return null;
  }
}

function leerGuardado(): Paso | null {
  try {
    const paso = JSON.parse(sessionStorage.getItem(CLAVE_PASO) ?? "null") as Partial<Paso> | null;
    return esDestino(paso?.destino) ? { destino: paso.destino, link: String(paso.link ?? "") } : null;
  } catch {
    return null;
  }
}

/**
 * On /aplicar/enviada: fires the pixel Lead once (same event id as the server event, so Meta
 * deduplicates) and shows the next step this person got: WhatsApp, the calendar or the course. It is
 * kept in sessionStorage, so a reload still shows it after the cookie is gone.
 */
export function DestinoAplicacion() {
  const [paso, setPaso] = useState<Paso | null>(null);

  useEffect(() => {
    const datos = leerCookie();
    document.cookie = `${COOKIE_APLICACION}=; Max-Age=0; Path=/`;
    // Without any data (the page opened by hand) it offers WhatsApp, the general way in.
    const actual: Paso = datos ? { destino: datos.d, link: datos.w } : (leerGuardado() ?? { destino: "whatsapp", link: "" });
    if (datos) {
      try {
        sessionStorage.setItem(CLAVE_PASO, JSON.stringify(actual));
      } catch {
        /* blocked storage: only a reload loses the step */
      }
    }
    // Reading the browser's cookie and storage can only happen after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPaso(actual);

    if (!datos?.e) return;
    let intentos = 0;
    let espera = 0;
    const disparar = () => {
      if (window.fbq) {
        window.fbq("track", "Lead", {}, { eventID: datos.e });
        return;
      }
      if (++intentos < 40) espera = window.setTimeout(disparar, 250);
    };
    disparar();
    return () => window.clearTimeout(espera);
  }, []);

  // While it reads the cookie: similar height, so the page barely moves.
  if (!paso) return <div aria-hidden className="h-52 w-full" />;

  const { texto, boton, bajada } = ENVIADA.destinos[paso.destino];
  return (
    <div className="flex w-full flex-col items-center">
      <p className="mt-4 max-w-[32rem] text-[17px] leading-relaxed text-texto">{texto}</p>
      {paso.destino === "curso" && <OfertaCurso className="mt-8" />}
      <div className="mt-8 flex w-full justify-center">
        <BotonDestino destino={paso.destino} link={paso.link} boton={boton} bajada={bajada} origen="aplicacion-enviada" />
      </div>
    </div>
  );
}
