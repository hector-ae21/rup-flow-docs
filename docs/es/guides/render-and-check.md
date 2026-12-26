---
title: Dibujar y revisar diagramas
description: Arranca el servidor PlantUML, renderiza los diagramas y lee la salida de check.
---

# Dibujar y revisar diagramas

## Arranca el servidor { #start-the-server }

Los diagramas son fuentes PlantUML. Un contenedor Docker local los dibuja:

```console
node scripts/rup.mjs server up --root .
node scripts/rup.mjs health --root .
```

`health` renderiza un diagrama de prueba y muestra `OK` cuando el servidor se puede usar. Detén
el servidor con `server down`.

El contenedor publica su puerto solo en `127.0.0.1` y se ejecuta con el perfil de
seguridad `SANDBOX`, que bloquea el acceso a ficheros y URL desde los diagramas.

## Renderiza { #render }

```console
node scripts/rup.mjs render --root .
```

Cada `name.puml` se convierte en un `name.svg` a su lado. Los diagramas que ya están al día se omiten;
usa `--force` para redibujarlo todo, o `--path <dir>` para renderizar una carpeta. Un
fichero con varios bloques `@start…/@end…` genera `name-01.svg`, `name-02.svg`.

## Comprueba { #check }

```console
node scripts/rup.mjs check --root .
```

| Mensaje | Significado | Solución |
| --- | --- | --- |
| `broken link` | Un enlace Markdown apunta a un fichero que no existe | Corrige el enlace o crea el fichero |
| `unbalanced @start/@end` | La fuente de un diagrama está cortada | Completa la fuente |
| `no rendered SVG` | Una fuente aún no tiene imagen | Ejecuta `render` |
| `use-case index is stale` | Una ficha ha cambiado desde que se generó el índice | Ejecuta `index` |
| `unresolved template placeholder` | Queda un `{{name}}` en un documento | Rellénalo |
| `diagram not rendered yet` | Un documento enlaza la imagen de una fuente que no la tiene | Ejecuta `render` |
| `not a recognised Mermaid diagram type` <span class="rup-pro-tag">Pro</span> | Una fuente `.mmd` no empieza por un tipo de diagrama | Corrige la primera línea |
| `missing README.md` | Una carpeta de caso de uso no tiene ficha | Crea la ficha |
| `requirements README has no id in front matter` | A una ficha de caso de uso le falta su identificador | Añade `id` |
| `no analysis realization`, `no design realization` <span class="rup-pro-tag">Pro</span> | Un caso de uso aún no tiene realización | Escribe la ficha |
| `not in traceability.csv` <span class="rup-pro-tag">Pro</span> | Un caso de uso no tiene fila de trazabilidad | Añade la fila |
| `empty "code"`, `empty "test"` <span class="rup-pro-tag">Pro</span> | Una fila de trazabilidad tiene un hueco | Rellena la celda |
| `traceability.csv not found` <span class="rup-pro-tag">Pro</span> | Falta la tabla de trazabilidad | Ejecuta `init` |

`check --strict` convierte las advertencias en un código de salida de error, algo adecuado para CI.

## Lo que `check` no hace { #what-check-does-not-do }

Valida la estructura y los enlaces. No demuestra que el UML sea semánticamente
correcto ni que las líneas no se crucen. Mira las imágenes generadas.
