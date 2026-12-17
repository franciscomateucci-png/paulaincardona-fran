import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { COOKIE_ROADMAP, leerToken } from "@/lib/roadmap-token";

const SEIS_MESES = 60 * 60 * 24 * 180;

/**
 * Personal link from the email or WhatsApp: keeps the token in a cookie and goes to /roadmap.
 * This way the token never stays in the address bar, nor in the URLs that analytics and pixels record.
 */
export async function GET(_peticion: NextRequest, contexto: RouteContext<"/r/[token]">) {
  const { token } = await contexto.params;
  if (leerToken(token)) {
    (await cookies()).set(COOKIE_ROADMAP, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SEIS_MESES,
    });
  }
  redirect("/roadmap");
}
