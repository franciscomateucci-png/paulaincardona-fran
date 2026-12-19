"use server";

import { after } from "next/server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { datosDeAtribucion } from "@/lib/ingesta";
import { enviarRegistroAMeta } from "@/lib/meta-capi";
import { sumarAlGrupo } from "@/lib/mailerlite";
import { crearToken } from "@/lib/roadmap-token";
import { atribucionDe, registrarLead } from "@/lib/sierra";
import type { Trato } from "@/lib/trato";
import { buscarPais } from "@/components/registro-webinar/paises";
import { PREGUNTAS, calificar, normalizar, respuestasEnTexto, respuestasLegibles } from "@/components/aplicar/preguntas";
import { guardarRespuestas, nuevaClave } from "@/lib/aplicaciones";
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
 * with its qualification to the team. The answers are saved so the roadmap can quote them. Then the
 * person goes straight to her next step: the calendar, or /aplicar/enviada, which opens WhatsApp.
 *
 * Env vars (Vercel, all optional: without them that step is skipped and logged):
 *   APLICACION_WEBHOOK_URL           where the full application goes (e.g. a GoHighLevel inbound webhook)
 *   MAILERLITE_GROUP_ID_APLICACION   MailerLite group for applicants: its automation emails the roadmap
 *   ROADMAP_SECRET                   encrypts the personal roadmap link (see lib/roadmap-token.ts)
 *   BLOB_STORE_ID                    set by the connected Blob store, where the answers are saved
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

  const respuestas: Record<string, string> = {};
  for (const pregunta of PREGUNTAS) {
    const valor = normalizar(pregunta, String(datos.get(`r_${pregunta.id}`) ?? "").slice(0, 2000));
    if (valor === null) {
      return { error: "Falta responder alguna pregunta. Volvé atrás y completala.", valores, intento: Date.now() };
    }
    respuestas[pregunta.id] = valor;
  }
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
  const clave = nuevaClave();
  const trato: Trato = datos.get("trato") === "m" ? "m" : "f";
  const token = crearToken({ nombre: contacto.nombre, perfil: calificacion.perfil, camino: calificacion.camino, codigo, clave, trato });
  const sitio = process.env.VERCEL_ENV === "production" ? SITIO : `http://${cabeceras.get("host")}`;
  const destino = DESTINO[calificacion.camino];

  const aplicacion = {
    codigo,
    fecha: occurredAt.toISOString(),
    ...contacto,
    ...calificacion,
    destino,
    // How the person asked to be addressed, so the team writes and speaks the same way.
    trato: trato === "m" ? "masculino" : "femenino",
    // Ya invirtió en cursos, terapia o mentorías: le resulta más fácil volver a invertir.
    compradora: /cursos|terapia/.test(respuestas.intentos) ? "si" : "no",
    // The team pastes this link in the WhatsApp chat or opens it before the call.
    roadmap_url: token ? `${sitio}/r/${token}` : undefined,
    // One field per answer, in text, to map each one to a GHL custom field.
    ...respuestasEnTexto(respuestas),
    respuestas: respuestasLegibles(respuestas),
    respuestas_ids: respuestas,
    landing_url: landingUrl,
    utm: atribucionSierra.utm,
    utm_primera: atribucion.utm_first,
    fbclid: atribucion.fbclid,
  };

  const cookie: DatosCookieAplicacion = {
    evento: eventId,
    destino,
    link: destino === "whatsapp" ? linkDestino(destino, contacto.nombre, codigo, "aplicacion") : "",
    nombre: contacto.nombre,
    email: contacto.email,
    codigo,
  };
  // base64url: only cookie-safe characters, whatever the link carries.
  const valorCookie = Buffer.from(JSON.stringify(cookie)).toString("base64url");
  (await cookies()).set(COOKIE_APLICACION, valorCookie, { maxAge: 600, path: "/", sameSite: "lax" });

  // Everything below runs after answering: a slow or failing service never blocks the applicant.
  after(async () => {
    await guardarRespuestas(codigo, clave, respuestas);
    const enviada = await enviarAWebhook(aplicacion);
    // The webhook is the only place that gets the score: if it fails, the application stays in the
    // Vercel logs to load it by hand. Her open answers are left out (they are personal): they stay in
    // the Blob store, under aplicaciones/{codigo}-….
    if (!enviada) {
      const fuera = new Set(["respuestas", "respuestas_ids", ...PREGUNTAS.filter((p) => p.tipo === "abierta").map((p) => p.id)]);
      const registro = Object.fromEntries(Object.entries(aplicacion).filter(([campo]) => !fuera.has(campo)));
      console.error(`APLICACION_FALLBACK ${JSON.stringify(registro)}`);
    }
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

  redirect(destino === "agenda" ? "/agenda" : "/aplicar/enviada");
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
