---
title: Convenciones de los diagramas
description: Cómo se escriben los diagramas de rup-flow para que sigan siendo legibles.
---

# Convenciones de los diagramas

## Cabecera { #header }

Todas las fuentes PlantUML empiezan igual:

```text
@startuml
!theme plain
hide empty members
hide circle
skinparam linetype polyline
```

Usa `top to bottom direction` por defecto. Usa `left to right direction` solo para flujos
lineales cortos de cuatro elementos o menos: al insertarlos, los diagramas anchos se
reducen hasta que el texto no se puede leer.

## Sin colores en las fuentes { #no-colors-in-sources }

La edición gratuita renderiza con el aspecto por defecto de PlantUML. No escribas colores
ni bloques de tema en las fuentes. Las paletas son una función de Pro que se aplica al
dibujar el diagrama, así que las fuentes se mantienen limpias.

## Evitar colisiones { #avoiding-collisions }

1. Limita cada diagrama a entre doce y quince elementos. Divídelo en vistas antes que
   apretarlo.
2. Agrupa los elementos relacionados en un `package`.
3. Fija el orden de los elementos con enlaces ocultos, por ejemplo
   `A -[hidden]right-> B`.
4. Mantén juntos o separados los elementos con `together { … }` y `skinparam nodesep`
   o `ranksep` entre 50 y 80.
5. Prefiere etiquetas cortas en las relaciones; pon el texto largo en notas sobre los
   elementos.
6. Escribe las relaciones con dirección (`Order *-down- OrderLine`). Un `--` sin más
   permite que los dos extremos queden en la misma fila.
7. Evita relaciones desde un nodo central hacia todo; introduce un paquete.
8. Si las líneas siguen cruzándose mal tras dos ajustes, divide el diagrama.

## Sandbox

El servidor PlantUML se ejecuta con el perfil `SANDBOX`. Los diagramas no deben usar
`!include` de ficheros ni de direcciones.

## Nombres { #naming }

Los identificadores de PlantUML van en inglés, sin espacios (usa `as`), y son iguales a
los nombres del modelo. El título dentro de un diagrama es opcional; el encabezado
Markdown da nombre al diagrama.
