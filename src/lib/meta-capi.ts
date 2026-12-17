import "server-only";

import { createHash } from "node:crypto";
import { META_PIXEL_ID } from "@/components/registro-webinar/atribucion";

/**
 * Meta Conversions API: sends the same CompleteRegistration the browser pixel fires, from the
 * server, with the same event_id so Meta deduplicates them. It still counts the sign-up when the
 * browser blocks the pixel (ad blockers, iOS).
 *
 * Env var (Vercel, never in code): META_CAPI_TOKEN, the Conversions API access token.
 * Without it the event is skipped and logged, and the sign-up works the same.
 * Only production sends: previews and `?test=1` visits are skipped so they do not pollute the ads.
 */

const VERSION_API = "v26.0";
const ESPERA_MS = 8000;

const sha256 = (texto: string) => createHash("sha256").update(texto.trim().toLowerCase()).digest("hex");

export type RegistroParaMeta = {
  eventId: string;
  occurredAt: Date;
  email: string;
  landingUrl?: string;
  ip?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
  /** Meta standard event. Defaults to the webinar sign-up. */
  eventName?: "CompleteRegistration" | "Lead";
};

/** Sends the server event. Never throws: a failure is logged and the sign-up is not affected. */
export async function enviarRegistroAMeta(registro: RegistroParaMeta) {
  const token = process.env.META_CAPI_TOKEN;
  if (!token) {
    console.warn("META_CAPI_SIN_CONFIGURAR: falta META_CAPI_TOKEN, no se envió el evento");
    return;
  }

  const esPrueba =
    process.env.VERCEL_ENV !== "production" ||
    URL.parse(registro.landingUrl ?? "")?.searchParams.get("test") === "1";
  if (esPrueba) return;

  // Meta rejects empty strings in user_data, so missing values are left out.
  const userData = Object.fromEntries(
    Object.entries({
      em: [sha256(registro.email)],
      client_ip_address: registro.ip,
      client_user_agent: registro.userAgent,
      fbp: registro.fbp,
      fbc: registro.fbc,
    }).filter(([, valor]) => valor !== undefined && valor !== ""),
  );

  try {
    const respuesta = await fetch(`https://graph.facebook.com/${VERSION_API}/${META_PIXEL_ID}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_token: token,
        data: [
          {
            event_name: registro.eventName ?? "CompleteRegistration",
            event_time: Math.floor(registro.occurredAt.getTime() / 1000),
            event_id: registro.eventId,
            action_source: "website",
            ...(registro.landingUrl ? { event_source_url: registro.landingUrl } : {}),
            user_data: userData,
          },
        ],
      }),
      signal: AbortSignal.timeout(ESPERA_MS),
    });
    if (!respuesta.ok) {
      console.error(`META_CAPI_FALLO ${respuesta.status} ${registro.eventId} ${(await respuesta.text()).slice(0, 300)}`);
    }
  } catch (error) {
    console.error(`META_CAPI_ERROR ${registro.eventId} ${error instanceof Error ? error.message : String(error)}`);
  }
}
