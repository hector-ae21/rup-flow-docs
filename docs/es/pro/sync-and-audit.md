---
title: Sincronización y auditoría
description: Detección de desviaciones entre la documentación y el código, y auditoría de solo lectura de la documentación en rup-flow Pro.
edition: pro
since: "1.0"
---

# Sincronización y auditoría

## Detección de desviaciones { #drift-detection }

Úsala cuando existen tanto la documentación como el código y cualquiera de los dos puede
haberse movido. Para cada fila de la tabla de trazabilidad y del mapa de código, el agente
comprueba que:

1. La ubicación de código citada existe.
2. Los atributos, las relaciones y las restricciones de las entidades en el código coinciden
   con el diccionario y el modelo de datos.
3. El manejador del caso de uso sigue las ramas de la especificación y el orden de la
   secuencia.
4. Las reglas de negocio están presentes, y probadas.
5. No hay comportamiento en el código (endpoints, tareas, eventos) sin un caso de uso.

Cada diferencia se clasifica:

| Tipo | Significado | Resolución por defecto |
| --- | --- | --- |
| Modelo por delante | El modelo dice algo que al código le falta | Implementarlo, cuando el modelo es la fuente de verdad |
| Código por delante | El código hace algo que al modelo le falta | Documentarlo, cuando el código es la fuente de verdad; si no, preguntar |
| Conflicto | Ambos existen y no coinciden | Preguntar cuál es el correcto y registrar una decisión |
| Muerto | Código o un elemento del modelo que nadie usa | Informar de ello; no se borra nada sin aprobación |

`sourceOfTruth` decide el sentido por defecto y un conflicto nunca se resuelve en silencio.
Tras resolverlo, ambos lados y la fila de trazabilidad cambian en el mismo cambio, y cada
conflicto resuelto se convierte en un registro de decisión. El resultado de una ejecución es
una tabla de diferencias con sus evidencias y después la acción elegida, nunca una
reescritura de todo.

## Auditoría { #audit }

Una revisión de la documentación y de su alineación con el código. Es de solo lectura salvo
que pidas correcciones.

| Dimensión | Qué busca |
| --- | --- |
| Completitud | Requisitos sin caso de uso; casos de uso sin requisito, realización, wireframes o especificación |
| Coherencia | Nombres, atributos y reglas que difieren entre dominio, casos de uso, análisis, diseño y modelo de datos |
| Jerarquía del dominio | Niveles sin justificación, todo en el nivel 1, relaciones que contradicen los niveles |
| Comportamiento | Flujos sin caminos de fallo, precondiciones sin comprobar, estados inalcanzables |
| Trazabilidad | Celdas vacías, identificadores reutilizados, ubicaciones del mapa de código que no existen |
| No funcionales | Requisitos sin una medida, reglas de seguridad o de permisos que faltan |
| Diagramas | SVG que faltan, errores de sintaxis, líneas que se cruzan, rótulos ilegibles, demasiados elementos |
| Procedencia | Suposiciones escritas como hechos, reglas sin fuente |
| Desviación | Diferencias con el código |

### Hallazgos { #findings }

```text
| ID | Severity | Finding | Evidence | Impact | Fix | Status |
```

La gravedad es **blocker** (no se puede confiar en el artefacto ni construir a partir de él),
**major** (contenido erróneo o ausente) o **minor** (estilo, claridad). La evidencia es la
ruta de un fichero y el elemento citado; no hay hallazgo sin evidencia.

### Lo que la auditoría nunca afirma { #what-the-audit-never-claims }

Nunca afirma que el proyecto sea "RUP completo", que el UML sea semánticamente correcto ni
que un diagrama esté limpio a menos que se haya inspeccionado. Indica qué se ha comprobado y
cómo, y enumera las comprobaciones que no se han ejecutado, por ejemplo la inspección visual
de las imágenes renderizadas.

## Relacionado { #related }

[Subagentes](subagents.md) · [De código a RUP](code-to-rup.md) ·
[Registros de decisión](documentation-set.md)
