---
title: Agentes compatibles
description: Cómo llega rup-flow a Claude, Codex, Gemini, Cursor, Copilot, Windsurf, Cline y cualquier otro agente para programar.
---

# Agentes compatibles

rup-flow no depende de un agente concreto. Llega a ellos de tres maneras.

<div class="site-diagram" role="region" aria-label="Diagrama UML desplazable de cómo cada tipo de agente llega a la CLI" tabindex="0" markdown>

![Los agentes que leen Agent Skills cargan la carpeta de la skill; los que leen un fichero de instrucciones leen un bloque que apunta a ella; cualquier otro agente con terminal usa el fichero portable](../../assets/diagrams/light/agent-compatibility.svg#only-light)
![Los agentes que leen Agent Skills cargan la carpeta de la skill; los que leen un fichero de instrucciones leen un bloque que apunta a ella; cualquier otro agente con terminal usa el fichero portable](../../assets/diagrams/dark/agent-compatibility.svg#only-dark)

</div>

## 1. El agente lee Agent Skills { #1-the-agent-reads-agent-skills }

La skill sigue el formato abierto [Agent Skills](https://agentskills.io/specification).
Un cliente que lo lee carga `SKILL.md` y las referencias bajo demanda. Pon
la carpeta donde el cliente busca las skills ([instalación](installation.md)).

## 2. El agente lee un fichero de instrucciones { #2-the-agent-reads-an-instruction-file }

Las herramientas que leen un fichero de reglas reciben un pequeño bloque que las dirige a la skill. El
comando `instructions` lo escribe, lo reemplaza entre sus marcadores cuando lo vuelves
a ejecutar y nunca toca el resto del fichero:

```console
node scripts/rup.mjs instructions --target cursor,windsurf --root .
```

| Destino | Fichero que escribe | Agentes y editores |
| --- | --- | --- |
| `agents` | `AGENTS.md` | Codex, Cursor, Copilot agent, Gemini CLI, opencode, Zed, Jules y otros |
| `claude` | `CLAUDE.md` | Claude Code |
| `gemini` | `GEMINI.md` | Gemini CLI |
| `copilot` | `.github/copilot-instructions.md` | GitHub Copilot |
| `cursor` | `.cursor/rules/rup-flow.mdc` | Cursor |
| `windsurf` | `.windsurf/rules/rup-flow.md` | Windsurf |
| `cline` | `.clinerules/rup-flow.md` | Cline |
| `roo` | `.roo/rules/rup-flow.md` | Roo Code |
| `kilo` | `.kilocode/rules/rup-flow.md` | Kilo Code |
| `continue` | `.continue/rules/rup-flow.md` | Continue |
| `junie` | `.junie/guidelines.md` | JetBrains Junie |
| `amazonq` | `.amazonq/rules/rup-flow.md` | Amazon Q Developer |
| `zed` | `.rules` | Zed |
| `aider` | `CONVENTIONS.md` | Aider, cargado con `--read CONVENTIONS.md` |
| `portable` | `RUP-FLOW.md` | Cualquier otro agente |

Las ubicaciones siguen la convención documentada de cada herramienta en el momento de escribir esto. Si
una herramienta ha cambiado de carpeta, escribe el fichero `portable` e indícale a la herramienta que lo use, o usa
`--skill-path` para decir dónde está la skill.

## 3. Cualquier otro agente con terminal { #3-any-other-agent-with-a-shell }

Un agente capaz de leer un fichero y ejecutar un comando puede usar rup-flow. Escribe el
fichero portable, pide al agente que lo lea y seguirá las mismas reglas y ejecutará la
misma CLI:

```console
node scripts/rup.mjs instructions --target portable --root .
```

```text title="Prompt"
Read RUP-FLOW.md and use rup-flow to document this system in docs/rup.
```

## Lo que todo agente debe poder hacer { #what-every-agent-must-be-able-to-do }

| Capacidad | Para qué |
| --- | --- |
| Leer ficheros y la carpeta de la skill | Las reglas y referencias son Markdown sin más |
| Ejecutar `node` | La CLI es un programa de Node.js |
| Escribir ficheros | Los documentos son Markdown y PlantUML |

Un agente que no puede ejecutar comandos puede escribir igualmente los documentos siguiendo las
referencias, pero no puede renderizarlos ni comprobarlos; debe decirlo.
