# TrikiVals Web

Web de TrikiVals (www.trikivals.com): creador de contenido, historias por universos, directos, eventos, descargas y merch a precio de coste.
Edu, el dueño, no programa. Háblale siempre en español y sin jerga: qué cambia, cómo se ve y qué tiene que decidir.

Antes de trabajar lee `docs/protocolo.md`. Para añadir contenido, `docs/contenido.md`. Lo pendiente está en `docs/pendientes.md`.

## Cómo está hecha

- Web estática con Eleventy 3 y plantillas Nunjucks. Sin framework de cliente.
- Cada envío a `main` se publica solo en GitHub Pages (`.github/workflows/publicar.yml`).
- Edu también edita desde `/admin/` (Sveltia CMS), que guarda directamente en `main`. Actualiza tu copia antes de empezar y antes de publicar, y nunca pises sus cambios.

| Qué | Dónde |
|---|---|
| Contenido (fichas) | `src/novedades`, `src/directo/*`, `src/merch`, `src/historias/<universo>/*`, `src/comunidad` |
| Datos generales | `src/_data/*.json` |
| Plantillas | `src/_includes/*.njk` |
| Estilos | `src/assets/estilo.css` |
| Campos del admin | `src/admin/config.yml` |
| Colecciones y filtros | `eleventy.config.js` |

## Reglas de arquitectura

1. Contenido, plantillas y estilos van separados. Ningún texto que Edu pueda querer cambiar se escribe en una plantilla.
2. Todo campo nuevo se añade a la vez en la ficha, la plantilla, `src/admin/config.yml` y, si es obligatorio o tiene valores cerrados, `scripts/comprobar.mjs`.
3. Cada dato vive en un solo sitio. En los demás se enlaza o se calcula.
4. Colores, medidas y tipografías salen de las variables de `:root` en `estilo.css`. El aspecto propio de una sección o universo se hace cambiando esas variables con `data-seccion` o `data-universo`.
5. Reutiliza las piezas que existen (tarjeta, cabecera, cuenta atrás, estado) antes de crear otra.
6. Una dependencia nueva solo entra si evita código propio considerable; explica a Edu qué aporta.
7. Las direcciones publicadas no se rompen: si una página cambia de sitio, deja una redirección.
8. Las imágenes van en `src/assets/img`, comprimidas y con texto alternativo si aportan información. Los archivos descargables grandes van en GitHub Releases, no en el repositorio.
9. El repositorio es público: nada de contraseñas, tokens, datos personales ni textos de Ateren sin publicar.
10. Todo debe funcionar a 390 px de ancho, con teclado y con contraste de texto de 4,5:1 o más.

## Antes de dar algo por terminado

- `npm run comprobar` sin errores.
- Capturas reales en escritorio (1280 px) y móvil (390 px), miradas por ti.
- Los campos nuevos se pueden editar desde el admin.
- `docs/` y `LEEME.md` siguen siendo ciertos.

No inventes fechas, precios, reglas ni historia de Ateren. Si falta un dato, pregúntalo o deja el campo vacío.
