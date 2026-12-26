---
title: Versiones
description: Elige la documentación de rup-flow que corresponde, entiende cómo se relacionan las versiones Free y Pro y localiza las publicaciones inmutables.
application_line: "1.0"
validated_application_version: "1.0.1"
---

# Versiones

Este sitio documenta la línea de versiones `1.0` de rup-flow: la edición gratuita `1.0.x`
y las versiones de rup-flow Pro construidas sobre ella. El selector de versión usa
`MAJOR.MINOR`; los parches exactos aparecen en los registros de cambios. Etiquetas de Git
y releases de GitHub independientes e inmutables identifican cada publicación aprobada de
estas páginas.

<div class="site-grid" markdown>

<div class="site-card site-card--linked" markdown>

## Encuentra tu versión { #match-a-version }

Entiende las versiones de cada edición, las revisiones de publicación, los alias y las
URL estables.

[Lee Versionado y URL](versioning.md)

</div>

<div class="site-card site-card--linked" markdown>

## Revisa los cambios { #review-changes }

Localiza la versión exacta que introdujo un cambio, en Free o en Pro.

[Registro de cambios de Free](changelog.md) · [Registro de cambios de Pro](../pro/versions.md)

</div>

<div class="site-card site-card--linked" markdown>

## Actualiza { #update }

Pasa a una versión nueva sin perder tu documentación.

[Lee cómo actualizar](updating.md)

</div>

</div>

## Dos ediciones, dos números de versión { #two-editions-two-version-numbers }

| Edición | Línea de versiones | Etiqueta de Git | Paquete |
| --- | --- | --- | --- |
| Free | `1.0.x` | `vMAJOR.MINOR.PATCH` | `rup-flow-free-<version>.zip` |
| Pro | `1.x`, construida sobre una versión Free determinada | `pro-vMAJOR.MINOR.PATCH` | `rup-flow-pro-<version>.zip` |

Este sitio sigue la línea de la edición gratuita. Cada versión de Pro indica la versión
Free que contiene (`RUP version`), y todas las páginas de Pro describen aquí capacidades
que existen en esa compilación.
