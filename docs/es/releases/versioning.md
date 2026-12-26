---
title: Versionado y URL
description: Relaciona un paquete de rup-flow, Free o Pro, con su línea de documentación MAJOR.MINOR y audita las revisiones de publicación inmutables.
---

# Versionado y URL

Cuatro números responden a cuatro preguntas distintas:

- **Versión Free:** ¿qué versión de la skill gratuita está instalada?
- **Versión Pro:** ¿qué versión de rup-flow Pro, y qué versión Free contiene?
- **Línea de documentación:** ¿qué contrato `MAJOR.MINOR` compatible la describe?
- **Revisión de publicación:** ¿qué instantánea aprobada de estas páginas produjo los
  textos y las imágenes actuales?

## Consultar tu versión { #reading-your-own-version }

```console
RUP version
rup-flow free 1.0.1

RUP version
rup-flow Pro 1.2.0 (built on rup-flow free 1.0.1)
```

El mismo número está en el nombre del paquete, `rup-flow-free-1.0.1.zip` o
`rup-flow-pro-1.2.0.zip`, y en `metadata.version` de `SKILL.md`.

## Cómo se corresponden las ediciones { #how-the-editions-map }

| Pro | Contiene Free | Lee la documentación de la línea |
| --- | --- | --- |
| 1.0.x, 1.1.x, 1.2.x | 1.0.x | 1.0 |

Una versión de Pro se documenta en la línea de la versión Free que contiene. Las páginas
de Pro indican la versión de Pro desde la que existe cada capacidad, así que un solo sitio
cubre las dos ediciones.

## MAJOR.MINOR gobierna el sitio { #majorminor-controls-the-site }

El selector de versión y la dirección canónica usan el `MAJOR.MINOR` de la edición
gratuita. Los parches compatibles actualizan la misma línea en lugar de crear una copia
nueva del sitio.

```text
Edition line:      1.0.x
Validated version: 1.0.1
Version selector:  1.0
Canonical path:    /rup-flow-docs/1.0/
```

## Alias { #aliases }

| Alias | Apunta a |
| --- | --- |
| `latest` | La línea documentada más reciente |
| `stable` | La línea documentada más reciente que no es una versión preliminar |

La raíz del sitio redirige a `latest`.

## Revisiones de publicación { #publication-revisions }

Cada publicación aprobada de estas páginas recibe una etiqueta de Git inmutable y una
release de GitHub. Una corrección editorial posterior es una revisión nueva de la misma
línea; nunca reescribe una anterior.
