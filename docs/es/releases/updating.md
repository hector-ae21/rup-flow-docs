---
title: Actualizar rup-flow
description: Pasa a una versión más reciente de rup-flow, Free o Pro, sin tocar tu documentación.
---

# Actualizar rup-flow

Tu documentación y `rup.config.json` viven en tu proyecto. La skill vive en su propia
carpeta, así que actualizarla nunca reescribe tus documentos.

## Pasos { #steps }

1. Lee el registro de cambios de las versiones que te has saltado: [Free](changelog.md) y,
   para Pro, [Pro](../pro/versions.md).
2. Descarga el paquete nuevo, `rup-flow-free-<version>.zip` o `rup-flow-pro-<version>.zip`.
3. Descomprímelo sobre la carpeta antigua de la skill, o sustituye la carpeta. Mantén la
   misma carpeta de skills que ya lee tu agente.
4. Ejecuta `RUP version` para confirmar la versión y `RUP check` en un proyecto.
5. Ejecuta `RUP index` una vez; el índice de casos de uso se regenera a partir de las
   fichas.

En Claude en la web, sube el ZIP nuevo en **Customize → Skills**.

## Agentes que leen un fichero de instrucciones { #agents-that-read-an-instruction-file }

Vuelve a ejecutar `instructions` para cada destino. Solo sustituye el bloque delimitado,
así que el resto del fichero queda como lo escribiste:

```console
RUP instructions --target cursor,windsurf
```

## Desde las versiones 0.x { #from-the-0x-releases }

Las versiones anteriores de rup-flow se distribuían de otra forma e incluían funciones que
ahora forman parte de rup-flow Pro: temas, Mermaid, el explorador, el análisis del código
y los artefactos de diseño, implementación y trazabilidad. La versión 1.0 inicia una línea
limpia con dos ediciones. Los ficheros que generaste antes se quedan en tu proyecto y el
`check` de Free sigue funcionando con ellos; para seguir produciendo esos artefactos,
usa rup-flow Pro.
