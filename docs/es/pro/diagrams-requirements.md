---
title: Diagramas de requisitos
description: Los diagramas de casos de uso y los wireframes de rup-flow Pro.
edition: pro
since: "1.0"
---

# Diagramas de requisitos

## Diagrama de casos de uso { #use-case-diagram }

<div class="site-diagram" role="region" aria-label="Diagrama desplazable: Diagrama de casos de uso de la tienda en línea con los actores Customer y Warehouse, los paquetes Ordering y Fulfilment y una relación include" tabindex="0" markdown>

![Diagrama de casos de uso de la tienda en línea con los actores Customer y Warehouse, los paquetes Ordering y Fulfilment y una relación include](../../assets/gallery/light/use-case-overview.svg#only-light){ loading=lazy }
![Diagrama de casos de uso de la tienda en línea con los actores Customer y Warehouse, los paquetes Ordering y Fulfilment y una relación include](../../assets/gallery/dark/use-case-overview.svg#only-dark){ loading=lazy }

</div>

- Los actores quedan fuera del límite del sistema; los paquetes agrupan dentro de él los casos de uso relacionados.
- Las relaciones `include` y `extend` salen del front matter de las fichas.
- Un actor solo se enlaza con los casos de uso que ningún otro caso de uso de ese actor incluye.
- `RUP index` lo vuelve a generar a partir de las fichas: no lo edites nunca a mano.

## Un diagrama por actor { #one-diagram-per-actor }

Cuando hay varios actores, Pro dibuja además un diagrama por actor solo con los casos de uso que ese actor inicia, más los que estos incluyen o extienden.

<div class="site-diagram" role="region" aria-label="Diagrama desplazable: Diagrama de casos de uso del actor Customer" tabindex="0" markdown>

![Diagrama de casos de uso del actor Customer](../../assets/gallery/light/use-cases-customer.svg#only-light){ loading=lazy }
![Diagrama de casos de uso del actor Customer](../../assets/gallery/dark/use-cases-customer.svg#only-dark){ loading=lazy }

</div>

## Wireframes { #wireframes }

<div class="site-diagram" role="region" aria-label="Diagrama desplazable: Wireframe de la pantalla de pago del caso de uso createOrder" tabindex="0" markdown>

![Wireframe de la pantalla de pago del caso de uso createOrder](../../assets/gallery/light/wireframes.svg#only-light){ loading=lazy }
![Wireframe de la pantalla de pago del caso de uso createOrder](../../assets/gallery/dark/wireframes.svg#only-dark){ loading=lazy }

</div>

- Un boceto por cada pantalla del flujo, dibujado como diseño salt de PlantUML para que siga siendo texto.
- Cada campo mostrado corresponde a un atributo del dominio o a un parámetro del caso de uso; cada atributo que necesita el caso de uso aparece en alguna pantalla.
- Los wireframes son de PlantUML también cuando el proyecto usa Mermaid, porque Mermaid no tiene diagramas de wireframe.

## Relacionado { #related }

[Fichas de casos de uso](use-case-cards.md) · [Especificación de caso de uso](../diagrams/specification.md)
