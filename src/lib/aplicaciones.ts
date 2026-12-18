import "server-only";

import { get, put } from "@vercel/blob";

/**
 * The answers of each application, so the roadmap can quote them. They live in the private Blob
 * store «paula-roadmaps» (one JSON per application), never in the link: the open answers are too
 * long for the MailerLite field that carries it.
 *
 * Credentials: on Vercel the connected store works by itself (OIDC + BLOB_STORE_ID). Locally,
 * without them, nothing is saved and the roadmap shows without quotes.
 */

export type RespuestasGuardadas = Record<string, string>;

const CARPETA = "aplicaciones";
const ESPERA_MS = 5000;

function hayCredenciales() {
  return Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);
}

function ruta(codigo: string, clave: string) {
  return `${CARPETA}/${codigo}-${clave}.json`;
}

/** A random key: the file name cannot be guessed from the short code the person sees. */
export function nuevaClave() {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 16);
}

export function claveValida(clave: unknown): clave is string {
  return typeof clave === "string" && /^[a-f0-9]{16}$/.test(clave);
}

/** Saves the answers. Never throws; true if they were saved. */
export async function guardarRespuestas(codigo: string, clave: string, respuestas: RespuestasGuardadas): Promise<boolean> {
  if (!hayCredenciales()) {
    console.warn(`APLICACION_SIN_ALMACEN ${codigo}: faltan las credenciales del Blob`);
    return false;
  }
  try {
    await put(ruta(codigo, clave), JSON.stringify(respuestas), {
      access: "private",
      contentType: "application/json",
      abortSignal: AbortSignal.timeout(ESPERA_MS),
    });
    return true;
  } catch (error) {
    console.error(`APLICACION_ALMACEN_ERROR ${codigo} ${error instanceof Error ? error.message : String(error)}`);
    return false;
  }
}

/** Reads the answers back. Null when they are missing or the store fails: the roadmap still shows. */
export async function leerRespuestas(codigo: string, clave: string): Promise<RespuestasGuardadas | null> {
  if (!hayCredenciales()) return null;
  try {
    const archivo = await get(ruta(codigo, clave), { access: "private", abortSignal: AbortSignal.timeout(ESPERA_MS) });
    if (!archivo || archivo.statusCode !== 200) return null;
    const datos: unknown = await new Response(archivo.stream).json();
    if (!datos || typeof datos !== "object") return null;
    return Object.fromEntries(Object.entries(datos).filter((par): par is [string, string] => typeof par[1] === "string"));
  } catch (error) {
    console.error(`ROADMAP_ALMACEN_ERROR ${codigo} ${error instanceof Error ? error.message : String(error)}`);
    return null;
  }
}
