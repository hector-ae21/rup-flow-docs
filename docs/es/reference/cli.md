---
title: Línea de comandos
description: Todos los comandos y opciones de la CLI de rup-flow, en Free y Pro.
---

# Línea de comandos

Ejecuta la CLI desde la raíz del proyecto. En lo que sigue, `RUP` equivale a
`node <skill-dir>/scripts/rup.mjs`, donde `<skill-dir>` es la carpeta que contiene
`SKILL.md`.

```console
RUP <command> [arguments] [flags]
```

Los comandos y opciones marcados con <span class="rup-pro-tag">Pro</span> solo existen
en la edición Pro. En la edición gratuita se detienen con un mensaje que menciona Pro y
terminan con el código `1`.

## Comandos { #commands }

| Comando | Edición | Efecto |
| --- | --- | --- |
| `init` | <span class="rup-free-tag">Free</span> | Crea `rup.config.json` y el esqueleto de la documentación. Nunca sobrescribe un fichero. |
| `new use-case <camelName>` | <span class="rup-free-tag">Free</span> | Genera las fichas de un caso de uso y actualiza el índice. Free: ficha de requisitos y especificación. <span class="rup-pro-tag">Pro</span>: además, fichas de análisis, diseño e implementación, wireframes, colaboración y secuencia. |
| `index` | <span class="rup-free-tag">Free</span> | Regenera el índice de casos de uso a partir de las fichas. <span class="rup-pro-tag">Pro</span>: también los diagramas de casos de uso. |
| `render` | <span class="rup-free-tag">Free</span> | Dibuja cada fuente `.puml` en un `.svg` mediante el servidor PlantUML. <span class="rup-pro-tag">Pro</span>: con tema, además de Mermaid y PNG. |
| `check` | <span class="rup-free-tag">Free</span> | Verifica la estructura, los enlaces y los diagramas. <span class="rup-pro-tag">Pro</span>: además, comprobaciones de trazabilidad y de realización. |
| `editions` | <span class="rup-free-tag">Free</span> | Muestra el catálogo y lo que incluye la instalación. |
| `version` | <span class="rup-free-tag">Free</span> | Muestra la edición y la versión; con `--json`, para máquinas. |
| `instructions --target <t>` | <span class="rup-free-tag">Free</span> | Añade o actualiza el bloque de rup-flow en un fichero de instrucciones de agente. |
| `server up` / `server down` | <span class="rup-free-tag">Free</span> | Arranca o detiene el contenedor de PlantUML. |
| `health` | <span class="rup-free-tag">Free</span> | Verifica que el servidor PlantUML renderiza. |
| `config` | <span class="rup-free-tag">Free</span> | Muestra la configuración resuelta. |
| `explore` | <span class="rup-pro-tag">Pro</span> | Genera `explorer.html`, el visor interactivo de todos los diagramas. |
| `themes` | <span class="rup-pro-tag">Pro</span> | Lista las paletas; con `--json`, para máquinas. |
| `scan` | <span class="rup-pro-tag">Pro</span> | Inventario de la base de código, la entrada de De código a RUP. |

Sin un comando, la CLI muestra su modo de uso.

## Opciones comunes { #common-flags }

| Opción | Significado |
| --- | --- |
| `--root <dir>` | Raíz del proyecto. Por defecto, el directorio actual. |
| `--out <dir>` | Directorio de la documentación, relativo a la raíz (sobrescribe `outDir`). |
| `--lang <code>` | Idioma de los documentos (sobrescribe `docLanguage`). |
| `--project <name>` | Nombre del proyecto que aparece en los títulos. |
| `--code-root <dir>` | Dónde está el código (sobrescribe `codeRoot`). |
| `--plantuml-url <url>` | Dirección del servidor PlantUML. |
| `--force` | Vuelve a dibujar los diagramas que ya están al día. |

## Opciones de Pro <span class="rup-pro-tag">Pro</span> { #pro-flags-pro data-toc-label="Opciones de Pro" }

| Opción | Significado |
| --- | --- |
| `--theme <preset>` | Paleta: `default`, `ocean`, `forest`, `sunset`, `grape`, `mono`, `dark` o `high-contrast`. |
| `--color-<name> "#RRGGBB"` | Sobrescribe un color: `background`, `text`, `line`, `border`, `primary`, `secondary`, `accent` o `note`. |
| `--font <name>`, `--font-size <n>` | Familia y tamaño de la fuente de los diagramas. |
| `--diagram-language plantuml\|mermaid` | Lenguaje de las fuentes de los diagramas. |
| `--outputs svg,png,html` | Lo que produce `render`: SVG, vistas PNG, el explorador. |
| `--preview-png` | Añade vistas PNG a las salidas. |

## `init`

```console
RUP init --out docs/rup --lang es --project shop
```

Crea la configuración y el esqueleto. Los ficheros que ya existen se omiten. El informe
enumera lo que se ha creado; en la edición gratuita indica además cuántos artefactos hay
disponibles en Pro.

## `new use-case`

```console
RUP new use-case createOrder --title "Create order" --actor Customer --package Ordering --goal "Place an order"
```

| Opción | Significado |
| --- | --- |
| `--title <text>` | Título de la ficha. Por defecto, el nombre. |
| `--actor <names>` | Actores, separados por comas. Por defecto, `Actor`. |
| `--package <name>` | Paquete. Por defecto, `General`. |
| `--goal <text>` | El objetivo en una frase. |
| `--requirement <id>` | Identificador del requisito. Por defecto, `RF-001`. |
| `--includes <names>`, `--extends <names>` | Nombres de casos de uso relacionados. |
| `--id <UC-xxx>` | Fuerza el identificador en lugar del siguiente libre. |
| `--discipline <list>` <span class="rup-pro-tag">Pro</span> | Qué fichas crear: `requirements,analysis,design,implementation`. |

El nombre debe estar en camelCase y formado por letras y dígitos. En caso contrario, el
comando falla. <span class="rup-pro-tag">Pro</span> añade además la fila del caso de uso
a la tabla de trazabilidad.

## `render`

```console
RUP render --path docs/rup/00-domain-model --force
```

| Opción | Significado |
| --- | --- |
| `--path <dir>` | Renderiza solo este directorio. |
| `--force` | Vuelve a dibujar todo. |

Un cambio de paleta vuelve a dibujar todo automáticamente. El código de salida es `1`
cuando falla algún diagrama.

## `check`

`--strict` hace que las advertencias provoquen el fallo del comando. Sin esa opción, solo
lo provocan los errores. Lo que informa se enumera en
[Dibujar y revisar diagramas](../guides/render-and-check.md).

## `explore` <span class="rup-pro-tag">Pro</span>

Escribe `explorer.html` en el directorio de la documentación: un solo fichero, sin
servidor y sin red. Usa `--outputs svg,html` para generarlo después de cada `render`. Sus
funciones están en [El explorador interactivo](../pro/explorer.md).

## `scan` <span class="rup-pro-tag">Pro</span>

```console
RUP scan --code-root src --write
```

Muestra, o con `--write` guarda como `04-implementation/code-inventory.json`, las
extensiones, los manifiestos y las entidades, puntos de entrada, servicios, persistencia,
tests y contratos candidatos del código. `--limit <n>` limita cada muestra (60 por
defecto). El agente lo lee para empezar [De código a RUP](../pro/code-to-rup.md).

## `instructions`

```console
RUP instructions --target agents,claude,gemini
```

Sin `--target`, lista los destinos. `--skill-path <dir>` fija dónde dice el bloque que
está la skill. Todos los destinos están en
[Agentes compatibles](../getting-started/compatible-agents.md).

## `version` y `editions` { #version-and-editions }

```console
RUP version
RUP editions --json
```

`version` muestra `rup-flow free 1.0.1` o, en Pro, `rup-flow Pro 1.2.0 (built on
rup-flow free 1.0.1)`. Con `--json`, muestra la edición y las versiones en formato JSON.
`editions` muestra el catálogo como una lista de comprobación de lo que incluye la
instalación.

## `server`

Necesita Docker con Compose. El puerto sale de `plantuml.url`.

## Códigos de salida { #exit-codes }

| Código | Significado |
| --- | --- |
| `0` | Hecho. |
| `1` | Ha fallado una comprobación o un renderizado, o el comando se ha detenido (entrada no válida, falta el servidor, una capacidad que pertenece a Pro). |
