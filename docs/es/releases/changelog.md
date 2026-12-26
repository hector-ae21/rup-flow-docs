---
title: Registro de cambios
description: Cambios de la skill gratuita rup-flow, versión a versión. El registro de cambios de Pro está en la sección Pro.
---

# Registro de cambios

Cambios de la skill gratuita. El formato sigue [Keep a Changelog](https://keepachangelog.com/) y el proyecto usa [Semantic Versioning](https://semver.org/). Las versiones de Pro están en el [registro de cambios de Pro](../pro/versions.md).

## Sin publicar { #unreleased }

## 1.0.1

### Corregido { #fixed }

- `init` crea la raíz del proyecto cuando no existe, en lugar de fallar con una traza de pila.

## 1.0.0

Primera versión de la edición gratuita a partir de un historial limpio. Convierte requisitos en un conjunto básico de documentación RUP con diagramas PlantUML para cualquier agente de programación.

### Añadido { #added }

- El modelo de dominio simplificado, los actores, los requisitos, la ficha de requisitos del caso de uso con su diagrama de estados de especificación, las clases de análisis y la lista de preguntas abiertas.
- La CLI: `init`, `new use-case`, `index`, `render`, `check`, `instructions`, `server`, `health`, `config`, `editions` y `version`.
- `editions.json`: un catálogo de cada diagrama, documento, flujo de trabajo y herramienta, marcado como Free o Pro. La CLI carga `scripts/pro/index.mjs` cuando existe a su lado y, para todo lo que queda fuera de la edición, se detiene con un mensaje que menciona Pro.
- Destinos de instrucciones para quince tipos de agente: AGENTS.md, Claude, Gemini, Copilot, Cursor, Windsurf, Cline, Roo Code, Kilo Code, Continue, JetBrains Junie, Amazon Q Developer, Zed, Aider y un fichero portátil para cualquier agente con shell.
- `install.mjs --dir <folder>` instala la skill en la carpeta de skills de cualquier cliente.
- Paquetes de publicación versionados: `rup-flow-free-<version>.zip`.
