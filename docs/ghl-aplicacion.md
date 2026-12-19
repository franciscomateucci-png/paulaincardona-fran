# GHL · Aplicaciones de /aplicar

Cómo dejar GHL listo para recibir las aplicaciones con el formulario de 9 preguntas. Todo se hace en un solo
workflow: el que empieza con el disparador **Inbound Webhook** conectado a la web.

La web manda cada aplicación a ese webhook (variable `APLICACION_WEBHOOK_URL` en Vercel). Si la dirección del
webhook no cambia, en Vercel no hay que tocar nada.

## Antes de empezar: el costo

Inbound Webhook es un disparador **premium**. Cada subcuenta tiene 100 ejecuciones gratis al activar
*Premium Actions & Triggers*; después se cobra cada una. Con 500 aplicaciones esperadas esas 100 no alcanzan:
antes del lanzamiento, revisar que la subcuenta tenga saldo y la recarga activada.

## Paso a paso

### 1. Mandar una aplicación de prueba
Completar `/aplicar` con un nombre, un mail y un teléfono propios. GHL solo muestra los campos que ya recibió
una vez, así que sin esta prueba los nuevos no aparecen.

### 2. Actualizar los campos que reconoce el workflow
1. Abrir el workflow y entrar al disparador Inbound Webhook.
2. Tocar **Test Trigger** y elegir la aplicación más nueva (la de arriba) como **Mapping Reference**.
3. Tocar **Save Trigger**.

Este paso se repite cada vez que la web mande un campo nuevo.

### 3. Crear los custom fields del contacto
Tipo texto corto para todos, salvo `deseo`, `dolor` y `diciembre`, que son respuestas largas (texto largo).

| Para qué | Campos |
|---|---|
| Saber qué hacer con la persona | `camino`, `temperatura`, `inversion`, `compradora` |
| Preparar el chat o la llamada | `roadmap_url`, `perfil`, `trato`, `codigo` |
| Lo que respondió | `nivel`, `area`, `deseo`, `dolor`, `intentos`, `falta`, `diciembre`, `sigue` |

### 4. Guardar los datos en el contacto
Con las acciones de crear y actualizar contacto:
- `nombre`, `email` y `telefono` van a los campos propios de GHL. Sin mail o teléfono, GHL no puede crear el contacto.
- El resto, a los custom fields del paso 3.

### 5. Separar por `camino` (acción If/Else)

| `camino` | Quién es | Qué hace el workflow |
|---|---|---|
| `whatsapp` | Menos de USD 500 | Etiqueta `whatsapp`. Al terminar se le abre WhatsApp con el mensaje listo: el equipo le manda el Loom y la califica a mano. |
| `llamada` | De USD 500 a 2.000 | Etiqueta `llamada`. Al terminar va directo a `/agenda` a elegir su horario. |
| `alto-ticket` | Más de USD 2.000 | Etiqueta `alto-ticket` y aviso al closer. También agenda en `/agenda`. |

Dentro de `whatsapp`, `inversion` distingue «Menos de USD 250» de «Entre USD 250 y USD 500».

### 6. Sacar lo que quedó del formulario anterior
Borrar los filtros y ramas que usen estos valores, porque ya no llegan:
- `camino` = `curso` (el curso de USD 47) y la rama que mandaba el Loom desde la web.
- Las preguntas `patron`, `masterclass`, `decision` y `bloqueos` (lo que la frena ahora va escrito en `dolor`).
- Las áreas `vinculos` y `proposito`. Ahora son `dinero`, `amor` y `salud`.

### 7. Repartir las llamadas
El calendario de `/agenda` pasa a Calendly: ver `docs/calendly-agenda.md`. Mientras siga el de GHL, sumar ahí a los
closers con reparto por turnos (*round robin*) y revisar que mande el mail de confirmación: en la prueba del 18/12 no llegó.

### 8. Comprobar
Mandar dos aplicaciones de prueba, una de menos de USD 500 y otra de más de USD 2.000, y confirmar en cada contacto:
- los custom fields están completos,
- la etiqueta es la correcta,
- `roadmap_url` abre el roadmap.

## Qué es cada campo

| Campo | Qué trae |
|---|---|
| `nombre`, `email`, `telefono`, `pais` | Contacto. El teléfono va con su prefijo (`+54…`). |
| `codigo` | Código corto de la aplicación. La persona lo manda en su WhatsApp. |
| `fecha` | Fecha y hora de la aplicación (ISO). |
| `camino` | `whatsapp`, `llamada` o `alto-ticket`, según la inversión. |
| `destino` | Qué vio al terminar: `whatsapp` o `agenda`. |
| `temperatura` | `caliente`, `tibia` o `fria`, según el puntaje. |
| `puntos`, `maximo` | Puntaje (de 8). Suman `intentos`, `sigue` e `inversion`. |
| `perfil` | Su roadmap: «área-nivel», por ejemplo `amor-sentir`. |
| `trato` | `femenino` o `masculino`: cómo eligió que le hablemos. Usarlo también en el chat y en la llamada. |
| `compradora` | `si` si ya pagó cursos, programas, terapia o mentorías. |
| `roadmap_url` | Link a su roadmap personal, para abrirlo antes de la llamada o pegarlo en el chat. |
| `nivel`, `area`, `deseo`, `dolor`, `intentos`, `falta`, `diciembre`, `sigue`, `inversion` | Cada respuesta, en texto (las de varias opciones, separadas por comas). `dolor` trae lo que le pasa hoy y lo que la frena. |
| `respuestas` | Lista de pregunta y respuesta, en orden. |
| `respuestas_ids` | Las mismas respuestas, con los ids internos. |
| `utm`, `utm_primera`, `fbclid`, `landing_url` | De dónde vino. |

Lo que la persona escribe en la práctica diaria del roadmap **no** llega a GHL: queda en el almacenamiento de la
web. El equipo lo puede leer abriendo `roadmap_url` (la página se lo avisa a la persona). **No escribir en esa
página:** lo que el equipo escriba ahí queda guardado en el diario de la persona.

## Si una aplicación no llega
Si el webhook falla, los datos quedan en los logs de Vercel con la marca `APLICACION_FALLBACK`, para cargarlos a
mano. Las respuestas abiertas no van en ese registro: se leen desde el roadmap de la persona (`roadmap_url`).
