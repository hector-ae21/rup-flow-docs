---
title: Primeros pasos
description: Instala rup-flow, documenta un primer sistema y entiende cómo trabajan juntos la skill, la CLI y tu agente.
---

# Primeros pasos

rup-flow es una skill: una carpeta de instrucciones y una pequeña línea de comandos que tu
agente de IA para programar carga bajo demanda. Tú hablas con el agente; el agente sigue la
skill y ejecuta la CLI.

<div class="site-callout" markdown>

**Qué necesitas:** Node.js 18 o posterior, una terminal y un agente de IA para programar. Docker es
opcional y solo sirve para dibujar los diagramas.

</div>

## Recorrido { #journey }

<div class="site-grid site-grid--journey" markdown>

<div class="site-card site-card--linked site-step" markdown>

<span class="site-step-number">01 · Instalar</span>

## Instala rup-flow { #install-rup-flow }

Descomprime la skill en la carpeta de skills de tu agente.

[Elige tu agente](installation.md)

</div>

<div class="site-card site-card--linked site-step" markdown>

<span class="site-step-number">02 · Documentar</span>

## Documenta tu primer sistema { #document-your-first-system }

Un prompt, una carpeta de documentos y diagramas, y una comprobación.

[Lanza el primer prompt](first-documentation.md)

</div>

<div class="site-card site-card--linked site-step" markdown>

<span class="site-step-number">03 · Entender</span>

## Mira cómo funciona { #see-how-it-works }

La skill, la CLI, el servidor PlantUML y de qué se encarga cada uno.

[Lee cómo funciona](how-it-works.md)

</div>

<div class="site-card site-card--linked site-step" markdown>

<span class="site-step-number">04 · Encajar</span>

## Comprueba tu agente { #check-your-agent }

Qué agentes leen la skill directamente y cuáles leen un fichero de instrucciones.

[Consulta los agentes compatibles](compatible-agents.md)

</div>

</div>

## Qué produce la edición gratuita { #what-the-free-edition-produces }

| Disciplina | Carpeta | Obtienes |
| --- | --- | --- |
| Modelo de dominio | `00-domain-model` | Diagrama simplificado, diccionario de entidades, reglas de negocio |
| Requisitos | `01-requirements` | Actores, catálogo de requisitos, fichas de casos de uso con un diagrama de estados de especificación |
| Análisis | `02-analysis` | Clases de análisis (boundary, control, entity) |
| Calidad | `05-quality` | Preguntas abiertas |

!!! pro "En Pro"

    El diseño, la implementación, la trazabilidad, las auditorías y el código en ambos sentidos
    completan las demás carpetas. Consulta [el conjunto de documentación completo](../pro/documentation-set.md).
