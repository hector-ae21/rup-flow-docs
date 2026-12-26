---
title: Estructura
description: Los contenedores en ejecución de rup-flow y los componentes de su línea de comandos.
---

# Estructura

## Qué se ejecuta y dónde { #what-runs-where }

Todo se ejecuta en tu máquina. Hay tres piezas en ejecución y dos almacenes.

<div class="site-diagram" role="region" aria-label="Diagrama UML desplazable de los contenedores en ejecución" tabindex="0" markdown>

![El proceso del agente lee la carpeta de la skill y ejecuta un proceso de Node.js por cada comando; el proceso de Node.js lee y escribe la carpeta del proyecto y envía el código fuente de los diagramas a un contenedor de Docker que responde con SVG](../../assets/diagrams/light/containers.svg#only-light)
![El proceso del agente lee la carpeta de la skill y ejecuta un proceso de Node.js por cada comando; el proceso de Node.js lee y escribe la carpeta del proyecto y envía el código fuente de los diagramas a un contenedor de Docker que responde con SVG](../../assets/diagrams/dark/containers.svg#only-dark)

</div>

| Elemento | Responsabilidad |
| --- | --- |
| Proceso del agente | Lee `SKILL.md` y las referencias, decide qué escribir, ejecuta la CLI y escribe los documentos |
| Proceso de Node.js | Una ejecución breve por cada comando de la CLI: estructura, índice, renderizado, comprobación, instrucciones |
| Carpeta de la skill | Reglas, referencias, plantillas, el catálogo y la propia CLI; de solo lectura en ejecución |
| Carpeta del proyecto | `rup.config.json` y el directorio de documentación; el único lugar en el que escribe la herramienta |
| Contenedor de PlantUML | Convierte el código fuente de los diagramas en SVG; se publica solo en `127.0.0.1` y se ejecuta con el perfil de seguridad `SANDBOX` |

La CLI arranca desde cero en cada comando y no conserva ningún estado entre ejecuciones,
salvo un pequeño fichero en el directorio de documentación que registra el último renderizado
para omitir los diagramas que no han cambiado.

## Qué hay dentro de la carpeta de la skill { #what-is-inside-the-skill-folder }

| Ruta | Función |
| --- | --- |
| `SKILL.md` | Las reglas de funcionamiento y el mapa que lleva de una petición a la referencia que hay que leer |
| `references/` | La metodología, que se carga bajo demanda |
| `templates/` | El contenido inicial de cada artefacto, con `{{placeholders}}` |
| `scripts/rup.mjs` | La CLI |
| `scripts/lib/` | Pequeños módulos que usa la CLI |
| `editions.json` | El catálogo de artefactos y capacidades, gratuitos o Pro |
| `runtime/compose.yaml` | La definición del contenedor de PlantUML |

## Dentro de la CLI { #inside-the-cli }

<div class="site-diagram" role="region" aria-label="Diagrama UML desplazable de los componentes de la CLI" tabindex="0" markdown>

![El analizador de argumentos alimenta al cargador de configuración, que alimenta a los comandos; los comandos usan el cargador de ediciones, el módulo de casos de uso, el cliente de PlantUML y el escritor de instrucciones; el cargador de ediciones carga la extensión Pro cuando existe](../../assets/diagrams/light/cli-components.svg#only-light)
![El analizador de argumentos alimenta al cargador de configuración, que alimenta a los comandos; los comandos usan el cargador de ediciones, el módulo de casos de uso, el cliente de PlantUML y el escritor de instrucciones; el cargador de ediciones carga la extensión Pro cuando existe](../../assets/diagrams/dark/cli-components.svg#only-dark)

</div>

| Componente | Responsabilidad | Por qué está separado |
| --- | --- | --- |
| Analizador de argumentos | Divide una línea de comandos en el comando, sus argumentos y sus opciones | Es el único sitio que conoce la forma de la línea de comandos |
| Cargador de configuración | Combina los valores por defecto, `rup.config.json` y las opciones, en ese orden de precedencia, y rechaza los valores que la edición no admite | Todos los comandos ven una única configuración resuelta |
| Comandos | Una función por comando | Un comando puede cambiar sin tocar los demás |
| `edition.mjs` | Detecta la edición, carga la extensión e imprime los avisos de Pro | El único punto en el que difieren las dos ediciones |
| `usecases.mjs` | Lee las fichas de casos de uso y construye el índice y la navegación | Lo comparten `new use-case`, `index` y `check` |
| `plantuml.mjs` | Envía un fuente al servidor y comprueba que ha vuelto un SVG | El único código que habla HTTP |
| `instructions.mjs` | Escribe el bloque que leen los agentes sin skills | Aísla la lista de agentes de destino |
| `scripts/pro` | Temas, Mermaid, explorador, diagramas de casos de uso y análisis del código | Solo existe en el paquete Pro |

## Dependencias { #dependencies }

La CLI no tiene dependencias en ejecución. Usa la biblioteca estándar de Node.js, el `fetch`
global para el servidor PlantUML y, solo cuando se le pide, el comando `docker`. Mantener
vacía la lista de dependencias es un requisito, no una casualidad: es lo que permite
descomprimir la skill en cualquier carpeta y ejecutarla.

## Relacionado { #related }

[Comportamiento en ejecución](behavior.md) · [Ediciones y punto de extensión](editions.md)
