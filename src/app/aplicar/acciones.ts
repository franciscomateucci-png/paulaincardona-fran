"use server";

import { after } from "next/server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { datosDeAtribucion } from "@/lib/ingesta";
import { enviarRegistroAMeta } from "@/lib/meta-capi";
import { sumarAlGrupo } from "@/lib/mailerlite";
import { crearToken } from "@/lib/roadmap-token";
import { atribucionDe, registrarLead } from "@/lib/sierra";
import { buscarPais } from "@/components/registro-webinar/paises";
import { PREGUNTAS, calificar, respuestasLegibles } from "@/components/aplicar/preguntas";
import { DESTINO, linkDestino } from "@/components/aplicar/contenido";
import { COOKIE_APLICACION, type DatosCookieAplicacion } from "@/components/aplicar/cookie";

export type EstadoAplicacion = {
  error: string;
  /** Changes on every rejected submit, so the form can refill the fields React resets. */
  intento?: number;
  valores?: { nombre: string; email: string; pais: string; whatsapp: string };
};

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ESPERA_WEBHOOK_MS = 8000;
const SITIO = "https://masterclass.paulaincardona.com";

/**
 * Application form: validates, scores on the server (never trusts the browser) and sends the lead
 * with its qualification to the team. Then the person goes to /aplicar/enviada, which shows her next
 * step according to her answers: WhatsApp, the calendar or the recorded course.
 *
 * Env vars (Vercel, all optional: without them that step is skipped and logged):
 *   APLICACION_WEBHOOK_URL           where the full application goes (e.g. a GoHighLevel inbound webhook)
 *   MAILERLITE_GROUP_ID_APLICACION   MailerLite group for applicants: its automation emails the roadmap
 *   ROADMAP_SECRET                   encrypts the personal roadmap link (see lib/roadmap-token.ts)
 */
export async function enviarAplicacion(_anterior: EstadoAplicacion, datos: FormData): Promise<EstadoAplicacion> {
  const valores = {
    nombre: String(datos.get("nombre") ?? "").trim().slice(0, 100),
    email: String(datos.get("email") ?? "").trim().toLowerCase().slice(0, 200),
    pais: String(datos.get("pais") ?? "").slice(0, 10),
    whatsapp: String(datos.get("whatsapp") ?? "").trim().slice(0, 40),
  };
  const soloNumeros = valores.whatsapp.replace(/\D/g, "");

  if (valores.nombre.length < 2) return { error: "Escribí tu nombre.", valores, intento: Date.now() };
  if (!EMAIL_VALIDO.test(valores.email)) return { error: "Revisá tu email.", valores, intento: Date.now() };
  if (soloNumeros.length < 6) return { error: "Revisá tu número de WhatsApp.", valores, intento: Date.now() };

  const respuestas = Object.fromEntries(PREGUNTAS.map((p) => [p.id, String(datos.get(`r_${p.id}`) ?? "")]));
  const calificacion = calificar(respuestas);
  if (!calificacion) {
    return { error: "Falta responder alguna pregunta. Volvé atrás y completala.", valores, intento: Date.now() };
  }

  const pais = buscarPais(valores.pais);
  const contacto = {
    nombre: valores.nombre,
    email: valores.email,
    telefono: pais ? `${pais.prefijo}${soloNumeros}` : `+${soloNumeros}`,
    pais: pais?.nombre,
  };

  const eventId = crypto.randomUUID();
  // Short code the person sends in the WhatsApp message: ties the chat to this application.
  const codigo = eventId.replace(/-/g, "").slice(0, 6).toUpperCase();
  const occurredAt = new Date();
  const landingUrl = String(datos.get("landing_url") ?? "").slice(0, 2000) || undefined;
  const atribucion = await datosDeAtribucion();
  const atribucionSierra = atribucionDe(datos);

  const cabeceras = await headers();
  const token = crearToken({
    nombre: contacto.nombre,
    perfil: calificacion.perfil,
    camino: calificacion.camino,
    codigo,
    masterclass: respuestas.masterclass,
    decision: respuestas.decision,
  });
  const sitio = process.env.VERCEL_ENV === "production" ? SITIO : `http://${cabeceras.get("host")}`;
  const destino = DESTINO[calificacion.camino];

  const aplicacion = {
    codigo,
    fecha: occurredAt.toISOString(),
    ...contacto,
    ...calificacion,
    destino,
    // The team pastes this link in the WhatsApp chat.
    roadmap_url: token ? `${sitio}/r/${token}` : undefined,
    respuestas: respuestasLegibles(respuestas),
    respuestas_ids: respuestas,
    landing_url: landingUrl,
    utm: atribucionSierra.utm,
    utm_primera: atribucion.utm_first,
    fbclid: atribucion.fbclid,
  };

  const cookie: DatosCookieAplicacion = { e: eventId, d: destino, w: linkDestino(destino, contacto.nombre, codigo) };
  // base64url: only cookie-safe characters, whatever the link carries.
  const valorCookie = Buffer.from(JSON.stringify(cookie)).toString("base64url");
  (await cookies()).set(COOKIE_APLICACION, valorCookie, { maxAge: 600, path: "/", sameSite: "lax" });

  // Everything below runs after answering: a slow or failing service never blocks the applicant.
  after(async () => {
    const enviada = await enviarAWebhook(aplicacion);
    // The webhook is the only place that gets the score: if it fails, the full application stays in
    // the Vercel logs to load it by hand.
    if (!enviada) console.error(`APLICACION_FALLBACK ${JSON.stringify(aplicacion)}`);
    const mailerlite = await sumarAlGrupo(contacto, process.env.MAILERLITE_GROUP_ID_APLICACION, {
      // The email builds its link with this field: https://…/r/{$roadmap}
      ...(token ? { roadmap: token } : {}),
      perfil: calificacion.perfil,
      camino: calificacion.camino,
      temperatura: calificacion.temperatura,
    });
    if (!mailerlite.ok) console.warn(`APLICACION_SIN_MAILERLITE ${codigo} ${mailerlite.motivo}`);
  });
  after(() =>
    registrarLead({ id: eventId, email: contacto.email, name: contacto.nombre, phone: contacto.telefono, ...atribucionSierra }),
  );

  after(() =>
    enviarRegistroAMeta({
      eventId,
      eventName: "Lead",
      occurredAt,
      email: contacto.email,
      landingUrl,
      ip: cabeceras.get("x-forwarded-for")?.split(",")[0]?.trim() || undefined,
      userAgent: cabeceras.get("user-agent") ?? undefined,
      fbp: atribucion.fbp,
      fbc: atribucion.fbc,
    }),
  );

  redirect("/aplicar/enviada");
}

/** Posts the application to APLICACION_WEBHOOK_URL. Never throws; true if it was accepted. */
async function enviarAWebhook(aplicacion: Record<string, unknown>): Promise<boolean> {
  const url = process.env.APLICACION_WEBHOOK_URL;
  if (!url) {
    console.warn("APLICACION_SIN_WEBHOOK: falta APLICACION_WEBHOOK_URL");
    return false;
  }
  try {
    const respuesta = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(aplicacion),
      signal: AbortSignal.timeout(ESPERA_WEBHOOK_MS),
    });
    if (!respuesta.ok) console.error(`APLICACION_WEBHOOK_FALLO ${respuesta.status} ${aplicacion.codigo}`);
    return respuesta.ok;
  } catch (error) {
    console.error(`APLICACION_WEBHOOK_ERROR ${aplicacion.codigo} ${error instanceof Error ? error.message : String(error)}`);
    return false;
  }
}
