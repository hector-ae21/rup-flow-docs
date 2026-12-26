---
title: Resolución de problemas
description: Mensajes que te puedes encontrar en la edición gratuita y qué hacer con ellos.
---

# Resolución de problemas

## No se puede acceder al servidor { #the-server-is-not-reachable }

`PlantUML server not usable at http://127.0.0.1:8085`. Arranca Docker y después ejecuta
`server up` y `health`. Si el puerto está ocupado, cambia `plantuml.url` en
`rup.config.json` (el puerto que aparece ahí es el que publica el contenedor).

## `docker compose failed. Is Docker running?`

Docker Desktop o el demonio de Docker está parado. Arráncalo y vuelve a intentarlo.

## Un diagrama no se renderiza { #a-diagram-fails-to-render }

`PlantUML reported a syntax error in this diagram` nombra el fichero en el informe de
renderizado. Corrige la fuente; no pegues colores ni líneas `!include`, porque el servidor está
aislado en un sandbox.

## `... is part of rup-flow Pro`

Has pedido algo que esta edición no incluye: un tema, Mermaid, vistas
PNG, el explorador, `scan` y los documentos de Pro. El mensaje incluye la
dirección de la página de Pro. Consulta la [Comparativa de Free y Pro](../pro/compare.md).

## No se encuentra el directorio de salida { #output-directory-not-found }

`check` necesita primero la estructura. Ejecuta `init`.

## El agente se inventa cosas { #the-agent-invents-things }

Recuérdale las reglas: marcar cada afirmación como confirmada, asumida o abierta, y
enviar las reglas desconocidas a `open-questions.md`. Si improvisa más allá de lo que ofrece la edición
gratuita, pídele que en su lugar nombre lo que falta.

## Rutas con espacios en Windows { #paths-with-spaces-on-windows }

Ponlas entre comillas: `--root "C:\My Projects\shop"`.
