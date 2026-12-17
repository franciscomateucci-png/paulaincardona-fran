import "server-only";

import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import type { Camino } from "@/components/aplicar/preguntas";

/**
 * Personal roadmap link (/r/<token>). The token carries everything the roadmap needs, so there is no
 * database. It is encrypted, not just signed: it includes the internal sales path («camino»), which
 * the person must never be able to read.
 *
 * Env var (Vercel): ROADMAP_SECRET, any long random text. Changing it breaks every link already sent.
 */

export type DatosRoadmap = {
  nombre: string;
  perfil: string;
  camino: Camino;
  codigo: string;
  /** Answer ids used for small personal touches in the text («completa», «enero»…). */
  masterclass?: string;
  decision?: string;
};

const CAMINOS: readonly Camino[] = ["curso", "whatsapp", "llamada", "alto-ticket"];

export const COOKIE_ROADMAP = "roadmap";

const ALGORITMO = "aes-256-gcm";
const LARGO_IV = 12;
const LARGO_SELLO = 16;

function clave(): Buffer | null {
  const secreto = process.env.ROADMAP_SECRET;
  return secreto ? createHash("sha256").update(secreto).digest() : null;
}

/** Null when ROADMAP_SECRET is missing. */
export function crearToken(datos: DatosRoadmap): string | null {
  const k = clave();
  if (!k) {
    console.error("ROADMAP_SIN_CONFIGURAR: falta ROADMAP_SECRET, no se generó el link");
    return null;
  }
  const iv = randomBytes(LARGO_IV);
  const cifrador = createCipheriv(ALGORITMO, k, iv);
  const compacto = JSON.stringify([datos.nombre, datos.perfil, datos.camino, datos.codigo, datos.masterclass, datos.decision]);
  const texto = Buffer.concat([cifrador.update(compacto, "utf8"), cifrador.final()]);
  return Buffer.concat([iv, cifrador.getAuthTag(), texto]).toString("base64url");
}

/** Null when the token is missing, altered or made with another secret. */
export function leerToken(token: string | undefined): DatosRoadmap | null {
  const k = clave();
  if (!k || !token) return null;
  try {
    const bytes = Buffer.from(token, "base64url");
    const descifrador = createDecipheriv(ALGORITMO, k, bytes.subarray(0, LARGO_IV), { authTagLength: LARGO_SELLO });
    descifrador.setAuthTag(bytes.subarray(LARGO_IV, LARGO_IV + LARGO_SELLO));
    const texto = Buffer.concat([descifrador.update(bytes.subarray(LARGO_IV + LARGO_SELLO)), descifrador.final()]);
    const [nombre, perfil, camino, codigo, masterclass, decision] = JSON.parse(texto.toString("utf8")) as [
      string,
      string,
      string,
      string,
      string | undefined,
      string | undefined,
    ];
    // Links made before the paths changed carry an old one: they fall back to WhatsApp.
    const vigente = CAMINOS.find((c) => c === camino) ?? "whatsapp";
    return { nombre, perfil, camino: vigente, codigo, masterclass, decision };
  } catch {
    return null;
  }
}
