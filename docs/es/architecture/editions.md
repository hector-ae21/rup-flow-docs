---
title: Ediciones y punto de extensión
description: Cómo una sola línea de comandos sirve tanto a la edición gratuita como a la Pro, y cómo se ensambla el paquete Pro a partir de la skill gratuita.
---

# Ediciones y punto de extensión

Hay una sola CLI. La edición que ejecutas depende de un fichero.

## Ensamblaje { #assembly }

<div class="site-diagram" role="region" aria-label="Diagrama UML desplazable de cómo se ensambla el paquete Pro a partir de la skill gratuita y la capa Pro" tabindex="0" markdown>

![La rama main contiene la skill gratuita, la CLI y el catálogo, y se convierte en el paquete gratuito; la rama pro añade una capa con la extensión, plantillas, referencias, paquetes, bibliotecas y subagentes, que se superpone a una copia de la skill gratuita para formar el paquete Pro](../../assets/diagrams/light/editions-overlay.svg#only-light)
![La rama main contiene la skill gratuita, la CLI y el catálogo, y se convierte en el paquete gratuito; la rama pro añade una capa con la extensión, plantillas, referencias, paquetes, bibliotecas y subagentes, que se superpone a una copia de la skill gratuita para formar el paquete Pro](../../assets/diagrams/dark/editions-overlay.svg#only-dark)

</div>

El paquete gratuito es la skill gratuita, comprimida en ZIP. El paquete Pro es una copia de
la skill gratuita con la capa Pro superpuesta y la carpeta renombrada a `rup-flow-pro`. Los
ficheros de la capa sustituyen a los que tienen la misma ruta, que es como Pro cambia una
plantilla corta por su versión completa sin un segundo camino en el código. La construcción
también registra la versión Pro y la versión gratuita que contiene.

## Detección { #detection }

Al arrancar, la CLI busca `scripts/pro/index.mjs` junto a sí misma:

| Fichero presente | Edición | Comportamiento |
| --- | --- | --- |
| No | Gratuita | Funciona por sí sola. Cualquier cosa fuera de la edición se detiene con un mensaje que nombra Pro |
| Sí | Pro | La extensión añade capacidades y la CLI las usa |

## Qué añade la extensión { #what-the-extension-adds }

La extensión es un módulo al que la CLI llama en puntos definidos:

| Punto | Comportamiento gratuito | Con la extensión |
| --- | --- | --- |
| Plantillas | Solo existen las plantillas gratuitas; `init` y `new use-case` omiten el resto y las cuentan | Las demás plantillas están presentes y se escriben |
| Renderizado | Aspecto por defecto de PlantUML | Paletas, Mermaid, vistas PNG |
| Índice de casos de uso | Una tabla | Una tabla y los diagramas de casos de uso |
| Comandos | Los comandos gratuitos | Además, `themes`, `explore` y `scan` |
| Configuración | Se rechaza un lenguaje Mermaid o una salida distinta de `svg` | Se aceptan |
| Instrucciones | Enumera los comandos gratuitos | Enumera todos los comandos |
| Versión | Informa de la versión gratuita | Informa de la versión Pro y de la versión gratuita que contiene |

## El catálogo { #the-catalogue }

`editions.json` enumera cada diagrama, documento, workflow y herramienta con su nivel.
`RUP editions` lo imprime y marca lo que incluye la instalación. La página de comparativa de
este sitio sigue la lista de la edición Pro y se actualiza con ella.

## Reglas para quien contribuye { #rules-for-contributors }

- Una capacidad que no está en la edición gratuita se detiene con un mensaje que nombra Pro y
  sale con el código `1`, o aparece en la línea `available in Pro`. Nunca falla en silencio
  ni se vuelve a implementar en el árbol gratuito.
- Cada artefacto nuevo tiene una entrada en `editions.json`.
- La validación rechaza las plantillas Pro dentro de la skill gratuita.
- El comportamiento específico de una edición se elige por la presencia de la extensión,
  nunca por un ajuste que un usuario pueda cambiar.

## Relacionado { #related }

[Comportamiento en ejecución](behavior.md) · [Entrega y ramas](delivery.md) ·
[Comparativa de Free y Pro](../pro/compare.md)
