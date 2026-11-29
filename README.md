# The BuoyBoat

Boats and Store marketplace — compra y venta de botes y productos marinos.

## Cómo verla

Abre `index.html` en el navegador. Es una página de un solo archivo (HTML, estilos e imágenes incluidos).

Para publicarla gratis en internet: en GitHub ve a **Settings → Pages**, elige la rama `main` y la carpeta `/ (root)`, y guarda.

## Base de datos (Supabase)

En Supabase → SQL Editor, ejecuta una vez cada archivo de la carpeta `supabase/`:

1. `setup.sql`: vendedores, registro privado, administradores y fotos.
2. `messages.sql`: mensajes privados entre compradores y vendedores. Solo las dos personas de una conversación pueden leerla. También quita el teléfono de la cuenta de los datos públicos.

## Instalar como app (iPhone y Android)

La página se puede instalar en el teléfono como una app, sin App Store ni Google Play. El botón naranja **📲 Instalar app** del encabezado lo hace en Android (Chrome) y en iPhone muestra los pasos ("Compartir" → "Agregar a pantalla de inicio"). Archivos: `manifest.webmanifest`, `sw.js` y la carpeta `icons/`.
