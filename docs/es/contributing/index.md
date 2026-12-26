---
title: Contribuir
description: Cómo mejorar la documentación de rup-flow e informar de problemas en la skill.
---

# Contribuir

## La documentación { #the-documentation }

Este sitio está en [rup-flow-docs](https://github.com/hector-ae21/rup-flow-docs), el único
repositorio público del proyecto. Trabaja en una rama, ejecuta `npm run verify` y abre un pull
request.

Reglas que mantienen el sitio honesto:

- Documenta el comportamiento ya publicado. Se documentan tanto la edición gratuita como rup-flow Pro; marca
  cada página, fila de tabla o paso que pertenezca a Pro con `edition: pro` en el front matter
  o con la marca Pro.
- No documentes nunca un comportamiento que no existe, ni prometas un elemento de la hoja de ruta como si ya
  estuviera publicado.
- Los ejemplos no contienen credenciales ni datos privados.
- Los diagramas son fuentes PlantUML en `docs/assets/diagrams/sources`, dibujadas con un aspecto claro y otro
  oscuro; edita la fuente, nunca el SVG.

## La skill { #the-skill }

El código fuente de la skill es privado; se distribuye como los paquetes gratuito y Pro. Informa de un problema
en la skill, o de un cliente que ignora los ficheros de instrucciones, en las issues del repositorio
de documentación con la plantilla de documentación e indica qué edición y versión
(`RUP version`) usas.

## Informar de un problema { #reporting-a-problem }

Abre una issue con la plantilla de documentación. Comunica las vulnerabilidades en privado como se describe
en la política de seguridad.
