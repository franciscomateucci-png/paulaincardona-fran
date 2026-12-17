"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { IconoWhatsApp } from "@/components/registro-webinar/IconoWhatsApp";
import { COOKIE_APLICACION, type DatosCookieAplicacion } from "./cookie";
import { ENVIADA } from "./contenido";

function leerCookie(): DatosCookieAplicacion | null {
  const fila = document.cookie.split("; ").find((c) => c.startsWith(`${COOKIE_APLICACION}=`));
  if (!fila) return null;
  try {
    const base64 = fila.slice(COOKIE_APLICACION.length + 1).replace(/-/g, "+").replace(/_/g, "/");
    const datos = JSON.parse(atob(base64)) as Partial<DatosCookieAplicacion>;
    return { e: String(datos.e ?? ""), w: String(datos.w ?? "") };
  } catch {
    return null;
  }
}

const CLAVE_LINK = "aplicacion-whatsapp";

/**
 * On /aplicar/enviada: fires the pixel Lead once (same event id as the server event, so Meta
 * deduplicates) and shows the WhatsApp button with the message ready. The link is kept in
 * sessionStorage, so a reload still shows it after the cookie is gone.
 */
export function BotonWhatsappAplicacion() {
  const [link, setLink] = useState<string | null>(null);

  useEffect(() => {
    const datos = leerCookie();
    document.cookie = `${COOKIE_APLICACION}=; Max-Age=0; Path=/`;
    if (datos?.w) sessionStorage.setItem(CLAVE_LINK, datos.w);
    // Reading the browser's cookie and storage can only happen after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLink(datos?.w || sessionStorage.getItem(CLAVE_LINK) || "");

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

  // While it reads the cookie: same size as the button, so nothing jumps.
  if (link === null) return <div aria-hidden className="mt-8 h-[4.5rem] w-full max-w-[26rem]" />;

  if (!link) {
    return (
      <p className="mt-8 rounded-[10px] border-2 border-dashed border-amber-500 bg-amber-200/70 px-6 py-4 text-sm font-semibold">
        {ENVIADA.sinWhatsapp}
      </p>
    );
  }

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      data-sierra="whatsapp"
      data-sierra-target="aplicacion-roadmap"
      className="halo group relative mt-8 flex w-full max-w-[26rem] items-center gap-4 overflow-hidden rounded-full bg-gradient-to-r from-[#1c8448] to-[#25a55f] py-3 pl-3 pr-6 text-left text-white shadow-[0_10px_24px_rgb(31_143_78/0.35)] transition hover:-translate-y-0.5 hover:brightness-110"
    >
      <span aria-hidden className="brillo pointer-events-none absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-white/25 blur-[2px]" />
      <span aria-hidden className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#1f8f4e]">
        <IconoWhatsApp className="h-6 w-6" />
      </span>
      <span className="relative flex-1 leading-tight">
        <span className="block text-[14px] font-bold uppercase tracking-[0.02em] sm:text-[15px] sm:tracking-[0.06em]">{ENVIADA.boton}</span>
        <span className="mt-0.5 block text-[13px] text-white/85">{ENVIADA.botonBajada}</span>
      </span>
      <ArrowRight aria-hidden className="empuja relative h-5 w-5 shrink-0 transition group-hover:translate-x-1" strokeWidth={2.2} />
    </a>
  );
}
