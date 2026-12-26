---
title: Añadir y cambiar casos de uso
description: Genera fichas de casos de uso, mantén el índice generado y conserva la coherencia entre fichas y especificaciones.
---

# Añadir y cambiar casos de uso

## Añade uno { #add-one }

Pídele al agente: «Añade el caso de uso cancelOrder para el Customer», o ejecuta:

```console
node scripts/rup.mjs new use-case cancelOrder --title "Cancel order" --actor Customer --package Ordering --goal "Cancel an order that has not shipped" --root .
```

El comando crea la ficha y el diagrama de especificación, asigna el siguiente
identificador `UC-xxx` y actualiza el índice. Los nombres van en camelCase: verbo más
objeto.

| Opción | Significado |
| --- | --- |
| `--title` | Título legible de la ficha |
| `--actor` | Uno o varios actores, separados por comas |
| `--package` | Grupo de casos de uso relacionados |
| `--goal` | El objetivo del usuario en una frase |
| `--requirement` | Identificador del requisito, `RF-001` por defecto |
| `--includes`, `--extends` | Nombres de casos de uso relacionados |

## Mantén el índice al día { #keep-the-index-fresh }

El `README.md` de requisitos contiene una tabla generada entre los marcadores
`rup-flow:use-cases`. Después de editar el front matter de una ficha, ejecuta:

```console
node scripts/rup.mjs index --root .
```

No edites nunca el bloque a mano: `check` avisa cuando está obsoleto.

## Escribe una buena ficha { #write-a-good-card }

- Un objetivo de usuario por caso de uso, alcanzable de una sentada por un actor principal.
- Los flujos son tablas con columnas Actor y Sistema; cada paso es una interacción.
- Cada flujo alternativo indica el paso en el que empieza, su condición y dónde
  termina.
- Las postcondiciones se dividen en éxito y fallo.
- Lo que no hayas indicado va a **Pending** con la pregunta.

## Mantén juntas la ficha y la especificación { #keep-card-and-specification-together }

La especificación es un diagrama de estados de la conversación entre el actor y el sistema. Los caminos de error y
de cancelación son transiciones explícitas. Consulta
[Especificación de caso de uso](../diagrams/specification.md).
