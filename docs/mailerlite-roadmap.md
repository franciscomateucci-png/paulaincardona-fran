# MailerLite · Roadmap 2027

Cómo llega el roadmap a cada persona y qué hay que dejar armado en MailerLite.

## Cómo funciona

1. La persona completa el formulario de `/aplicar`.
2. La web calcula su perfil y crea su **link personal** (`/r/<clave>`).
3. Ese link sale por dos lados:
   - **Equipo:** va en la ficha que recibe GHL (`roadmap_url`), para pegarlo en el chat o en la llamada.
   - **Mail:** la web guarda la clave en el campo `roadmap` de MailerLite y suma a la persona al grupo.
     Entrar al grupo dispara la automatización.
4. Al abrir el link, el roadmap queda guardado en ese dispositivo. Después alcanza con entrar a `/roadmap`.
5. Si cambia de dispositivo o pierde el link, pone su mail en `/roadmap` y se lo reenviamos.

## Lo que hay que crear en MailerLite

### 1. Cuatro campos (Subscribers → Fields → Create field, tipo texto)
`roadmap`, `perfil`, `camino` y `temperatura`. En minúscula y una sola palabra. Crearlos **antes** de
publicar: MailerLite ignora los campos que no existen, y el mail saldría con el link vacío.

`camino` y `temperatura` son internos: sirven para segmentar, nunca van en un mail.
`camino` vale `curso`, `whatsapp`, `llamada` o `alto-ticket`; `perfil`, «área-patrón» (por ejemplo `dinero-sostener`).

### 2. Dos grupos
- `Roadmap · Aplicaciones`
- `Roadmap · Reenviar link`

### 3. Dos automatizaciones, las dos con el email `docs/emails/roadmap.html`

| | Entrega | Reenvío |
|---|---|---|
| Disparador: joins a group | `Roadmap · Aplicaciones` | `Roadmap · Reenviar link` |
| Allow subscribers re-enter automation | no | **sí** |
| Espera antes del mail | **30 minutos** | ninguna |
| Asunto | Tu roadmap 2027 ya está listo | Acá está el link de tu roadmap |

**Por qué 30 minutos de espera:** es el tiempo que la web le dice a la persona que lleva armar su roadmap, así se siente hecho para ella. Además, el próximo paso (WhatsApp, la llamada o el curso) es donde se vende. Si el
mail llega al instante, la persona ya tiene su regalo y pierde el motivo para dar ese paso.

MailerLite dispara el reenvío como mucho una vez cada 24 horas por persona.

### 4. Variables en Vercel (Settings → Environment Variables, y después Redeploy)
No se pegan en el chat.
- `MAILERLITE_GROUP_ID_APLICACION`: ID del grupo de aplicaciones.
- `MAILERLITE_GROUP_ID_ROADMAP_REENVIO`: ID del grupo de reenvío.
- `ROADMAP_SECRET`: un texto largo al azar. **No cambiarlo nunca:** los links ya enviados dejarían de andar.

### 5. Probar antes de mandar tráfico
Completar el formulario con un mail propio y confirmar que el botón del mail abre el roadmap. La vista previa
de MailerLite no alcanza: ahí el campo `roadmap` está vacío.
