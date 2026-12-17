@AGENTS.md

# Landings

- Cada landing vive en su propia carpeta: `src/app/<landing>/` (página), `src/components/<landing>/` (bloques) y `public/<landing>/` (fotos y videos).
- `registro-webinar`: landing de registro al webinar de Paula Incardona.
- `agenda` + `agenda-confirmada`: agenda post-webinar (calendario de GHL) y su confirmación. Bloques en `src/components/agenda/`; reusan `ui.tsx`, `fotos.ts` y `Pie` de `registro-webinar`.
- `aplicar` + `aplicar/enviada`: página de venta post-masterclass; su objetivo es el formulario que califica al lead. Según la inversión, al terminar va al curso grabado (Whop), a WhatsApp o a la agenda. Preguntas, puntaje y caminos en `src/components/aplicar/preguntas.ts`; textos, destinos, link de Whop y números de WhatsApp en `contenido.ts`. La calificación sale por `APLICACION_WEBHOOK_URL`.
- `roadmap` + `r/[token]`: mini app con el roadmap personal que se regala en `aplicar`. Contenido en `src/components/roadmap/perfiles.ts` (3 áreas × 3 patrones; sus ids son los de `preguntas.ts`). Se guarda como PDF A4 con el mismo diseño (`src/app/roadmap/imprimir.css`). Mail y configuración: `docs/mailerlite-roadmap.md`.
- `planes`: página interna (sin píxel, no indexada) con los dos planes del roadmap, sin IA y con IA, para que el equipo elija. Textos en `src/components/planes/contenido.ts`; el formulario lo lee de `preguntas.ts`.
