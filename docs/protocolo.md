# Protocolo de trabajo

Edu decide en dos momentos: aprueba la maqueta y aprueba la publicación. Nada llega a la web sin la segunda.

## Qué camino sigue cada petición

| Petición | Camino |
|---|---|
| Contenido: novedad, evento, producto, capítulo, ficha, horario | Contenido |
| Corrección pequeña que no cambia el diseño | Contenido |
| Página nueva, sección nueva o cambio de aspecto | Diseño completo |
| Login, base de datos, pagos o datos de usuarios | Diseño completo, con un plan previo aprobado |

## Diseño completo

1. **Entender.** Resume la petición en dos o tres líneas. Pregunta solo lo que cambie el resultado. Si hay una opción mejor, recomiéndala y di por qué.
2. **Maqueta, con Opus.** Haz una o dos propuestas con el estilo y el contenido reales de la web, en escritorio y móvil. No toques el código de la web. Lo inventado como ejemplo se marca como ejemplo.
3. **Aprobación 1.** Edu responde "maqueta aprobada" o pide cambios. Sin ese visto bueno no se programa.
4. **Programación, con Fable.** Trabaja en una rama propia y sigue `CLAUDE.md`. La maqueta aprobada es la referencia: si algo tiene que ser distinto, dilo antes.
5. **Revisión.** Pasa `npm run comprobar`, compara las capturas con la maqueta y abre una propuesta de cambios (pull request).
6. **Aprobación 2.** Enseña a Edu las capturas, qué cambia y qué no se ha podido comprobar. Espera a que diga "publica".
7. **Publicación.** Trae los últimos cambios de `main`, repite la comprobación y fusiona. Espera a que "Publicar web" termine bien, abre la página publicada y confirma a Edu con el enlace.
8. **Cierre.** Actualiza `docs/pendientes.md`.

## Contenido

1. Reúne los datos con la lista de `docs/contenido.md` y pide de una vez los que falten.
2. Prepara la ficha en una rama y pasa `npm run comprobar`.
3. Enseña el texto final y una captura. Espera a que Edu diga "publica".
4. Publica y confirma como en los pasos 7 y 8.

Varias fichas enviadas juntas se preparan y aprueban juntas.

## Si algo sale mal

- Si la publicación falla, la web anterior sigue en línea. Di qué ha pasado y arréglalo en una rama.
- Si se publica algo mal, deshaz ese cambio con `git revert`; no reescribas el historial.
- Si Edu y tú habéis cambiado lo mismo, enséñale las dos versiones y que elija.
