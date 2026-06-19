# Cómo publicar la demo (1 comando)

El sitio ya está compilado como **carpeta estática independiente** en `../out/`
(y comprimido en `sitio-estatico.zip`). Funciona en cualquier hosting estático.

## Opción 1 — Vercel (gratis, recomendada)

Requiere iniciar sesión **una sola vez** (no se puede hacer de forma
automatizada porque pide login en el navegador). Desde la raíz del proyecto:

```bash
npx vercel login        # iniciás sesión con tu email/GitHub (una vez)
npx vercel --prod       # publica y te devuelve la URL pública
```

Vercel detecta Next.js automáticamente, compila el `output: export` y te da
una URL del tipo `https://escuadron-paintball.vercel.app`.

> Si preferís subir solo la carpeta ya compilada sin que Vercel recompile:
> ```bash
> cd out
> npx vercel deploy --prod
> ```

## Opción 2 — Netlify Drop (sin instalar nada)

1. Entrá a https://app.netlify.com/drop
2. Arrastrá la carpeta `out/` (o descomprimí `sitio-estatico.zip`).
3. Te da una URL pública al instante.

## Opción 3 — Cualquier hosting / GitHub Pages

Subí el contenido de `out/` a cualquier servidor estático. No necesita Node ni
base de datos.

---

## Después de publicar

1. Copiá la URL pública.
2. Pegala en `propuesta-comercial.html` reemplazando **[URL_DEMO]** (aparece 2 veces).
3. Pegala también en `mensaje-whatsapp.txt`.
4. Completá tus datos: **[TU NOMBRE]**, **[TU EMAIL]**, **[TU WHATSAPP]**
   (el WhatsApp en formato internacional sin signos, ej: `5491122334455`).

## Generar el PDF de la propuesta

Abrí `propuesta-comercial.html` en el navegador → **Imprimir** → **Guardar como PDF**.
El diseño ya está optimizado para impresión (fondos y colores incluidos:
activá "Gráficos de fondo" en las opciones de impresión).
