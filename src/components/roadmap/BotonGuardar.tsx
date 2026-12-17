"use client";

import { Download } from "lucide-react";
import { PAGINA } from "./contenido";

/**
 * Opens the browser's print dialog, where the roadmap is saved as a PDF: one A4 sheet per section,
 * with the same design (see src/app/roadmap/imprimir.css). The browser names the file after the page title.
 */
export function BotonGuardar({ nombre }: { nombre: string }) {
  function guardar() {
    const titulo = document.title;
    document.title = `Roadmap 2027 - ${nombre}`;
    window.addEventListener("afterprint", () => (document.title = titulo), { once: true });
    window.print();
  }

  return (
    <div className="print:hidden">
      <button
        type="button"
        onClick={guardar}
        className="inline-flex items-center gap-2 rounded-[10px] border border-tinta bg-papel px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-tinta transition hover:bg-white"
      >
        <Download aria-hidden className="h-4 w-4" strokeWidth={2} />
        {PAGINA.guardar}
      </button>
      <p className="mt-2 text-xs text-gris">{PAGINA.guardarAyuda}</p>
    </div>
  );
}
