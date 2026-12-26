---
title: Diagramas de análisis y diseño
description: Los diagramas de colaboración, clases de diseño, secuencia, modelo de datos, componentes y despliegue de rup-flow Pro.
edition: pro
since: "1.0"
---

# Diagramas de análisis y diseño

## Colaboración de análisis { #analysis-collaboration }

<div class="site-diagram" role="region" aria-label="Diagrama desplazable: Colaboración del caso de uso createOrder entre el actor, una frontera, un control y dos entidades" tabindex="0" markdown>

![Colaboración del caso de uso createOrder entre el actor, una frontera, un control y dos entidades](../../assets/gallery/light/collaboration.svg#only-light){ loading=lazy }
![Colaboración del caso de uso createOrder entre el actor, una frontera, un control y dos entidades](../../assets/gallery/dark/collaboration.svg#only-dark){ loading=lazy }

</div>

Una por caso de uso: el actor, la frontera que usa, el control que coordina y las entidades afectadas, con mensajes numerados. Las fronteras solo hablan con controles; las entidades nunca llaman hacia arriba.

## Clases de diseño { #design-classes }

<div class="site-diagram" role="region" aria-label="Diagrama desplazable: Clases de diseño agrupadas en los paquetes api, application, domain y persistence" tabindex="0" markdown>

![Clases de diseño agrupadas en los paquetes api, application, domain y persistence](../../assets/gallery/light/design-classes.svg#only-light){ loading=lazy }
![Clases de diseño agrupadas en los paquetes api, application, domain y persistence](../../assets/gallery/dark/design-classes.svg#only-dark){ loading=lazy }

</div>

Paquetes por capa o por funcionalidad, según se haya registrado en una decisión, con las operaciones que expone cada clase. Las interfaces aparecen donde hay que invertir una dependencia.

## Secuencia de diseño { #design-sequence }

<div class="site-diagram" role="region" aria-label="Diagrama desplazable: Secuencia de createOrder con el camino de fallo por falta de existencias y el límite de transacción" tabindex="0" markdown>

![Secuencia de createOrder con el camino de fallo por falta de existencias y el límite de transacción](../../assets/gallery/light/sequence.svg#only-light){ loading=lazy }
![Secuencia de createOrder con el camino de fallo por falta de existencias y el límite de transacción](../../assets/gallery/dark/sequence.svg#only-dark){ loading=lazy }

</div>

Mensajes entre elementos de diseño concretos, incluidos el camino de fallo como bloque alt y el límite de transacción como nota. Debe seguir los mismos caminos que la especificación.

## Modelo de datos { #data-model }

<div class="site-diagram" role="region" aria-label="Diagrama desplazable: Modelo de datos con las tablas order, order_line y product, sus claves y claves foráneas" tabindex="0" markdown>

![Modelo de datos con las tablas order, order_line y product, sus claves y claves foráneas](../../assets/gallery/light/data-model.svg#only-light){ loading=lazy }
![Modelo de datos con las tablas order, order_line y product, sus claves y claves foráneas](../../assets/gallery/dark/data-model.svg#only-dark){ loading=lazy }

</div>

Tablas o colecciones con sus claves, relaciones y restricciones, obtenidas a partir de las entidades y listadas con esa correspondencia. Solo se dibujan líneas para las claves foráneas.

## Componentes { #components }

<div class="site-diagram" role="region" aria-label="Diagrama desplazable: Componentes agrupados por capa con las interfaces que ofrecen y requieren" tabindex="0" markdown>

![Componentes agrupados por capa con las interfaces que ofrecen y requieren](../../assets/gallery/light/components.svg#only-light){ loading=lazy }
![Componentes agrupados por capa con las interfaces que ofrecen y requieren](../../assets/gallery/dark/components.svg#only-dark){ loading=lazy }

</div>

Los componentes agrupados por capa, las interfaces que ofrecen y requieren, y qué componente implementa cada interfaz. Las dependencias apuntan a interfaces, no a implementaciones.

## Despliegue { #deployment }

<div class="site-diagram" role="region" aria-label="Diagrama desplazable: Despliegue del nodo de la aplicación y la base de datos" tabindex="0" markdown>

![Despliegue del nodo de la aplicación y la base de datos](../../assets/gallery/light/deployment.svg#only-light){ loading=lazy }
![Despliegue del nodo de la aplicación y la base de datos](../../assets/gallery/dark/deployment.svg#only-dark){ loading=lazy }

</div>

Nodos, contenedores, sistemas externos y los protocolos de los enlaces.

## Relacionado { #related }

[El conjunto de documentación completo](documentation-set.md) · [De RUP a código](rup-to-code.md)
