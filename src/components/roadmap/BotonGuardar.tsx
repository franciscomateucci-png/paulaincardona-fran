"use client";

import { Download } from "lucide-react";
import { PAGINA } from "./contenido";

/** Opens the browser's print dialog, where the roadmap can be saved as a PDF. */
export function BotonGuardar() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-[10px] border border-tinta px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] transition hover:bg-papel"
    >
      <Download aria-hidden className="h-4 w-4" strokeWidth={2} />
      {PAGINA.guardar}
    </button>
  );
}
