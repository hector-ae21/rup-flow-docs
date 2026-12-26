---
title: Configuración
description: Las claves de rup.config.json, gratuitas y Pro, y cómo las opciones de línea de comandos las sustituyen.
---

# Configuración

`rup.config.json` está en la raíz del proyecto. `init` lo crea; todas las claves son
opcionales porque se aplican los valores por defecto que se indican más abajo.

```json title="rup.config.json"
{
  "project": "my-project",
  "outDir": "docs/rup",
  "docLanguage": "en",
  "codeRoot": ".",
  "paths": {
    "domain": "00-domain-model",
    "requirements": "01-requirements",
    "analysis": "02-analysis",
    "design": "03-design",
    "implementation": "04-implementation",
    "quality": "05-quality"
  },
  "useCaseDir": "use-cases",
  "plantuml": { "url": "http://127.0.0.1:8085", "timeoutMs": 30000 },
  "diagrams": { "language": "plantuml", "outputs": ["svg"] },
  "ids": { "requirement": "RF", "nonFunctional": "RNF", "useCase": "UC", "rule": "RN", "decision": "DEC", "test": "TC" },
  "targetStack": { "language": "", "framework": "", "persistence": "", "testing": "" }
}
```

## Claves { #keys }

| Clave | Valor por defecto | Edición | Significado |
| --- | --- | --- | --- |
| `project` | nombre de la carpeta | <span class="rup-free-tag">Free</span> | Nombre usado en los títulos |
| `outDir` | `docs/rup` | <span class="rup-free-tag">Free</span> | Raíz de la documentación, relativa a la raíz del proyecto |
| `docLanguage` | `en` | <span class="rup-free-tag">Free</span> | Idioma de los documentos. Los nombres de fichero, los ID, las claves del front matter y los identificadores de PlantUML se quedan en inglés |
| `codeRoot` | `.` | <span class="rup-pro-tag">Pro</span> | Dónde está el código; lo leen `scan` y la generación de código |
| `paths.*` | carpetas numeradas | <span class="rup-free-tag">Free</span> | Nombre de la carpeta de cada disciplina dentro de `outDir` |
| `useCaseDir` | `use-cases` | <span class="rup-free-tag">Free</span> | Subcarpeta que contiene una carpeta por caso de uso |
| `plantuml.url` | `http://127.0.0.1:8085` | <span class="rup-free-tag">Free</span> | Dirección del servidor PlantUML |
| `plantuml.timeoutMs` | `30000` | <span class="rup-free-tag">Free</span> | Tiempo máximo para una petición de renderizado |
| `diagrams.language` | `plantuml` | <span class="rup-free-tag">Free</span> | `plantuml`. <span class="rup-pro-tag">Pro</span>: también `mermaid` |
| `diagrams.outputs` | `["svg"]` | <span class="rup-free-tag">Free</span> | `svg`. <span class="rup-pro-tag">Pro</span>: también `png` y `html` |
| `ids.*` | `RF`, `RNF`, `UC`, `RN`, `DEC`, `TC` | <span class="rup-free-tag">Free</span> | Prefijos de los identificadores estables |
| `targetStack` | vacío | <span class="rup-pro-tag">Pro</span> | Lenguaje, framework, persistencia y pruebas del código que se va a generar |
| `traceTag` | `@rup` | <span class="rup-pro-tag">Pro</span> | Etiqueta de comentario de documentación que enlaza el código con un elemento del modelo |
| `theme.preset` | `default` | <span class="rup-pro-tag">Pro</span> | Nombre de la paleta |
| `theme.colors.*` | ninguno | <span class="rup-pro-tag">Pro</span> | Colores personalizados; `levels` admite exactamente cuatro colores |
| `theme.font` | `Verdana, Arial, sans-serif` | <span class="rup-pro-tag">Pro</span> | Familia tipográfica de los diagramas |
| `theme.fontSize` | `14` | <span class="rup-pro-tag">Pro</span> | Tamaño de letra en puntos |
| `theme.roundCorner` | `6` | <span class="rup-pro-tag">Pro</span> | Radio de las esquinas de las cajas |
| `mermaid.image` | imagen fijada | <span class="rup-pro-tag">Pro</span> | Imagen de contenedor que dibuja Mermaid |
| `mermaid.timeoutMs` | `180000` | <span class="rup-pro-tag">Pro</span> | Tiempo máximo para un lote de Mermaid |

## Precedencia { #precedence }

Las opciones de línea de comandos sustituyen al fichero, y el fichero a los valores por defecto:

```text
flags  >  rup.config.json  >  defaults
```

`config` muestra el resultado final.

## Cambiar rutas en un proyecto existente { #changing-paths-on-an-existing-project }

Cambiar `paths` u `outDir` cuando ya hay documentos implica mover las carpetas y
corregir los enlaces. Hazlo como un paso explícito y ejecuta `check` después.

## Ajustes de Pro en la edición gratuita { #pro-settings-in-the-free-edition }

La edición gratuita no ignora en silencio un ajuste de Pro. Un lenguaje Mermaid o una
salida distinta de `svg` en el fichero, o cualquiera de las opciones `--theme`, `--font`, `--font-size`,
`--color-*` o `--preview-png`, detiene el comando con un mensaje que menciona Pro. Las claves `theme` y
`mermaid` solo las lee Pro.
