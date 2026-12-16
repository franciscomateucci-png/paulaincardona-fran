"use client";

import { useEffect } from "react";

const CLAVE = "agenda-schedule-enviado";

/**
 * On /agenda-confirmada: fires the Meta Pixel Schedule event once per browser session,
 * so reloading the page does not count the booking twice.
 */
export function AgendaRegistrada() {
  useEffect(() => {
    if (sessionStorage.getItem(CLAVE)) return;

    // The pixel base code may still be loading: wait for it a few seconds at most.
    let intentos = 0;
    let espera = 0;
    const disparar = () => {
      if (window.fbq) {
        window.fbq("track", "Schedule");
        sessionStorage.setItem(CLAVE, "1");
        return;
      }
      if (++intentos < 40) espera = window.setTimeout(disparar, 250);
    };
    disparar();
    return () => window.clearTimeout(espera);
  }, []);

  return null;
}
