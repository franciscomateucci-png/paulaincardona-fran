@AGENTS.md

# Landings

- Cada landing vive en su propia carpeta: `src/app/<landing>/` (página), `src/components/<landing>/` (bloques) y `public/<landing>/` (fotos y videos).
- `registro-webinar`: landing de registro al webinar de Paula Incardona.
- `agenda` + `agenda-confirmada`: agenda post-webinar (calendario de GHL) y su confirmación. Bloques en `src/components/agenda/`; reusan `ui.tsx`, `fotos.ts` y `Pie` de `registro-webinar`.
- `aplicar` + `aplicar/enviada`: página de venta post-masterclass; su objetivo es el formulario que califica al lead. 10 preguntas (opciones y abiertas). Según la inversión, al terminar va a WhatsApp (menos de USD 500; ahí el equipo le manda el Loom) o a la agenda (500 o más). Preguntas, puntaje y caminos en `src/components/aplicar/preguntas.ts`; textos, destinos y números de WhatsApp en `contenido.ts`. La calificación sale por `APLICACION_WEBHOOK_URL` (campos para GHL: `docs/ghl-aplicacion.md`); las respuestas se guardan en el Blob privado `paula-roadmaps` (`src/lib/aplicaciones.ts`) para citarlas en el roadmap.
- `roadmap` + `r/[token]`: mini app con el roadmap personal que se regala en `aplicar`. Contenido en `src/components/roadmap/perfiles.ts` (3 áreas × 3 niveles: hacer, sentir, ser; sus ids son los de `preguntas.ts`). Cita lo que la persona escribió y usa su nombre; sin IA. Se guarda como PDF A4 con el mismo diseño (`src/app/roadmap/imprimir.css`). Mail y configuración: `docs/mailerlite-roadmap.md`.
