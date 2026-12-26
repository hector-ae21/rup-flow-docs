---
title: Consigue Pro
description: Dónde conseguir rup-flow Pro, qué recibes y cómo instalarlo y actualizarlo.
edition: pro
since: "1.0"
---

# Consigue Pro

## Qué recibes { #what-you-receive }

- El paquete `rup-flow-pro-<version>.zip`: la skill Pro, lista para los agentes que leen
  Agent Skills y para los que leen un fichero de instrucciones.
- Todas las actualizaciones que se publiquen mientras tu licencia esté activa.
- Los paquetes de framework, las bibliotecas de dominio y las definiciones de subagentes de
  la versión.
- El proyecto de ejemplo completo.

## Dónde { #where }

rup-flow Pro se vende en [Agensi](https://www.agensi.io), el marketplace de skills para agentes:
[rup-flow Pro: Complete RUP Workflow, Both Ways](https://www.agensi.io/skills/rup-flow-pro-complete-rup-workflow-both-ways).
La ficha del producto muestra el precio actual y la última versión. La edición gratuita está en
[rup-flow: RUP Documentation From Requirements](https://www.agensi.io/skills/rup-flow-rup-documentation-from-requirements).

## Instálalo { #install-it }

Descomprime de modo que la carpeta `rup-flow-pro` quede en la carpeta de skills de tu
agente, igual que la edición gratuita ([Instalar rup-flow](../getting-started/installation.md)):

=== "Claude Code"

    ```console
    unzip rup-flow-pro-1.2.0.zip -d ~/.claude/skills
    ```

    Copia los ficheros de `rup-flow-pro/agents` a `~/.claude/agents` para activar los
    [subagentes](subagents.md). Después di "Use rup-flow-pro to ...".

=== "Claude en la web"

    Sube el ZIP en **Customize → Skills**.

=== "Codex, Gemini CLI y otros"

    ```console
    unzip rup-flow-pro-1.2.0.zip -d ~/.agents/skills
    ```

=== "Agentes con fichero de instrucciones"

    Descomprime la skill en el proyecto y después escribe el fichero que lee tu agente:

    ```console
    node .agents/skills/rup-flow-pro/scripts/rup.mjs instructions --target cursor
    ```

En un mismo sitio instala la skill gratuita o Pro, no las dos: Pro sustituye a la skill
gratuita y la contiene.

## Verifica { #verify }

```console
node <skills folder>/rup-flow-pro/scripts/rup.mjs version
node <skills folder>/rup-flow-pro/scripts/rup.mjs editions
```

`version` muestra la versión de Pro y la versión Free que contiene. `editions` indica
`this installation: Pro` y no marca nada como ausente.

## Actualiza { #update }

Descomprime el paquete nuevo sobre la carpeta antigua. Tu documentación y tu
configuración no se tocan. Lee antes el [registro de cambios de Pro](versions.md).
