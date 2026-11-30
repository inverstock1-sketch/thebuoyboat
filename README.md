# The BuoyBoat

Boats and Store marketplace — compra y venta de botes y productos marinos.

## Cómo verla

Abre `index.html` en el navegador. Es una página de un solo archivo (HTML, estilos e imágenes incluidos).

Para publicarla gratis en internet: en GitHub ve a **Settings → Pages**, elige la rama `main` y la carpeta `/ (root)`, y guarda.

## Base de datos (Supabase)

En Supabase → SQL Editor, ejecuta una vez cada archivo de la carpeta `supabase/`:

1. `setup.sql`: vendedores, registro privado, administradores y fotos.
2. `messages.sql`: mensajes privados entre compradores y vendedores. Solo las dos personas de una conversación pueden leerla. También quita el teléfono de la cuenta de los datos públicos.
3. `notifications.sql`: notificaciones de mensajes nuevos (teléfono y email).

## Publica Tu Negocio

Sección `#negocios` del menú. Restaurantes, hoteles, posadas, marinas, tiendas y servicios publican un anuncio tipo flyer (nombre, tipo, ubicación, frase principal, horario, web o Instagram, descripción y hasta 6 fotos). El contacto funciona igual que en los barcos: mensaje privado, y el teléfono solo se muestra si el dueño marca la casilla. Se guarda en la misma tabla `sellers` (campo `biz`), así que no hace falta ejecutar nada nuevo en Supabase. Máximo 5 negocios por cuenta.

## Instalar como app (iPhone y Android)

La página se puede instalar en el teléfono como una app, sin App Store ni Google Play. El botón naranja **📲 Instalar app** del encabezado lo hace en Android (Chrome) y en iPhone muestra los pasos ("Compartir" → "Agregar a pantalla de inicio"). Archivos: `manifest.webmanifest`, `sw.js` y la carpeta `icons/`.

## Notificaciones de mensajes nuevos

Cuando alguien recibe un mensaje privado, le llega una notificación al teléfono (Android con Chrome; iPhone con iOS 16.4 o más nuevo, con la app instalada en la pantalla de inicio). Cada persona las activa en **My BuoyBoat → 🔔 Notificaciones**, o con el aviso que aparece al entrar.

Si esa persona no tiene notificaciones activadas, se le puede mandar un email (máximo uno cada 30 minutos por conversación).

Configuración en Supabase (una sola vez):

1. SQL Editor: ejecuta `supabase/notifications.sql`.
2. Edge Functions → **Deploy a new function** → **Via Editor**. Nombre: `notify`. Pega el contenido de `supabase/functions/notify/index.ts` y toca **Deploy**.
3. En la función `notify` → **Details**: apaga **Verify JWT** (el código ya revisa quién está conectado) y guarda.
4. Email (opcional): en [resend.com](https://resend.com) agrega el dominio `thebuoyboat.com` y crea una API key. En Supabase → Edge Functions → **Secrets** agrega `RESEND_API_KEY` con esa clave. Opcional: `EMAIL_FROM`, por ejemplo `The BuoyBoat <avisos@thebuoyboat.com>`.

Las claves de las notificaciones (VAPID) se crean solas la primera vez y se guardan en la tabla privada `push_config`.

## Venezuela / USA

En el encabezado hay un selector de país: 🇻🇪 **VE** y 🇺🇸 **USA**. Cada visitante queda guardado en su navegador.

- **Venezuela:** el sitio de siempre, sin cambios.
- **USA:** inglés primero, solo anuncios de Miami y el Sur de Florida (Miami-Dade, Broward, Cayos, Palm Beach), mensaje de bienvenida y enlace a las Guías.
- Primera visita: si el navegador está en una zona horaria de EE. UU. abre USA; en cualquier otro lugar abre Venezuela.
- Enlaces directos: `thebuoyboat.com/?country=us` (USA) y `thebuoyboat.com/?country=ve` (Venezuela).

## Guías

Artículos gratis en inglés y español en `/guides/` (filtros Racor, revisión antes de zarpar, pintura antifouling, lavado del bote, huracanes en Florida). Para editarlas, cambia el archivo `index.html` de cada carpeta.
