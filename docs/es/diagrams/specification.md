---
title: Especificación de caso de uso
description: El diagrama de estados que recoge el comportamiento de un caso de uso, cómo dibujarlo y cómo leerlo.
---

# Especificación de caso de uso

La especificación es la fuente de verdad del comportamiento de un caso de uso: un diagrama
de estados de la conversación entre el actor y el sistema. La ficha describe los mismos
caminos con palabras; si divergen, gana la especificación y se corrige la ficha.

<div class="site-diagram" role="region" aria-label="Diagrama de estados UML desplazable del caso de uso createOrder" tabindex="0" markdown>

![Diagrama de estados del caso de uso createOrder: Basket, Checkout, Validating y Placed](../../assets/gallery/light/specification.svg#only-light)
![Diagrama de estados del caso de uso createOrder: Basket, Checkout, Validating y Placed](../../assets/gallery/dark/specification.svg#only-dark)

</div>

## Fuente { #source }

```text
@startuml
!theme plain
skinparam linetype polyline
hide empty description

state "createOrder" as createOrder {
  state " " as Basket
  state " " as Checkout
  state " " as Validating
  state " " as Placed

  [*] --> Basket
  Basket --> Checkout : Customer checks out
  Checkout --> Validating : Customer confirms
  Validating --> Checkout : System reports a problem
  Validating --> Placed : System creates the order
  Placed --> [*]

  note on link
    Actor: asks to check out
    System: shows lines, totals and the address form
  end note
}

@enduml
```

## Convenciones { #conventions }

- Un estado compuesto con el nombre del caso de uso; los estados internos no tienen
  etiqueta visible.
- Las transiciones son los eventos de la conversación.
- Las notas de las transiciones narran lo que hace el actor y lo que responde el sistema.
- Los caminos de error y de cancelación son transiciones explícitas.
- `skinparam linetype polyline`.

## Lista de comprobación { #checklist }

- El flujo principal alcanza el objetivo y cada paso tiene una respuesta del sistema.
- Cada entrada y cada precondición tienen un camino de fallo.
- Los caminos coinciden con los flujos de la ficha.

!!! pro "En Pro"

    Pro añade los wireframes de las pantallas del flujo, la colaboración de análisis y
    la secuencia de diseño del mismo caso de uso, todos enlazados desde la ficha.
    Consulta el [catálogo](index.md).
