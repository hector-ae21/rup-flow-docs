---
title: Instalar rup-flow
description: Instala la skill rup-flow, gratuita o Pro, en Claude, Codex, Gemini y cualquier otro agente.
---

# Instalar rup-flow

Cada edición es una carpeta, `rup-flow` (gratuita) o `rup-flow-pro` (Pro), que
colocas donde tu agente busca las skills. Son la misma skill: instala solo una de
ellas en cada sitio, no las dos.

## Comprueba el entorno de ejecución { #check-the-runtime }

```console
node --version
```

La skill necesita Node.js 18 o posterior. Docker solo hace falta para dibujar diagramas (consulta
[Dibujar y revisar diagramas](../guides/render-and-check.md)).

## Consigue el paquete { #get-the-package }

| Edición | Fichero | De dónde sale |
| --- | --- | --- |
| <span class="rup-free-tag">Free</span> | `rup-flow-free-<version>.zip` | La [ficha de rup-flow](https://www.agensi.io/skills/rup-flow-rup-documentation-from-requirements) |
| <span class="rup-pro-tag">Pro</span> | `rup-flow-pro-<version>.zip` | La [ficha de rup-flow Pro](https://www.agensi.io/skills/rup-flow-pro-complete-rup-workflow-both-ways), consulta [Consigue Pro](../pro/get-pro.md) |

La versión forma parte del nombre del fichero. Tras la instalación, `rup.mjs version` la
muestra.

## Ponlo donde busca tu agente { #put-it-where-your-agent-looks }

Descomprime de forma que la carpeta quede dentro de la carpeta de skills de tu agente.

=== "Claude Code"

    ```console
    unzip rup-flow-free-1.0.1.zip -d ~/.claude/skills
    ```

    Usa `.claude/skills` dentro de un proyecto para instalarla solo en ese proyecto. Después
    di «Usa rup-flow para ...» o ejecuta `/rup-flow`.

=== "Claude en la web"

    En **Customize → Skills**, sube el ZIP. El sandbox web no puede acceder a un
    servidor PlantUML en tu máquina, así que allí los diagramas se quedan como fuentes `.puml`;
    renderízalos en local más tarde.

=== "Codex, Gemini CLI y otros"

    ```console
    unzip rup-flow-free-1.0.1.zip -d ~/.agents/skills
    ```

    Los clientes que leen `.agents/skills` la detectan. Di «Usa rup-flow para ...».

=== "Cualquier otra carpeta"

    Cada cliente indica en su documentación cuál es su carpeta de skills. Descomprime ahí:

    ```console
    unzip rup-flow-free-1.0.1.zip -d <skills folder of your client>
    ```

En Windows, usa el explorador de archivos o `Expand-Archive`:

```console
Expand-Archive rup-flow-free-1.0.1.zip -DestinationPath $HOME\.claude\skills
```

## Agentes que leen un fichero de instrucciones { #agents-that-read-an-instruction-file }

Cursor, GitHub Copilot, Windsurf, Cline y muchos otros no cargan skills; leen
un fichero de instrucciones. Después de descomprimir la skill en algún lugar del proyecto, escribe
el fichero que lee el agente:

```console
node .agents/skills/rup-flow/scripts/rup.mjs instructions --target cursor
```

Consulta todos los destinos en [Agentes compatibles](compatible-agents.md).

## Verifica la instalación { #verify-the-installation }

```console
node <skills folder>/rup-flow/scripts/rup.mjs version
node <skills folder>/rup-flow/scripts/rup.mjs editions
```

`version` muestra `rup-flow free 1.0.1` o `rup-flow Pro 1.2.0 (built on rup-flow
free 1.0.1)`. `editions` enumera lo que incluye la instalación; la primera línea dice
`free` o `Pro`.

## Actualizar { #update }

Descomprime el paquete nuevo sobre la carpeta antigua o sustituye la carpeta. Tu
documentación y `rup.config.json` están en tu proyecto y no se tocan. Consulta
[Actualizar rup-flow](../releases/updating.md).
