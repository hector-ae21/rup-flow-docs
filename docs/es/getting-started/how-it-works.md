---
title: Cómo funciona rup-flow
description: Las partes de rup-flow y de qué se encarga cada una.
---

# Cómo funciona rup-flow

<div class="site-diagram" role="region" aria-label="Diagrama UML desplazable de la persona, el agente, la skill, los ficheros del proyecto y el servidor PlantUML" tabindex="0" markdown>

![La persona pide algo a un agente; el agente lee la skill, ejecuta la CLI y escribe los ficheros del proyecto; la CLI dibuja los diagramas a través de un servidor PlantUML local](../../assets/diagrams/light/system-context.svg#only-light)
![La persona pide algo a un agente; el agente lee la skill, ejecuta la CLI y escribe los ficheros del proyecto; la CLI dibuja los diagramas a través de un servidor PlantUML local](../../assets/diagrams/dark/system-context.svg#only-dark)

</div>

## La skill { #the-skill }

`SKILL.md` contiene las reglas de funcionamiento e indica al agente qué referencia leer
para cada petición. Las referencias (`methodology`, `domain-model`, `use-cases`,
`diagram-conventions`, `structure`) se cargan bajo demanda para que el agente dedique su
atención a tu proyecto y no a texto repetitivo.

La skill se escribe una sola vez en el formato abierto
[Agent Skills](https://agentskills.io/specification). Los agentes que no leen
ese formato leen en su lugar un pequeño fichero de instrucciones; consulta
[Agentes compatibles](compatible-agents.md).

## La CLI { #the-cli }

Un programa de Node.js sin dependencias hace el trabajo mecánico:

| Qué hace | Comando |
| --- | --- |
| Crea la estructura y la configuración | `init`, `new use-case` |
| Mantiene el índice de casos de uso sincronizado con las fichas | `index` |
| Dibuja las fuentes `.puml` como `.svg` | `render` |
| Verifica la estructura, los enlaces y los diagramas | `check` |
| Escribe el bloque que leen los agentes sin skills | `instructions` |
| Indica qué está instalado | `version`, `editions` |

## Las reglas de funcionamiento { #the-operating-rules }

1. Leer primero la configuración.
2. Marcar cada afirmación como confirmada, asumida o abierta.
3. No inventar nunca permisos, reglas, estados ni atributos.
4. Escribir donde indique la configuración.
5. No afirmar que un diagrama está renderizado o comprobado si no lo está.
6. Escribir los documentos en tu idioma y mantener los identificadores en inglés.
7. Mantener una única fuente de verdad por artefacto.

Consulta las [marcas de procedencia](../reference/provenance.md) y la
[arquitectura](../architecture/index.md).

## Ediciones { #editions }

La misma CLI ejecuta las dos ediciones. rup-flow Pro añade una extensión que la CLI carga
cuando está presente; sin ella, la CLI es la edición gratuita y lo dice cuando pides
algo que queda fuera. Lee [Ediciones y punto de extensión](../architecture/editions.md).
