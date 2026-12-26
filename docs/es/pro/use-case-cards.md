---
title: Fichas de casos de uso
description: Las cuatro fichas de un caso de uso en rup-flow Pro y cómo se enlazan entre sí.
edition: pro
since: "1.0"
---

# Fichas de casos de uso

En la edición gratuita un caso de uso tiene una sola ficha, la de requisitos. En Pro tiene
una ficha por disciplina, así que la historia de un caso de uso se puede seguir desde el
requisito hasta el test.

| Ficha | Carpeta | Contiene |
| --- | --- | --- |
| Requisitos | `01-requirements/use-cases/<name>` | Actor, objetivo, flujos, reglas, especificación, wireframes |
| Análisis | `02-analysis/use-cases/<name>` | Clases participantes, cada una con una responsabilidad, y colaboración |
| Diseño | `03-design/use-cases/<name>` | Los elementos que lo realizan, secuencia, camino de fallo |
| Implementación | `04-implementation/use-cases/<name>` | Ubicaciones en el código, tabla de tests |

`RUP new use-case <name>` crea las cuatro, asigna el siguiente identificador, añade la fila
a la tabla de trazabilidad y actualiza el índice.

## Una tabla de navegación { #one-navigation-table }

Todas las fichas de un caso de uso empiezan con la misma tabla, para que pases de una
disciplina a otra sin buscar ficheros:

```text
| Overview | Requirements | Analysis | Design | Implementation | Tests |
```

La disciplina actual aparece en negrita y las demás son enlaces; Overview abre el diagrama
general de casos de uso y Tests abre la tabla de tests de la ficha de implementación. La
tabla se genera sola; no la reescribas.

## El índice { #the-index }

El README de requisitos contiene, entre marcadores `rup-flow:use-cases`, una tabla
generada con el identificador, el caso de uso, los actores, el paquete, el requisito, los
enlaces a las tres fichas de realización y el estado. Debajo están los diagramas de casos
de uso: uno general y, cuando hay varios actores, uno por actor. `RUP index` lo regenera
todo cuando cambia el front matter de una ficha, y `check` avisa cuando está
desactualizado.

## Front matter que gobierna los diagramas { #front-matter-that-drives-the-diagrams }

| Clave | Efecto |
| --- | --- |
| `actor` | Separados por comas; cada actor se dibuja fuera de la frontera del sistema |
| `package` | Agrupa los casos de uso relacionados dentro de la frontera |
| `includes`, `extends` | Se dibujan como relaciones `<<include>>` y `<<extend>>` |

Un actor solo se une a los casos de uso que ningún otro caso de uso de ese actor incluye,
como es habitual en los diagramas de casos de uso.

## Lista de comprobación antes de marcar `reviewed` { #checklist-before-marking-reviewed }

- El flujo principal alcanza el objetivo y cada paso tiene una respuesta del sistema.
- Hay caminos de fallo y alternativos para cada entrada y precondición.
- Las entidades, los atributos y las reglas referenciados existen en el modelo de dominio.
- Los wireframes cubren los campos del flujo.
- La fila existe en la tabla de trazabilidad.
