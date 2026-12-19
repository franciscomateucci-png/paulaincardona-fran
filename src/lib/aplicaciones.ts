import "server-only";

import { BlobPreconditionFailedError, get, put } from "@vercel/blob";

/**
 * The answers of each application, so the roadmap can quote them, and what the person writes in the
 * daily practice, so it shows on any device. They live in the private Blob store «paula-roadmaps»
 * (one JSON each per application), never in the link: they are too long for the MailerLite field
 * that carries it.
 *
 * Credentials: on Vercel the connected store works by itself (OIDC + BLOB_STORE_ID). Locally,
 * without them, nothing is saved and the roadmap shows without quotes.
 */

export type RespuestasGuardadas = Record<string, string>;
/** What she wrote in the daily practice: «momento-día» → text. */
export type Diario = Record<string, string>;

type Carpeta = "aplicaciones" | "diarios";
const ESPERA_MS = 5000;

function hayCredenciales() {
  return Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);
}

function ruta(carpeta: Carpeta, codigo: string, clave: string) {
  return `${carpeta}/${codigo}-${clave}.json`;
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
    await put(ruta("aplicaciones", codigo, clave), JSON.stringify(respuestas), {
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

/**
 * Adds changes to the diary (an empty text deletes that note). If the previous diary cannot be read
 * nothing is written, and it is only replaced if it is still the one that was read: neither a failure
 * nor another device writing at the same time erases what was there. Never throws; true if it was saved.
 */
export async function guardarEnDiario(codigo: string, clave: string, cambios: Diario, reintento = false): Promise<boolean> {
  const anterior = await leer("diarios", codigo, clave);
  if (!anterior) return false;
  const diario = Object.fromEntries(Object.entries({ ...anterior.datos, ...cambios }).filter(([, texto]) => texto));
  try {
    await put(ruta("diarios", codigo, clave), JSON.stringify(diario), {
      access: "private",
      contentType: "application/json",
      // Without an etag there was no diary: the write fails if one appeared in the meantime.
      ...(anterior.etag ? { ifMatch: anterior.etag } : { allowOverwrite: false }),
      abortSignal: AbortSignal.timeout(ESPERA_MS),
    });
    return true;
  } catch (error) {
    // Another device saved first: once more, on top of what it wrote.
    if (!reintento && (error instanceof BlobPreconditionFailedError || !anterior.etag)) return guardarEnDiario(codigo, clave, cambios, true);
    console.error(`DIARIO_ALMACEN_ERROR ${codigo} ${error instanceof Error ? error.message : String(error)}`);
    return false;
  }
}

/** Reads the answers back. Null when the store fails: the roadmap still shows. */
export async function leerRespuestas(codigo: string, clave: string): Promise<RespuestasGuardadas | null> {
  return (await leer("aplicaciones", codigo, clave))?.datos ?? null;
}

/** Reads the diary: empty when there is nothing written yet, null when the store fails. */
export async function leerDiario(codigo: string, clave: string): Promise<Diario | null> {
  return (await leer("diarios", codigo, clave))?.datos ?? null;
}

/** No data and no etag when the file does not exist; null when there is no store or it fails. */
async function leer(carpeta: Carpeta, codigo: string, clave: string): Promise<{ datos: Record<string, string>; etag?: string } | null> {
  if (!hayCredenciales()) return null;
  try {
    // The diary is rewritten all the time: the cached copy would bring back an old one.
    const archivo = await get(ruta(carpeta, codigo, clave), {
      access: "private",
      useCache: carpeta !== "diarios",
      abortSignal: AbortSignal.timeout(ESPERA_MS),
    });
    if (!archivo) return { datos: {} };
    if (archivo.statusCode !== 200) return null;
    const datos: unknown = await new Response(archivo.stream).json();
    if (!datos || typeof datos !== "object") return null;
    const textos = Object.fromEntries(Object.entries(datos).filter((par): par is [string, string] => typeof par[1] === "string"));
    return { datos: textos, etag: archivo.blob.etag };
  } catch (error) {
    console.error(`ROADMAP_ALMACEN_ERROR ${carpeta} ${codigo} ${error instanceof Error ? error.message : String(error)}`);
    return null;
  }
}
