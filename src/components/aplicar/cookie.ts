/**
 * Short-lived cookie the server action leaves for /aplicar/enviada: the Meta event id (to deduplicate
 * the pixel Lead against the server one) and the ready-made WhatsApp link. Not httpOnly on purpose:
 * the thank-you page reads it in the browser.
 */
export const COOKIE_APLICACION = "aplicacion";

export type DatosCookieAplicacion = { e: string; w: string };
