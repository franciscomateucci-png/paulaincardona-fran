# GHL · Aplicaciones de /aplicar

Qué manda la web a GHL con cada aplicación y qué hay que dejar armado allá.

## Cómo llega

La web manda cada aplicación por `POST` (JSON) al webhook de `APLICACION_WEBHOOK_URL` (variable de Vercel).
Si el webhook falla, la aplicación completa queda en los logs de Vercel con la marca `APLICACION_FALLBACK`.

## Campos

| Campo | Qué es |
|---|---|
| `nombre`, `email`, `telefono`, `pais` | Contacto. El teléfono va con su prefijo (`+54…`). |
| `codigo` | Código corto de la aplicación. La persona lo manda en su WhatsApp. |
| `fecha` | Fecha y hora de la aplicación (ISO). |
| `camino` | `whatsapp` (menos de USD 500), `llamada` (500 a 2.000) o `alto-ticket` (más de 2.000). |
| `destino` | Qué vio al terminar: `whatsapp` o `agenda`. |
| `temperatura` | `caliente`, `tibia` o `fria`, según el puntaje. |
| `puntos`, `maximo` | Puntaje (de 8). Suman `intentos`, `sigue` e `inversion`. |
| `perfil` | Su roadmap: «área-nivel», por ejemplo `amor-sentir`. |
| `compradora` | `si` si ya pagó cursos, programas, terapia o mentorías. |
| `roadmap_url` | Link a su roadmap personal, para abrirlo antes de la llamada o pegarlo en el chat. |
| `nivel`, `area`, `deseo`, `dolor`, `bloqueos`, `intentos`, `falta`, `diciembre`, `sigue`, `inversion` | Cada respuesta, en texto (las de varias opciones, separadas por comas). |
| `respuestas` | Lista de pregunta y respuesta, en orden. |
| `respuestas_ids` | Las mismas respuestas, con los ids internos. |
| `utm`, `utm_primera`, `fbclid`, `landing_url` | De dónde vino. |

## Lo que hay que armar en GHL

1. **Mandar una aplicación de prueba** desde `/aplicar` para que GHL vea los campos nuevos.
2. **Mapear los campos** a custom fields del contacto: las 10 respuestas, `compradora`, `camino`,
   `temperatura`, `perfil` y `roadmap_url`.
3. **Ramas del workflow, por `camino`:**
   - `whatsapp`: el equipo recibe el chat, manda el Loom con el precio y califica a mano. Con
     `inversion` distingue a las de menos de USD 250 de las de 250 a 500.
   - `llamada`: agenda directo en `/agenda`.
   - `alto-ticket`: igual que `llamada`, marcada como perfil alto para el closer.
