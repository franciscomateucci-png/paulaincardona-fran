"use server";

import { after } from "next/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { reenviarRoadmap } from "@/lib/mailerlite";
import { COOKIE_ROADMAP } from "@/lib/roadmap-token";

export type EstadoAcceso = { error?: string; enviado?: boolean; email?: string };

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Emails the personal link again. The answer is always the same, whether the email applied or not. */
export async function pedirLink(_anterior: EstadoAcceso, datos: FormData): Promise<EstadoAcceso> {
  const email = String(datos.get("email") ?? "").trim().toLowerCase().slice(0, 200);
  if (!EMAIL_VALIDO.test(email)) return { error: "Revisá tu email.", email };
  // After answering, so the response time does not reveal whether the email exists either.
  after(() => reenviarRoadmap(email));
  return { enviado: true };
}

/** «No soy …»: forgets the roadmap on this device. */
export async function salir() {
  (await cookies()).delete(COOKIE_ROADMAP);
  redirect("/roadmap");
}
