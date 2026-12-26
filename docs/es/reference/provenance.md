---
title: Marcas de procedencia
description: Cómo señala rup-flow de dónde procede cada afirmación de un documento.
---

# Marcas de procedencia

Cada afirmación de un documento lleva una procedencia. Esto es lo que mantiene honesta la
documentación.

| Marca | Significado | Quién la pone |
| --- | --- | --- |
| **confirmado** | Lo has dicho tú | El agente, solo para lo que has afirmado |
| **observado** | Encontrado en el código, citado como `path:line` | El agente, cuando lee código (Pro) |
| **asumido** | Propuesto por el agente | El agente |
| **abierto** | Una pregunta | El agente, en `open-questions.md` |

## Reglas { #rules }

1. Una suposición nunca se presenta como confirmada.
2. Una regla de negocio desconocida va a `open-questions.md`, no al modelo.
3. El agente nunca inventa permisos, reglas, estados ni atributos para que un documento
   parezca completo.
4. Un elemento *asumido* sigue siendo asumido hasta que lo confirmas.

## En la práctica { #in-practice }

El diccionario de entidades y la tabla de reglas de negocio tienen una columna
**Source**. Una regla sin fuente es *asumida*. Las preguntas abiertas registran quién
preguntó, cuándo y qué bloquean.

<div class="site-callout" markdown>

Las afirmaciones **observadas** necesitan código, que es tarea del flujo De código a RUP
de [rup-flow Pro](../pro/code-to-rup.md). En la edición gratuita, las afirmaciones son
confirmadas, asumidas o abiertas.

</div>
