# Cotizaciones de proveedores

Portal web para que los proveedores de Alsasa coticen artículos: catálogo con fotos y especificaciones, solicitudes con cantidades en cajas y piezas, varios proveedores por solicitud, comparativo de precios, historial y PDF.

- Página estática (`index.html`, `app.js`, `style.css`, `config.js`, `vendor/`), publicada con GitHub Pages.
- Datos, usuarios y fotos en Supabase (proyecto `cotizaciones-proveedores`), protegidos con reglas RLS. `config.js` solo lleva la clave publicable.
