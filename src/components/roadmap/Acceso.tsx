import Link from "next/link";
import { FOTOS } from "@/components/registro-webinar/fotos";
import { Antetitulo, Destellos, Estrella, Logo, Polaroid } from "@/components/registro-webinar/ui";
import { FormularioAcceso } from "./FormularioAcceso";
import { ACCESO } from "./contenido";

// The door of the mini app: asks for the email and sends the personal link again.
export function Acceso() {
  return (
    <main className="relative mx-auto flex min-h-screen max-w-[34rem] flex-col items-center justify-center px-5 py-12 text-center">
      <Destellos className="right-0 top-16 hidden scale-75 sm:block" />
      <Logo />
      <Polaroid foto={FOTOS.cafe} sizes="144px" className="relative mt-9 w-32 rotate-3 sm:w-36" cargarYa />
      <div className="mt-7 flex items-center gap-3">
        <Estrella /> <Antetitulo>{ACCESO.antetitulo}</Antetitulo> <Estrella />
      </div>
      <h1 className="mt-3 text-balance font-display text-[2.1rem] font-black leading-[1.05] tracking-[-0.02em] sm:text-5xl">
        {ACCESO.titulo}
      </h1>
      <p className="mt-4 leading-relaxed text-texto">{ACCESO.texto}</p>
      <FormularioAcceso />
      <p className="mt-7 text-sm text-gris">
        {ACCESO.sinRoadmap}{" "}
        <Link href="/aplicar" className="font-semibold text-acento underline underline-offset-4">
          {ACCESO.aplicar}
        </Link>
      </p>
    </main>
  );
}
