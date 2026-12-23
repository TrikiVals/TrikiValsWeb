# Qué hace falta para subir cada cosa

Edu puede mandarlo como quiera: texto suelto, audio transcrito o fotos. Claude lo ordena y pregunta lo que falte.
El nombre del archivo es el título en minúsculas, sin acentos y con guiones. Las novedades llevan la fecha delante: `2026-12-23-titulo.md`.

| Tipo | Carpeta | Imprescindible | Conviene |
|---|---|---|---|
| Novedad | `src/novedades` | Título, fecha, sección | Resumen, imagen, enlace |
| Evento | `src/directo/eventos` | Título, fecha de publicación, estado | Día y hora, cierre de inscripciones, enlace, reglas, imagen |
| Descarga | `src/directo/descargas` | Título, categoría, descripción | Archivo o enlace, versión, tamaño, imagen |
| Proyecto o serie | `src/directo/proyectos` | Título | Resumen, enlace, imagen, orden |
| Merch | `src/merch` | Título, fecha, estado | Fotos, precio y envío, tallas, cierre, formulario |
| Capítulo | `src/historias/<universo>/leer` | Título, orden, texto | Fecha, parte, resumen, imagen |
| Ficha de wiki | `src/historias/<universo>/wiki` | Título, categoría | Resumen, texto, imagen |
| Horario | `src/_data/horario.json` | Día y horas | Contenido de cada directo |

## Estados

- **Evento:** `proximamente`, `abierto`, `cerrado`, `finalizado`.
- **Merch:** `proximamente`, `abierto`, `cerrado`, `en_produccion`, `enviado`, `archivado`.

Al poner algo en `abierto` aparece en la portada; con fecha de cierre, además, con cuenta atrás. El estado no cambia solo al terminar el plazo: hay que pasarlo a `cerrado`.

## Categorías

- **Descargas:** Mods, datapacks y texturas; Mapas y schems; Programas de ayuda; Otros.
- **Wiki:** Personajes, Lugares, Facciones, Cronología, Otros.

## Novedades de la portada

Eventos, descargas, merch y capítulos salen solos en las novedades. Para evitarlo se pone `en_novedades: false`. No crees además una novedad que diga lo mismo.
