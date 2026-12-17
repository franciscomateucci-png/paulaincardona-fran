/**
 * Short-lived cookie the server action leaves for /aplicar/enviada: the Meta event id (to deduplicate
 * the pixel Lead against the server one), where the person goes next and that link. Not httpOnly on
 * purpose: the thank-you page reads it in the browser. It names a destination, never the internal path.
 */
export const COOKIE_APLICACION = "aplicacion";

export type Destino = "whatsapp" | "agenda" | "curso";

export type DatosCookieAplicacion = { e: string; d: Destino; w: string };
