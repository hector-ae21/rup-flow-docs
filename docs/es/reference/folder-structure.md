---
title: Estructura de carpetas
description: El árbol que genera cada edición y la función de cada carpeta.
---

# Estructura de carpetas

## Edición gratuita { #free-edition }

```text
<outDir>/                              default docs/rup
├── README.md                          index
├── 00-domain-model/
│   ├── README.md                      dictionary and rules
│   └── domain-model-simple.puml/.svg  entities and relations only
├── 01-requirements/
│   ├── README.md                      generated use-case index
│   ├── actors.md
│   ├── requirements.md                RF / RNF
│   └── use-cases/<name>/
│       ├── README.md                  card
│       └── specification.puml/.svg    behaviour (source of truth)
├── 02-analysis/
│   ├── README.md
│   └── class-diagram.puml/.svg
└── 05-quality/
    └── open-questions.md
```

Un caso de uso se nombra en camelCase (`createOrder`) y ese nombre es el de su carpeta.

## Edición Pro <span class="rup-pro-tag">Pro</span> { #pro-edition-pro data-toc-label="Edición Pro" }

Pro escribe el mismo árbol y completa el resto. Las entradas nuevas o más completas están
marcadas.

```text
<outDir>/
├── README.md                          index of the six disciplines
├── 00-domain-model/
│   ├── README.md                      levels of importance, dictionary, rules
│   ├── domain-model.puml/.svg         ranked model, attributes, multiplicities   (Pro)
│   ├── domain-model-simple.puml/.svg
│   └── entity-states/                 lifecycle of entities                      (Pro)
├── 01-requirements/
│   ├── README.md                      use-case index and diagrams
│   ├── use-case-overview.puml/.svg    general use-case diagram                   (Pro)
│   ├── use-cases-<actor>.puml/.svg    one per actor when there are several      (Pro)
│   ├── actors.md
│   ├── requirements.md
│   └── use-cases/<name>/
│       ├── README.md
│       ├── specification.puml/.svg
│       └── wireframes.puml/.svg       interface prototype                        (Pro)
├── 02-analysis/
│   ├── README.md
│   ├── class-diagram.puml/.svg
│   └── use-cases/<name>/              analysis card and collaboration            (Pro)
├── 03-design/                                                                    (Pro)
│   ├── README.md
│   ├── class-diagram.puml/.svg
│   ├── project-configuration.md
│   ├── data-model/, components/, deployment/
│   └── use-cases/<name>/              design card and sequence
├── 04-implementation/                                                            (Pro)
│   ├── README.md
│   ├── code-map.md                    model element to code location
│   ├── code-inventory.json            from `scan --write`
│   └── use-cases/<name>/README.md     code and tests of one use case
└── 05-quality/
    ├── README.md                      index of the quality documents           (Pro)
    ├── project-profile.md             objective, constraints, stack            (Pro)
    ├── traceability.csv               requirement to code and test              (Pro)
    ├── open-questions.md
    ├── audit.md                       findings with evidence                    (Pro)
    └── decisions/DEC-001-*.md         decision records                          (Pro)
```

La numeración se mantiene en las dos ediciones, así que un proyecto pasa a Pro sin
renombrar nada. Consulta [El conjunto de documentación completo](../pro/documentation-set.md).

## Para qué sirve cada carpeta { #what-each-folder-is-for }

| Carpeta | Función |
| --- | --- |
| `00-domain-model` | Los conceptos de negocio, sus definiciones y las reglas que los restringen |
| `01-requirements` | Quién usa el sistema, qué debe hacer y cada caso de uso como una ficha más una especificación |
| `02-analysis` | La primera estructura del software: clases de frontera, control y entidad |
| `03-design` <span class="rup-pro-tag">Pro</span> | Clases de diseño, secuencias, modelo de datos, componentes, despliegue |
| `04-implementation` <span class="rup-pro-tag">Pro</span> | Dónde vive en el código cada elemento del modelo, y sus tests |
| `05-quality` | Lo que se desconoce (Free); perfil, trazabilidad, auditorías y decisiones (Pro) |

## Fuentes e imágenes { #sources-and-renders }

Cada diagrama es una fuente `.puml` con su `.svg` al lado. El Markdown enlaza al SVG con
una ruta relativa. `.rup-render-state.json`, en el directorio de la documentación,
registra el último renderizado para omitir los diagramas que no han cambiado.
