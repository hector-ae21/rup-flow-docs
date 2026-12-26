---
title: Diagramas del modelo de dominio
description: El modelo de dominio clasificado por importancia y los ciclos de vida de las entidades de rup-flow Pro.
edition: pro
since: "1.0"
---

# Diagramas del modelo de dominio

La edición gratuita dibuja entidades y relaciones. Pro dibuja el mismo modelo **clasificado por importancia**, con los atributos que importan y la multiplicidad de cada relación, y añade el ciclo de vida de las entidades cuyo estado cambia el comportamiento.

## Modelo de dominio clasificado por importancia { #ranked-domain-model }

<div class="site-diagram" role="region" aria-label="Diagrama desplazable: El modelo de dominio de la tienda en línea en cuatro niveles: Order en el núcleo, Customer y OrderLine debajo, Product y Address como detalle" tabindex="0" markdown>

![El modelo de dominio de la tienda en línea en cuatro niveles: Order en el núcleo, Customer y OrderLine debajo, Product y Address como detalle](../../assets/gallery/light/domain-model.svg#only-light){ loading=lazy }
![El modelo de dominio de la tienda en línea en cuatro niveles: Order en el núcleo, Customer y OrderLine debajo, Product y Address como detalle](../../assets/gallery/dark/domain-model.svg#only-dark){ loading=lazy }

</div>

- Un paquete por nivel, con el nivel 1 arriba, etiquetado para que la paleta coloree las bandas.
- Las relaciones apuntan hacia abajo cuando el significado lo permite; una relación que apunta hacia arriba es legítima, pero es señal de que conviene revisar los niveles.
- Multiplicidades en todas las relaciones, y composición solo cuando la parte no puede existir sin el todo.
- Los atributos que tienen significado de negocio o que un caso de uso necesita. Los triviales se omiten y el README lo indica en una columna de "atributos omitidos y por qué".
- Los enlaces ocultos mantienen el orden de las bandas y de las entidades dentro de cada banda, así que el diagrama se lee igual después de cada cambio.

## Ciclos de vida de las entidades { #entity-lifecycles }

<div class="site-diagram" role="region" aria-label="Diagrama desplazable: El ciclo de vida de una entidad: Draft, Active y Archived" tabindex="0" markdown>

![El ciclo de vida de una entidad: Draft, Active y Archived](../../assets/gallery/light/entity-states.svg#only-light){ loading=lazy }
![El ciclo de vida de una entidad: Draft, Active y Archived](../../assets/gallery/dark/entity-states.svg#only-dark){ loading=lazy }

</div>

Solo las entidades cuyo estado cambia el comportamiento tienen uno. Cada transición nombra el caso de uso que la provoca, así que el ciclo de vida y los casos de uso no pueden desviarse entre sí.

## Relacionado { #related }

[El conjunto de documentación completo](documentation-set.md) · [Temas](themes.md) · [Convenciones de los diagramas](../diagrams/conventions.md)
