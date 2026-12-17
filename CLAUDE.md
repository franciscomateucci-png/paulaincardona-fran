@AGENTS.md

# Landings

- Cada landing vive en su propia carpeta: `src/app/<landing>/` (página), `src/components/<landing>/` (bloques) y `public/<landing>/` (fotos y videos).
- `registro-webinar`: landing de registro al webinar de Paula Incardona.
- `agenda` + `agenda-confirmada`: agenda post-webinar (calendario de GHL) y su confirmación. Bloques en `src/components/agenda/`; reusan `ui.tsx`, `fotos.ts` y `Pie` de `registro-webinar`.
- `aplicar` + `aplicar/enviada`: página de venta post-masterclass; su objetivo es el formulario que califica al lead y lo manda a WhatsApp. Preguntas y puntaje en `src/components/aplicar/preguntas.ts`; textos y números de WhatsApp en `contenido.ts`. La calificación sale por `APLICACION_WEBHOOK_URL`.
- `roadmap` + `r/[token]`: mini app con el roadmap personal que se regala en `aplicar`. Contenido en `src/components/roadmap/perfiles.ts` (3 áreas × 3 momentos; sus ids son los de `preguntas.ts`). Mail y configuración: `docs/mailerlite-roadmap.md`.
