// Nombres compartidos entre el navegador (RastreoUtm, RegistroCompletado) y el servidor (acciones, lib/ingesta).
// Viven en un módulo común porque el servidor no puede leer valores de un archivo "use client".

/** UTM keys we keep, without the `utm_` prefix (that is how the ingest webhook expects them). */
export const CLAVES_UTM = ["source", "medium", "campaign", "content", "term"] as const;

export const COOKIE_UTM_PRIMERA = "utm_first";
export const COOKIE_UTM_ULTIMA = "utm_last";
export const COOKIE_FBCLID = "fbclid";

/** Meta (Facebook) Pixel of the campaign. It is public: it ships in the page for everyone. */
export const META_PIXEL_ID = "1517057680334324";

/** Short-lived cookie the sign-up action leaves with the event id (shared with the ingest webhook). */
export const COOKIE_EVENTO_REGISTRO = "registro_evento";
