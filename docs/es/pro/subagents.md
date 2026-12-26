---
title: Subagentes
description: Los cinco subagentes de rup-flow Pro, qué modelo usa cada uno y qué hacer en los agentes que no tienen subagentes.
edition: pro
since: "1.0"
---

# Subagentes

Para los clientes que admiten subagentes, Pro incluye cinco definiciones en la carpeta
`agents` de la skill. Reparten el trabajo para que la revisión no la escriba quien escribió
los documentos o el código, y para que cada uno lea solo lo que necesita su tarea.

| Subagente | Qué hace | Qué escribe | Modelo |
| --- | --- | --- | --- |
| `rup-scanner` | Inventario de una base de código existente con evidencias `path:line`, antes de documentarla | Nada | `haiku` (barato y rápido) |
| `rup-architect` | Genera y actualiza los modelos y los diagramas, en cualquier sentido | Documentación | Heredado |
| `rup-coder` | Genera código y tests a partir de modelos revisados con el paquete de framework y la guía de ORM | Código | Heredado |
| `rup-reviewer` | Auditoría de solo lectura de la documentación y de su alineación con el código | Nada | Heredado |
| `rup-security-reviewer` | Revisión de seguridad de solo lectura del código según las reglas de código seguro | Nada | Heredado |

`rup-scanner`, `rup-coder` y `rup-security-reviewer` llegaron en Pro 1.1, cuando la
generación de código pasó de `rup-architect` a `rup-coder`.

## `rup-scanner` { #rup-scanner }

Ejecuta `scan` y completa el inventario con búsquedas, leyendo extractos y no ficheros
enteros: módulos, entidades, rutas, validaciones que parecen reglas, enumeraciones que
parecen estados y tests. Cada elemento lleva `path:line`, y no marca nada como requisito. Se
ejecuta en un modelo más barato porque reunir evidencias no requiere criterio de diseño.

## `rup-architect` { #rup-architect }

Carga la skill Pro, lee la configuración, sigue el workflow que corresponde a la petición,
empieza el trabajo de código a RUP a partir del inventario del escáner, ofrece una
biblioteca de dominio que encaje, marca cada afirmación como confirmado, observado, asumido o
abierto, escribe solo dentro de la carpeta de documentación, renderiza y comprueba antes de
terminar, y acaba con los ficheros cambiados, las preguntas abiertas, las comprobaciones que
no ha ejecutado y el siguiente paso.

## `rup-coder` { #rup-coder }

Lee la configuración, después `CATALOG.md` y después solo el paquete y la guía que coinciden
con el stack. Lee únicamente las fichas y los diagramas de los casos de uso pedidos, aplica
las reglas de [diseño modular y código seguro](secure-coding.md), muestra su plan antes de
tocar más de cinco ficheros, ejecuta las comprobaciones del paquete y actualiza el mapa de
código y la tabla de trazabilidad. Una decisión que los modelos no contienen se convierte en
una pregunta abierta.

## `rup-reviewer` { #rup-reviewer }

Aplica las guías de auditoría y de sincronización. Devuelve una tabla de hallazgos con
identificador, gravedad, evidencia, impacto y corrección, separando los defectos de formato,
los defectos de coherencia, la información que falta, la desviación respecto al código y las
comprobaciones no ejecutadas.

## `rup-security-reviewer` { #rup-security-reviewer }

Para cada caso de uso dentro del alcance, contrasta los actores permitidos con la
autorización del código, las comprobaciones de propiedad, la validación de la entrada, las
consultas sin procesar y la asignación masiva, lo que exponen las respuestas y los errores,
las credenciales en el código fuente, los límites entre módulos y los tests negativos. Cada
hallazgo tiene una gravedad, una categoría OWASP y evidencia con `path:line`. No puede
ejecutar comandos, así que las auditorías de dependencias y los tests se declaran como no
verificados.

## Cómo instalarlos { #installing-them }

Copia los ficheros de la carpeta `agents` de la skill en la carpeta de agentes de tu cliente,
para Claude Code `~/.claude/agents` o `.claude/agents` en un proyecto. Las definiciones usan
el frontmatter habitual de nombre, descripción, herramientas y modelo.

## Sin subagentes { #without-subagents }

Un agente sin subagentes ejecuta los mismos pasos en orden, y hace cada revisión como una
pasada aparte de solo lectura después de generar. No cambia nada más.

## Relacionado { #related }

[Sincronización y auditoría](sync-and-audit.md) · [De RUP a código](rup-to-code.md) ·
[Paquetes de framework y guías de ORM](packs.md)
