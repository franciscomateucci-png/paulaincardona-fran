import type { ReactNode } from "react";
import { Archivo, Cormorant_Garamond, Inter, Mrs_Saint_Delafield, Pinyon_Script } from "next/font/google";
import { MetaPixel } from "@/components/registro-webinar/MetaPixel";

// Same fonts as the registration landing, so both pages read as one brand.
const titulos = Archivo({ subsets: ["latin"], variable: "--font-titulos" });
const cuerpo = Inter({ subsets: ["latin"], variable: "--font-cuerpo" });
const mano = Mrs_Saint_Delafield({ subsets: ["latin"], variable: "--font-mano", weight: "400" });
const firma = Pinyon_Script({ subsets: ["latin"], variable: "--font-pinyon", weight: "400" });
const serif = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-serif", weight: ["500", "600"], style: "italic" });

/** Page shell for /agenda and /agenda-confirmada: fonts, paper background and the Meta Pixel. */
export function MarcoAgenda({ children, pixel = true }: { children: ReactNode; /** Off on internal pages. */ pixel?: boolean }) {
  return (
    <div
      className={`${titulos.variable} ${cuerpo.variable} ${mano.variable} ${firma.variable} ${serif.variable} min-h-screen overflow-x-clip bg-crema grano font-sans text-tinta`}
    >
      {pixel && <MetaPixel />}
      {children}
    </div>
  );
}

/** Burgundy strip at the top of the page. */
export function Franja({ children }: { children: ReactNode }) {
  return (
    <div className="bg-acento px-4 py-2.5 text-center text-[11px] font-semibold uppercase tracking-[0.06em] text-white sm:text-[13px]">
      {children}
    </div>
  );
}
