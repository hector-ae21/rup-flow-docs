---
title: El conjunto de documentación completo
description: Cada artefacto que escribe rup-flow Pro, disciplina por disciplina, y las reglas que los mantienen coherentes.
edition: pro
since: "1.0"
---

# El conjunto de documentación completo

Pro escribe las seis disciplinas en las mismas carpetas numeradas que usa la edición
gratuita, así que un proyecto pasa a Pro sin renombrar nada. Cada artefacto tiene un
front matter que registra su identificador, estado, origen y fuente de verdad; consulta
[Front matter e identificadores](../reference/front-matter.md).

| Disciplina | Free | Pro añade |
| --- | --- | --- |
| `00-domain-model` | Modelo simplificado, diccionario, reglas | Modelo clasificado por importancia, niveles, atributos, multiplicidades, ciclos de vida de las entidades |
| `01-requirements` | Actores, requisitos, ficha de caso de uso, especificación | Diagramas de casos de uso, wireframes, navegación entre fichas |
| `02-analysis` | Clases de análisis | Colaboración por caso de uso, ficha de análisis |
| `03-design` | nada | Clases de diseño, secuencia por caso de uso, modelo de datos, componentes, despliegue, configuración del proyecto |
| `04-implementation` | nada | Mapa de código, ficha de implementación y tests por caso de uso |
| `05-quality` | Preguntas abiertas | Perfil del proyecto, trazabilidad, auditoría, registros de decisiones |

## 00 Modelo de dominio { #00-domain-model }

El modelo se organiza en cuatro bandas horizontales. Cuanto más alta es la banda, más
central es la entidad para el objetivo del proyecto escrito en el perfil del proyecto.

| Nivel | Significado | Prueba |
| --- | --- | --- |
| 1 Núcleo | La razón de ser del proyecto | Sin ella no se cumple el objetivo |
| 2 Estructural | Depende directamente del nivel 1 y le da forma | No puede existir ni tener sentido sin una entidad de nivel 1 |
| 3 Detalle | Cualifica, especializa o desglosa el nivel 2 | Quitarla resta precisión, no propósito |
| 4 Soporte | Catálogos, auditoría, configuración | Se puede sustituir sin cambiar el significado de negocio |

- El README justifica los niveles del proyecto. El mismo concepto puede ser de nivel 1 en
  un proyecto y de nivel 4 en otro.
- La posición es una ayuda a la lectura: nunca implica herencia ni composición.
- Como máximo de tres a cinco entidades por nivel; una banda que crece se divide en un
  submodelo y el modelo simple se conserva como mapa.
- Solo las entidades cuyo estado cambia el comportamiento tienen diagrama de ciclo de
  vida, y cada transición nombra el caso de uso que la provoca.

Consulta [Diagramas del modelo de dominio](diagrams-domain.md).

## 01 Requisitos { #01-requirements }

- El diagrama de casos de uso agrupa los casos de uso en paquetes dentro del límite del
  sistema, con los actores fuera; `include` y `extend` salen del front matter de las
  fichas. Cuando hay varios actores, se dibuja además un diagrama por actor.
- Cada caso de uso tiene un wireframe para cada pantalla de su flujo. Cada campo mostrado
  corresponde a un atributo del dominio o a un parámetro del caso de uso.

Consulta [Diagramas de requisitos](diagrams-requirements.md) y [Fichas de casos de uso](use-case-cards.md).

## 02 Análisis { #02-analysis }

Una colaboración por caso de uso: el actor, la frontera que usa, el control que coordina y
las entidades afectadas, con mensajes numerados. Las fronteras solo hablan con controles,
los controles hablan con entidades y con otros controles, y las entidades nunca llaman
hacia arriba.

## 03 Diseño { #03-design }

Las clases de diseño y sus operaciones, una secuencia por caso de uso con su camino de
fallo y su límite de transacción, el modelo de datos con su correspondencia desde las
entidades, los componentes con las interfaces que ofrecen y requieren, el despliegue y la
configuración del proyecto (stack, construcción, ejecución, variables de entorno). Cada
elección no evidente se convierte en un registro de decisión. La ficha de diseño del caso
de uso enumera los elementos de diseño que lo realizan, que es lo que lee
[De RUP a código](rup-to-code.md).

Consulta [Diagramas de análisis y diseño](diagrams-design.md).

## 04 Implementación { #04-implementation }

El mapa de código enumera cada elemento del modelo y su ubicación. Cada caso de uso tiene
una ficha con el código y los tests que lo implementan.

## 05 Calidad { #05-quality }

| Artefacto | Contiene |
| --- | --- |
| Perfil del proyecto | Objetivo, alcance, restricciones, stack, quién confirma qué |
| Trazabilidad | Requisito, caso de uso, análisis, diseño, código y test, una fila por caso de uso |
| Preguntas abiertas | Cada incógnita, quién la planteó, qué bloquea |
| Auditoría | Hallazgos con evidencia, gravedad, impacto y corrección, y las comprobaciones no ejecutadas |
| Registros de decisiones | Un `DEC-xxx` por decisión y sus razones |

## Reglas de coherencia { #consistency-rules }

- Los modelos son la única fuente de verdad de lo que describen, salvo que un artefacto
  indique `sourceOfTruth: code`.
- Un cambio en un artefacto se propaga a los que dependen de él, y la tabla de
  trazabilidad se actualiza en el mismo cambio.
- Cada requisito tiene al menos un caso de uso; cada caso de uso tiene al menos un
  requisito.
- `check` informa de los huecos: un caso de uso sin realización, una celda de código o de
  test vacía, una fila que falta en la tabla de trazabilidad.

## Ejemplo { #example }

El paquete Pro incluye un ejemplo completo, una tienda en línea, con todos los artefactos
anteriores.
