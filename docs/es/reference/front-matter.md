---
title: Front matter e identificadores
description: Las claves de front matter de cada documento y los identificadores estables que asigna rup-flow.
---

# Front matter e identificadores

## Front matter

La ficha de un caso de uso empieza con un bloque como este:

```yaml
---
id: UC-001
name: createOrder
title: Create order
actor: Customer
package: Ordering
status: draft
origin: requirements
sourceOfTruth: model
requirement: RF-001
includes: validateStock
extends:
---
```

| Clave | Valores | Significado |
| --- | --- | --- |
| `id` | `UC-001`, etc. | Identificador estable |
| `name` | camelCase | Nombre de la carpeta del caso de uso |
| `title` | texto | Título legible |
| `actor` | nombres, separados por comas | Actores principales |
| `package` | texto | Grupo de casos de uso relacionados |
| `status` | `draft`, `reviewed`, `approved` | Estado de revisión; el agente nunca lo asciende |
| `origin` | `requirements`; <span class="rup-pro-tag">Pro</span> además `code` y `diagram` | De dónde procede el contenido |
| `sourceOfTruth` | `model`; <span class="rup-pro-tag">Pro</span> además `code` | `model`: manda el modelo y el código, si lo hay, debe seguirlo. `code`: el modelo describe el código |
| `requirement` | `RF-001` | Requisito al que sirve el caso de uso |
| `includes`, `extends` | nombres de casos de uso | Relaciones que se dibujan en los diagramas de casos de uso |

El índice de casos de uso y `check` leen `id`, `title`, `actor`, `package`, `status`,
`requirement`, `includes` y `extends`.

## Otros documentos { #other-documents }

| Documentos | Front matter |
| --- | --- |
| README de dominio, requisitos y análisis, actores, catálogo de requisitos | `id`, `status`, `origin`, `sourceOfTruth` |
| README de diseño, configuración del proyecto, README de implementación, mapa del código, perfil del proyecto <span class="rup-pro-tag">Pro</span> | `id`, `status`, `origin`, `sourceOfTruth` |
| Fichas de análisis, diseño e implementación de un caso de uso <span class="rup-pro-tag">Pro</span> | `id`, `name`, `title`, `status`, `origin`, `sourceOfTruth` |
| Registros de decisiones <span class="rup-pro-tag">Pro</span> | `id`, `status` |
| README raíz, preguntas abiertas, README de calidad, informe de auditoría | ninguno |

## Identificadores { #identifiers }

| Prefijo | Significado |
| --- | --- |
| `RF-001` | Requisito funcional |
| `RNF-001` | Requisito no funcional |
| `UC-001` | Caso de uso |
| `RN-001` | Regla de negocio |
| `Q-001` | Pregunta abierta |
| `DEC-001` | Registro de decisión <span class="rup-pro-tag">Pro</span> |
| `TC-001` | Caso de prueba <span class="rup-pro-tag">Pro</span> |

No reutilices ni renumeres nunca un identificador. Marca como `retired` el que se retire.
Los prefijos salen de `ids` en la [configuración](../configuration/index.md).
